package antrean_verifikasi

import (
	"fmt"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
	modelpengurus "bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// VerifikasiSetoranService mendefinisikan kontrak logika bisnis Fitur 2: Antrean Verifikasi & Keputusan Meja Timbang (FR-30..FR-35)
type VerifikasiSetoranService interface {
	GetDaftarAntrean(posID string) ([]modelpengurus.StaffQueueItem, error)
	ProsesKeputusanMejaTimbang(depositID string, payload modelpengurus.DecisionPayload) (*modelpengurus.StaffQueueItem, error)
}

type verifikasiSetoranServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewVerifikasiSetoranService(store *servicepengurus.PosStore) VerifikasiSetoranService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &verifikasiSetoranServiceImpl{store: store}
}

func (s *verifikasiSetoranServiceImpl) GetDaftarAntrean(posID string) ([]modelpengurus.StaffQueueItem, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	res := make([]modelpengurus.StaffQueueItem, len(s.store.Queue))
	copy(res, s.store.Queue)
	return res, nil
}

func (s *verifikasiSetoranServiceImpl) ProsesKeputusanMejaTimbang(depositID string, payload modelpengurus.DecisionPayload) (*modelpengurus.StaffQueueItem, error) {
	s.store.Mu.Lock()
	defer s.store.Mu.Unlock()

	targetIndex := -1
	for i, q := range s.store.Queue {
		if q.ID == depositID {
			targetIndex = i
			break
		}
	}
	if targetIndex == -1 {
		return nil, fmt.Errorf("setoran dengan ID %s tidak ditemukan dalam antrean pos", depositID)
	}

	target := s.store.Queue[targetIndex]

	// 1. Optimistic Concurrency Control (OCC - ARCHITECTURE Bab 4.3)
	if payload.Version > 0 && payload.Version != target.Version {
		return nil, fmt.Errorf("%w: setoran %s telah diperbarui oleh pengurus lain (versi terkini: %d, dikirim: %d)",
			common.ErrOptimisticLockConflict, depositID, target.Version, payload.Version)
	}

	// 2. FR-35: Kunci Konfirmasi pada setoran terindikasi duplikat kecuali sudah diperiksa fisik
	actionUpper := strings.ToUpper(strings.TrimSpace(payload.Action))
	if target.IsDuplicateSuspect && (actionUpper == "CONFIRM" || actionUpper == "KONFIRMASI") && !payload.PhysicalInspected {
		return nil, common.ErrDuplicateUnresolved
	}

	// 3. FR-32: Alasan tertulis wajib minimal 10 karakter untuk Koreksi / Tolak / Duplikat
	if actionUpper == "CORRECT" || actionUpper == "KOREKSI" ||
		actionUpper == "REJECT" || actionUpper == "TOLAK" ||
		actionUpper == "DUPLIKAT" || actionUpper == "MARK_DUPLICATE" {
		if len(strings.TrimSpace(payload.Reason)) < common.MinAlasanKarakter {
			return nil, common.ErrReasonTooShort
		}
	}

	// 4. Hitung berat final & status keputusan
	var statusLabel common.StatusSetoran
	beratFinal := payload.WeightKg
	if beratFinal <= 0 {
		beratFinal = target.EstimatedWeightKg
	}
	if payload.SecondaryWeightKg > 0 {
		beratFinal += payload.SecondaryWeightKg
	}

	switch actionUpper {
	case "CONFIRM", "KONFIRMASI":
		statusLabel = common.StatusDikonfirmasi
	case "CORRECT", "KOREKSI":
		statusLabel = common.StatusDikoreksi
	case "REJECT", "TOLAK":
		statusLabel = common.StatusDitolak
		beratFinal = 0
	case "DUPLIKAT", "MARK_DUPLICATE":
		statusLabel = common.StatusDuplikat
		beratFinal = 0
	default:
		statusLabel = common.StatusDikonfirmasi
	}

	finalCat := payload.Category
	if strings.TrimSpace(finalCat) == "" {
		finalCat = target.Category
	}

	now := time.Now()
	diffKg := beratFinal - target.EstimatedWeightKg

	// 5. Tambahkan ke Riwayat Setoran Pos & Perbarui Saldo Anggota (FR-33)
	historyItem := riwayat_setoran.ItemRiwayatSetoranPos{
		SetoranID:            target.ID,
		KodeSetoran:          target.ID,
		KodeAnggota:          target.MemberCode,
		NamaAnggota:          target.MemberName,
		KategoriMaterial:     finalCat,
		EstimasiBeratAIKg:    target.EstimatedWeightKg,
		BeratTimbanganKg:     servicepengurus.FloatPtr(beratFinal),
		SelisihBeratKg:       servicepengurus.FloatPtr(diffKg),
		Status:               statusLabel,
		IsManual:             target.IsManual,
		TanpaVerifikasiKedua: target.IsManual,
		NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
		AlasanKeputusan:      servicepengurus.StringPtr(payload.Reason),
		WaktuSetor:           now,
		WaktuVerifikasi:      servicepengurus.TimePtr(now),
	}
	s.store.History = append([]riwayat_setoran.ItemRiwayatSetoranPos{historyItem}, s.store.History...)

	if beratFinal > 0 {
		for i := range s.store.Members {
			if s.store.Members[i].KodeAnggota == target.MemberCode {
				s.store.Members[i].SaldoTerkonfirmasiKg += beratFinal
				s.store.Members[i].TotalSetoranSelesai++
				s.store.Members[i].SetoranTerakhirPada = servicepengurus.TimePtr(now)
				break
			}
		}
	}

	// 6. Hapus dari antrean aktif
	s.store.Queue = append(s.store.Queue[:targetIndex], s.store.Queue[targetIndex+1:]...)

	target.Status = string(statusLabel)
	target.Category = finalCat
	target.EstimatedWeightKg = beratFinal
	target.Version++
	target.Notes = payload.Reason

	// 7. Simpan permanen ke PostgreSQL Supabase (setoran, setoran_baris, mutasi_saldo, log_audit)
	servicepengurus.PersistVerificationToSupabase(
		depositID,
		string(statusLabel),
		finalCat,
		beratFinal,
		payload.SecondaryCategory,
		payload.SecondaryWeightKg,
		payload.Reason,
		target.Version,
	)

	return &target, nil
}

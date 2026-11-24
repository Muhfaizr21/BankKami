package koreksi_saldo

import (
	"fmt"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
	modelpengurus "bankami/backend/internal/model/pengurus"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// PengajuanKoreksiService mendefinisikan kontrak logika bisnis Fitur 5: Pengajuan Koreksi Saldo
// Menerapkan ISP: Pengurus hanya dapat mengajukan (Maker), tidak ada method persetujuan sendiri (Checker).
type PengajuanKoreksiService interface {
	GetDaftarPengajuan(posID string) ([]modelpengurus.BalanceCorrectionRequest, error)
	AjukanKoreksiBaru(req modelpengurus.BalanceCorrectionRequest) (*modelpengurus.BalanceCorrectionRequest, error)
}

type pengajuanKoreksiServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewPengajuanKoreksiService(store *servicepengurus.PosStore) PengajuanKoreksiService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &pengajuanKoreksiServiceImpl{store: store}
}

func (s *pengajuanKoreksiServiceImpl) GetDaftarPengajuan(posID string) ([]modelpengurus.BalanceCorrectionRequest, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	res := make([]modelpengurus.BalanceCorrectionRequest, len(s.store.Corrections))
	copy(res, s.store.Corrections)
	return res, nil
}

func (s *pengajuanKoreksiServiceImpl) generateUniqueCorrectionID() string {
	seq := len(s.store.Corrections) + 1
	for {
		candidate := fmt.Sprintf("KOR-2026-%03d", seq)
		exists := false
		for _, c := range s.store.Corrections {
			if c.ID == candidate {
				exists = true
				break
			}
		}
		if !exists {
			return candidate
		}
		seq++
	}
}

func (s *pengajuanKoreksiServiceImpl) AjukanKoreksiBaru(req modelpengurus.BalanceCorrectionRequest) (*modelpengurus.BalanceCorrectionRequest, error) {
	if len(strings.TrimSpace(req.Reason)) < common.MinAlasanKarakter {
		return nil, common.ErrReasonTooShort
	}
	if req.DeltaKg == 0 {
		return nil, fmt.Errorf("nominal/berat perubahan koreksi (delta_kg) tidak boleh 0")
	}

	s.store.Mu.Lock()
	defer s.store.Mu.Unlock()

	req.ID = s.generateUniqueCorrectionID()
	req.Status = "Diajukan"
	req.SubmittedAt = time.Now().Format("02 Jan 2006 • 15:04 WIB")
	if strings.TrimSpace(req.SubmittedBy) == "" {
		req.SubmittedBy = "Pengurus: Pak Dedi"
	}

	s.store.Corrections = append([]modelpengurus.BalanceCorrectionRequest{req}, s.store.Corrections...)

	// Simpan permanen ke PostgreSQL Supabase (tabel koreksi_saldo & log_audit)
	servicepengurus.PersistCorrectionToSupabase(
		req.ID,
		req.MemberCode,
		req.DepositRef,
		req.DeltaKg,
		req.Reason,
	)

	return &req, nil
}

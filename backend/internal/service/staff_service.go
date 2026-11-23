package service

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"strconv"
	"strings"
	"sync"
	"time"

	"bankami/backend/internal/model/common"
	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/laporan_bulanan"
	"bankami/backend/internal/model/pengurus/ringkasan_pos"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	"bankami/backend/internal/model/pengurus/setoran_manual"
)

// StaffService mendefinisikan seluruh operasi bisnis untuk role Pengurus (FR-30 s/d FR-35, FR-41, FR-80, FR-82)
type StaffService interface {
	// Fitur 1: Ringkasan Pos Hari Ini (FR-30, FR-24)
	GetDashboard(posID string) (*ringkasan_pos.RingkasanOperasionalPos, error)

	// Fitur 2: Antrean Verifikasi & Keputusan Meja Timbang (FR-30 s/d FR-35)
	GetQueue(posID string) ([]pengurus.StaffQueueItem, error)
	ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error)

	// Fitur 3: Input Setoran Manual Warga Tanpa HP (FR-34, FR-82)
	CreateManualDeposit(req setoran_manual.InputSetoranManualRequest) (*setoran_manual.SetoranManualResponse, error)

	// Fitur 4: Riwayat Setoran Pos Selesai Diproses
	GetHistory(filter riwayat_setoran.FilterRiwayatSetoranPos) ([]riwayat_setoran.ItemRiwayatSetoranPos, error)

	// Fitur 5: Pengajuan Koreksi Saldo Dua Orang (FR-41, FR-42)
	GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error)
	CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error)

	// Fitur 6: Daftar Anggota Pos RW (Pelayanan Meja Timbang)
	GetMembers(filter daftar_anggota.PencarianAnggotaPosFilter) ([]daftar_anggota.ItemAnggotaPos, error)

	// Fitur 7: Laporan Bulanan & Ekspor CSV/PDF (FR-80)
	GetMonthlyReport(params laporan_bulanan.ParameterLaporanBulananPos) (*laporan_bulanan.LaporanBulananPosData, error)
	ExportReportCSV(params laporan_bulanan.ParameterLaporanBulananPos) ([]byte, error)
}

type staffServiceImpl struct {
	mu          sync.RWMutex
	queue       []pengurus.StaffQueueItem
	history     []riwayat_setoran.ItemRiwayatSetoranPos
	corrections []pengurus.BalanceCorrectionRequest
	members     []daftar_anggota.ItemAnggotaPos
}

// NewStaffService membuat instance baru StaffService dengan inisialisasi state sinkron dan aman
func NewStaffService() StaffService {
	s := &staffServiceImpl{}
	s.initSeedData()
	return s
}

func (s *staffServiceImpl) initSeedData() {
	s.mu.Lock()
	defer s.mu.Unlock()

	// 1. Inisialisasi Antrean Verifikasi Meja Timbang (FR-30: 3 Urutan Prioritas)
	s.queue = []pengurus.StaffQueueItem{
		{
			ID:                 "SET-2026-014",
			MemberCode:         "ANG-041",
			MemberName:         "Bu Sari (RT 02)",
			SubmittedAt:        "08:42 WIB",
			Category:           "Kertas & Kardus",
			EstimatedWeightKg:  3.1,
			Confidence:         0.62,
			Status:             "PERLU_PERHATIAN",
			PriorityGroup:      "PERLU_PERHATIAN",
			IsDuplicateSuspect: false,
			PHashDistance:      18,
			SHA256Short:        "e3b0...114a",
			Version:            1,
			Notes:              "Skor kepercayaan AI 0.62 (< 0.70) akibat pencahayaan redup (FR-22). Periksa fisik kelembapan kardus.",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-016",
			MemberCode:         "ANG-088",
			MemberName:         "Budi Santoso (RT 05)",
			SubmittedAt:        "08:55 WIB",
			Category:           "Kaleng Logam / Aluminium",
			EstimatedWeightKg:  1.0,
			Confidence:         0.92,
			Status:             "INDIKASI_DUPLIKAT",
			PriorityGroup:      "INDIKASI_DUPLIKAT",
			IsDuplicateSuspect: true,
			PHashDistance:      2,
			SHA256Short:        "8f14...901c",
			Version:            1,
			Notes:              "Terdeteksi kemiripan perceptual hash (pHash jarak 2) dengan setoran SET-2026-004. Tombol Konfirmasi dikunci (FR-35).",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-015",
			MemberCode:         "ANG-019",
			MemberName:         "Pak Rahmat (RT 03)",
			SubmittedAt:        "09:05 WIB",
			Category:           "Plastik PET (Bening)",
			EstimatedWeightKg:  2.4,
			Confidence:         0.94,
			Status:             "SIAP_TIMBANG",
			PriorityGroup:      "SIAP_TIMBANG",
			IsDuplicateSuspect: false,
			PHashDistance:      24,
			SHA256Short:        "4a89...88b2",
			Version:            1,
			Notes:              "Lolos verifikasi awal AI (Skor 0.94 >= 0.70). Siap ditimbang fisik di meja pos.",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-017",
			MemberCode:         "ANG-052",
			MemberName:         "Ibu Dewi (RT 04)",
			SubmittedAt:        "09:18 WIB",
			Category:           "Kaca / Botol Beling",
			EstimatedWeightKg:  2.0,
			Confidence:         0.89,
			Status:             "SIAP_TIMBANG",
			PriorityGroup:      "SIAP_TIMBANG",
			IsDuplicateSuspect: false,
			PHashDistance:      21,
			SHA256Short:        "7c41...441f",
			Version:            1,
			Notes:              "Botol kaca utuh bersih (Skor 0.89 >= 0.70). Siap ditimbang di meja pos.",
			IsManual:           false,
		},
	}

	// 2. Inisialisasi Riwayat Setoran Pos Selesai Diproses
	now := time.Now()
	s.history = []riwayat_setoran.ItemRiwayatSetoranPos{
		{
			SetoranID:            "SET-2026-012",
			KodeSetoran:          "SET-2026-012",
			KodeAnggota:          "ANG-041",
			NamaAnggota:          "Bu Sari",
			KategoriMaterial:     "Plastik PET (Bening)",
			EstimasiBeratAIKg:    1.7,
			BeratTimbanganKg:     floatPtr(1.8),
			SelisihBeratKg:       floatPtr(0.1),
			Status:               common.StatusDikonfirmasi,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      stringPtr("Disetujui sesuai hasil timbangan duduk fisik Pos RW 04 (1.8 kg)."),
			WaktuSetor:           now.Add(-2 * time.Hour),
		},
		{
			SetoranID:            "MAN-2026-010",
			KodeSetoran:          "MAN-2026-010",
			KodeAnggota:          "ANG-099",
			NamaAnggota:          "Mbah Joyo",
			KategoriMaterial:     "Kertas & Kardus",
			EstimasiBeratAIKg:    4.2,
			BeratTimbanganKg:     floatPtr(4.2),
			Status:               common.StatusDikonfirmasi,
			IsManual:             true,
			TanpaVerifikasiKedua: true,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      stringPtr("Setoran manual warga tanpa HP (Penanda audit: tanpa verifikasi kedua - FR-82)."),
			WaktuSetor:           now.Add(-3 * time.Hour),
		},
		{
			SetoranID:            "SET-2026-009",
			KodeSetoran:          "SET-2026-009",
			KodeAnggota:          "ANG-041",
			NamaAnggota:          "Bu Sari",
			KategoriMaterial:     "Kertas & Kardus",
			EstimasiBeratAIKg:    3.5,
			BeratTimbanganKg:     floatPtr(3.2),
			SelisihBeratKg:       floatPtr(-0.3),
			Status:               common.StatusDikoreksi,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      stringPtr("Dikoreksi dari 3.5 kg ke 3.2 kg. Alasan: Pengurangan tara tali rafia dan kardus lembap 0.3 kg."),
			WaktuSetor:           now.Add(-48 * time.Hour),
		},
	}

	// 3. Inisialisasi Pengajuan Koreksi Saldo (FR-41, FR-42)
	s.corrections = []pengurus.BalanceCorrectionRequest{
		{
			ID:          "KOR-2026-003",
			MemberCode:  "ANG-019",
			MemberName:  "Pak Rahmat",
			DepositRef:  "SET-2026-011",
			DeltaKg:     +0.4,
			Reason:      "Salah ketik angka desimal jarum timbangan duduk (2.0 kg seharusnya 2.4 kg).",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "24 Nov 2026 • 08:30 WIB",
			Status:      "Diajukan",
		},
		{
			ID:          "KOR-2026-002",
			MemberCode:  "ANG-041",
			MemberName:  "Bu Sari",
			DepositRef:  "SET-2026-007",
			DeltaKg:     -0.3,
			Reason:      "Penyesuaian tara karung goni basah saat hujan.",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "18 Nov 2026 • 13:45 WIB",
			Status:      "Disetujui",
			ApprovedBy:  "Superadmin: Tim Pengelola Kelurahan",
			ApprovedAt:  "18 Nov 2026 • 14:30 WIB",
		},
		{
			ID:          "KOR-2026-001",
			MemberCode:  "ANG-088",
			MemberName:  "Budi Santoso",
			DepositRef:  "SET-2026-002",
			DeltaKg:     +1.2,
			Reason:      "Klaim tambahan botol plastik susulan di luar jam sesi.",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "05 Nov 2026 • 11:10 WIB",
			Status:      "Ditolak",
			ApprovedBy:  "Superadmin: Tim Pengelola Kelurahan",
			ApprovedAt:  "05 Nov 2026 • 15:00 WIB",
		},
	}

	// 4. Inisialisasi Daftar Anggota Pos RW 04
	s.members = []daftar_anggota.ItemAnggotaPos{
		{
			AnggotaID:            "a1-sari",
			UserID:               "u1-sari",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-041",
			NamaLengkap:          "Bu Sari",
			Username:             "sari.warga@bankami.id",
			SaldoTerkonfirmasiKg: 14.8,
			TotalSetoranSelesai:  12,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-60 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a2-rahmat",
			UserID:               "u2-rahmat",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-019",
			NamaLengkap:          "Pak Rahmat",
			Username:             "rahmat@bankami.id",
			SaldoTerkonfirmasiKg: 22.4,
			TotalSetoranSelesai:  15,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-90 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a3-joyo",
			UserID:               "u3-joyo",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-099",
			NamaLengkap:          "Mbah Joyo (Lansia)",
			Username:             "joyo.manual@bankami.id",
			SaldoTerkonfirmasiKg: 18.0,
			TotalSetoranSelesai:  9,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-120 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a4-budi",
			UserID:               "u4-budi",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-088",
			NamaLengkap:          "Budi Santoso",
			Username:             "budi@bankami.id",
			SaldoTerkonfirmasiKg: 8.5,
			TotalSetoranSelesai:  6,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-30 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a5-dewi",
			UserID:               "u5-dewi",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-052",
			NamaLengkap:          "Ibu Dewi",
			Username:             "dewi@bankami.id",
			SaldoTerkonfirmasiKg: 11.2,
			TotalSetoranSelesai:  8,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-45 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a6-hendra",
			UserID:               "u6-hendra",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-064",
			NamaLengkap:          "Pak Hendra (Lansia)",
			Username:             "hendra.manual@bankami.id",
			SaldoTerkonfirmasiKg: 9.6,
			TotalSetoranSelesai:  7,
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-40 * 24 * time.Hour),
		},
	}
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 1: RINGKASAN POS HARI INI (/staff/dashboard)
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetDashboard(posID string) (*ringkasan_pos.RingkasanOperasionalPos, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var perluPerhatian, indikasiDuplikat, siapTimbang int
	for _, q := range s.queue {
		switch q.PriorityGroup {
		case "PERLU_PERHATIAN":
			perluPerhatian++
		case "INDIKASI_DUPLIKAT":
			indikasiDuplikat++
		default:
			siapTimbang++
		}
	}

	totalTonase := 48.2
	kategoriMap := []ringkasan_pos.TonaseKategoriHarianPos{
		{KategoriID: "PAP-02", NamaKategori: "Kertas & Kardus", JumlahSetoran: 7, TotalBeratKg: 22.1},
		{KategoriID: "PET-01", NamaKategori: "Plastik PET (Bening)", JumlahSetoran: 6, TotalBeratKg: 18.4},
		{KategoriID: "MET-03", NamaKategori: "Kaleng Aluminium", JumlahSetoran: 2, TotalBeratKg: 5.2},
		{KategoriID: "GLS-04", NamaKategori: "Botol Kaca / Beling", JumlahSetoran: 1, TotalBeratKg: 2.5},
	}

	return &ringkasan_pos.RingkasanOperasionalPos{
		BankSampahID:       "POS-RW04-MELATI",
		NamaBankSampah:     "Bank Sampah Melati — Pos RW 04",
		WilayahRW:          "RW 04",
		TanggalOperasional: time.Now(),
		MetrikAntrean: ringkasan_pos.MetrikAntreanHarian{
			TotalMenunggu:        len(s.queue),
			JumlahPerluPerhatian: perluPerhatian,
			JumlahIndikasiDuplikat: indikasiDuplikat,
			JumlahSiapTimbang:    siapTimbang,
			SelesaiHariIni:       len(s.history) + 11,
		},
		TonaseHarianTotalKg: totalTonase,
		TonasePerKategori:   kategoriMap,
		StatusLayananAI: ringkasan_pos.StatusLayananAIPos{
			IsAvailable:          true,
			RataRataWaktuDetik:   1.4,
			PesanModeOperasional: "Layanan Klasifikasi AI: Aktif (Threshold 0.70)",
		},
	}, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 2: ANTREAN VERIFIKASI & KEPUTUSAN MEJA TIMBANG (FR-30 s/d FR-35)
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetQueue(posID string) ([]pengurus.StaffQueueItem, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	result := make([]pengurus.StaffQueueItem, len(s.queue))
	copy(result, s.queue)
	return result, nil
}

func (s *staffServiceImpl) ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	var targetIndex = -1
	for i, q := range s.queue {
		if q.ID == depositID {
			targetIndex = i
			break
		}
	}

	if targetIndex == -1 {
		return nil, fmt.Errorf("setoran dengan ID %s tidak ditemukan dalam antrean pos", depositID)
	}

	target := s.queue[targetIndex]

	// 1. Validasi Optimistic Concurrency Control (OCC)
	if payload.Version > 0 && payload.Version != target.Version {
		return nil, fmt.Errorf("%w: setoran %s telah diperbarui oleh pengurus lain (versi terkini: %d, dikirim: %d)",
			common.ErrOptimisticLockConflict, depositID, target.Version, payload.Version)
	}

	// 2. Validasi FR-35: Kunci konfirmasi pada setoran indikasi duplikat
	actionUpper := strings.ToUpper(strings.TrimSpace(payload.Action))
	if target.IsDuplicateSuspect && (actionUpper == "CONFIRM" || actionUpper == "KONFIRMASI") {
		return nil, common.ErrDuplicateUnresolved
	}

	// 3. Validasi FR-32: Alasan tertulis minimal 10 karakter untuk Koreksi / Tolak
	if actionUpper == "CORRECT" || actionUpper == "KOREKSI" || actionUpper == "REJECT" || actionUpper == "TOLAK" || actionUpper == "DUPLIKAT" || actionUpper == "MARK_DUPLICATE" {
		if len(strings.TrimSpace(payload.Reason)) < common.MinAlasanKarakter {
			return nil, common.ErrReasonTooShort
		}
	}

	// 4. Update status dan arsip ke riwayat setoran
	var statusLabel common.StatusSetoran
	var beratFinal float64 = payload.WeightKg
	if beratFinal <= 0 {
		beratFinal = target.EstimatedWeightKg
	}

	switch actionUpper {
	case "CONFIRM", "KONFIRMASI":
		statusLabel = common.StatusDikonfirmasi
	case "CORRECT", "KOREKSI":
		statusLabel = common.StatusDikoreksi
	case "REJECT", "TOLAK":
		statusLabel = common.StatusDitolak
		beratFinal = 0 // Tolak tidak menambah saldo
	case "DUPLIKAT", "MARK_DUPLICATE":
		statusLabel = common.StatusDuplikat
		beratFinal = 0 // Duplikat tidak menambah saldo
	default:
		statusLabel = common.StatusDikonfirmasi
	}

	historyItem := riwayat_setoran.ItemRiwayatSetoranPos{
		SetoranID:            target.ID,
		KodeSetoran:          target.ID,
		KodeAnggota:          target.MemberCode,
		NamaAnggota:          target.MemberName,
		KategoriMaterial:     payload.Category,
		EstimasiBeratAIKg:    target.EstimatedWeightKg,
		BeratTimbanganKg:     floatPtr(beratFinal),
		Status:               statusLabel,
		IsManual:             target.IsManual,
		TanpaVerifikasiKedua: target.IsManual,
		NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
		AlasanKeputusan:      stringPtr(payload.Reason),
		WaktuSetor:           time.Now(),
		WaktuVerifikasi:      timePtr(time.Now()),
	}
	s.history = append([]riwayat_setoran.ItemRiwayatSetoranPos{historyItem}, s.history...)

	// Hapus dari antrean aktif
	s.queue = append(s.queue[:targetIndex], s.queue[targetIndex+1:]...)

	// Return updated snapshot
	target.Status = string(statusLabel)
	target.EstimatedWeightKg = beratFinal
	target.Version = target.Version + 1
	target.Notes = payload.Reason

	return &target, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 3: INPUT SETORAN MANUAL (FR-34, FR-82)
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) CreateManualDeposit(req setoran_manual.InputSetoranManualRequest) (*setoran_manual.SetoranManualResponse, error) {
	if err := req.Validate(); err != nil {
		return nil, err
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	newID := fmt.Sprintf("MAN-2026-0%d", len(s.queue)+len(s.history)+20)
	tanpaVerifikasiKedua := req.RequiresSingleStaffAuditFlag()

	queueItem := pengurus.StaffQueueItem{
		ID:                 newID,
		MemberCode:         req.AnggotaID,
		MemberName:         req.AnggotaID,
		SubmittedAt:        time.Now().Format("15:04 WIB"),
		Category:           req.KategoriID,
		EstimatedWeightKg:  req.BeratTimbanganKg,
		Confidence:         1.0,
		Status:             "SIAP_TIMBANG",
		PriorityGroup:      "SIAP_TIMBANG",
		IsDuplicateSuspect: false,
		PHashDistance:      99,
		SHA256Short:        "MANUAL-POS-ENTRY",
		Version:            1,
		Notes:              fmt.Sprintf("Setoran fisik manual (FR-34). Penanda audit: tanpa verifikasi kedua=%v (FR-82).", tanpaVerifikasiKedua),
		IsManual:           true,
	}

	s.queue = append(s.queue, queueItem)

	return &setoran_manual.SetoranManualResponse{
		SetoranID:            newID,
		KodeSetoran:          newID,
		Status:               common.StatusMenungguVerifikasi,
		IsManual:             true,
		TanpaVerifikasiKedua: tanpaVerifikasiKedua,
		LabelAudit:           "FR-82: Penanda audit otomatis diterapkan",
		CreatedAt:            time.Now(),
	}, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 4: RIWAYAT SETORAN POS
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetHistory(filter riwayat_setoran.FilterRiwayatSetoranPos) ([]riwayat_setoran.ItemRiwayatSetoranPos, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	var result []riwayat_setoran.ItemRiwayatSetoranPos
	for _, h := range s.history {
		if filter.Status != nil && h.Status != *filter.Status {
			continue
		}
		if filter.HanyaManual != nil && *filter.HanyaManual && !h.IsManual {
			continue
		}
		result = append(result, h)
	}
	return result, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 5: PENGAJUAN KOREKSI SALDO (FR-41, FR-42)
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	res := make([]pengurus.BalanceCorrectionRequest, len(s.corrections))
	copy(res, s.corrections)
	return res, nil
}

func (s *staffServiceImpl) CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error) {
	if len(strings.TrimSpace(req.Reason)) < common.MinAlasanKarakter {
		return nil, common.ErrReasonTooShort
	}
	if req.DeltaKg == 0 {
		return nil, fmt.Errorf("perubahan berat (delta_kg) tidak boleh 0")
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	req.ID = fmt.Sprintf("KOR-2026-00%d", len(s.corrections)+1)
	req.Status = "Diajukan"
	req.SubmittedAt = time.Now().Format("02 Jan 2006 • 15:04 WIB")
	req.SubmittedBy = "Pengurus: Pak Dedi"

	s.corrections = append([]pengurus.BalanceCorrectionRequest{req}, s.corrections...)
	return &req, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 6: DAFTAR ANGGOTA POS
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetMembers(filter daftar_anggota.PencarianAnggotaPosFilter) ([]daftar_anggota.ItemAnggotaPos, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	if filter.KataKunci == "" {
		res := make([]daftar_anggota.ItemAnggotaPos, len(s.members))
		copy(res, s.members)
		return res, nil
	}

	kw := strings.ToLower(filter.KataKunci)
	var filtered []daftar_anggota.ItemAnggotaPos
	for _, m := range s.members {
		if strings.Contains(strings.ToLower(m.NamaLengkap), kw) ||
			strings.Contains(strings.ToLower(m.KodeAnggota), kw) ||
			strings.Contains(strings.ToLower(m.Username), kw) {
			filtered = append(filtered, m)
		}
	}
	return filtered, nil
}

// ----------------------------------------------------------------------------
// IMPLEMENTASI FITUR 7: LAPORAN BULANAN POS & EKSPOR CSV (FR-80)
// ----------------------------------------------------------------------------

func (s *staffServiceImpl) GetMonthlyReport(params laporan_bulanan.ParameterLaporanBulananPos) (*laporan_bulanan.LaporanBulananPosData, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	kategoriList := []laporan_bulanan.RekapKategoriBulananPos{
		{NamaKategori: "Kertas & Kardus", JumlahSetoran: 7, TotalBeratKg: 22.1},
		{NamaKategori: "Plastik PET (Bening)", JumlahSetoran: 6, TotalBeratKg: 18.4},
		{NamaKategori: "Kaleng Aluminium", JumlahSetoran: 2, TotalBeratKg: 5.2},
		{NamaKategori: "Botol Kaca / Beling", JumlahSetoran: 1, TotalBeratKg: 2.5},
	}

	var detailMutasi []laporan_bulanan.BarisDetailLaporanBulanan
	for _, h := range s.history {
		berat := 0.0
		if h.BeratTimbanganKg != nil {
			berat = *h.BeratTimbanganKg
		}
		detailMutasi = append(detailMutasi, laporan_bulanan.BarisDetailLaporanBulanan{
			Tanggal:          h.WaktuSetor,
			KodeMutasi:       "MUT-" + h.SetoranID,
			KodeAnggota:      h.KodeAnggota,
			NamaAnggota:      h.NamaAnggota,
			JenisTransaksi:   string(h.Status),
			KategoriMaterial: h.KategoriMaterial,
			BeratKg:          berat,
			Verifikator:      h.NamaVerifikator,
		})
	}

	return &laporan_bulanan.LaporanBulananPosData{
		BankSampahID:          "POS-RW04-MELATI",
		NamaBankSampah:        "Bank Sampah Melati — Pos RW 04",
		PeriodeBulan:          params.Bulan,
		PeriodeTahun:          params.Tahun,
		TotalAnggotaMenyetor:  len(s.members),
		TotalTransaksiSetoran: len(s.history) + 11,
		TotalBeratMasukKg:     48.2,
		TotalKoreksiSaldoKg:   0.4,
		RincianPerKategori:    kategoriList,
		DaftarMutasiBulanan:   detailMutasi,
		DicetakPada:           time.Now(),
	}, nil
}

func (s *staffServiceImpl) ExportReportCSV(params laporan_bulanan.ParameterLaporanBulananPos) ([]byte, error) {
	data, err := s.GetMonthlyReport(params)
	if err != nil {
		return nil, err
	}

	var buf bytes.Buffer
	w := csv.NewWriter(&buf)

	// Header Laporan Resmi Bankami Pos RW 04 (FR-80)
	w.Write([]string{"# BANKAMI LAPORAN BULANAN POS BANK SAMPAH"})
	w.Write([]string{"Unit:", data.NamaBankSampah})
	w.Write([]string{"Periode:", fmt.Sprintf("Bulan %d Tahun %d", data.PeriodeBulan, data.PeriodeTahun)})
	w.Write([]string{"Total Transaksi:", strconv.Itoa(data.TotalTransaksiSetoran)})
	w.Write([]string{"Total Berat (Kg):", fmt.Sprintf("%.2f", data.TotalBeratMasukKg)})
	w.Write([]string{}) // baris kosong

	// Rincian Baris Mutasi
	w.Write([]string{
		"Tanggal",
		"Kode_Mutasi",
		"Kode_Anggota",
		"Nama_Anggota",
		"Jenis_Transaksi",
		"Kategori_Material",
		"Berat_Kg",
		"Verifikator",
	})

	for _, row := range data.DaftarMutasiBulanan {
		w.Write([]string{
			row.Tanggal.Format("2006-01-02 15:04"),
			row.KodeMutasi,
			row.KodeAnggota,
			row.NamaAnggota,
			row.JenisTransaksi,
			row.KategoriMaterial,
			fmt.Sprintf("%.2f", row.BeratKg),
			row.Verifikator,
		})
	}

	w.Flush()
	if err := w.Error(); err != nil {
		return nil, fmt.Errorf("gagal merender file CSV: %w", err)
	}

	return buf.Bytes(), nil
}

// Helper pointer functions
func floatPtr(v float64) *float64 { return &v }
func stringPtr(v string) *string  { return &v }
func timePtr(v time.Time) *time.Time { return &v }

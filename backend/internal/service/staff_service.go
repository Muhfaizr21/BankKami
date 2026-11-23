package service

import (
	"fmt"
	"strings"
	"time"

	"bankami/backend/internal/model/pengurus"
)

// StaffService mendefinisikan operasi verifikasi pos bank sampah (FR-30 s/d FR-35, FR-41)
type StaffService interface {
	GetQueue(posID string) ([]pengurus.StaffQueueItem, error)
	ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error)
	GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error)
	CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error)
}

type staffServiceImpl struct{}

func NewStaffService() StaffService {
	return &staffServiceImpl{}
}

func (s *staffServiceImpl) GetQueue(posID string) ([]pengurus.StaffQueueItem, error) {
	return []pengurus.StaffQueueItem{
		{
			ID:                 "SET-2026-014",
			MemberCode:         "ANG-041",
			MemberName:         "Bu Sari",
			SubmittedAt:        "08:42 WIB",
			Category:           "Kertas & Kardus",
			EstimatedWeightKg:  3.1,
			Confidence:         0.62,
			Status:             "PERLU_PERHATIAN",
			PriorityGroup:      "1_PERLU_PERHATIAN",
			IsDuplicateSuspect: false,
			PHashDistance:      11,
			SHA256Short:        "4b90...c204",
			Version:            1,
			Notes:              "Skor bacaan kamera 0.62 di bawah ambang batas 0.70 karena pencahayaan redup di teras warga.",
		},
		{
			ID:                 "SET-2026-016",
			MemberCode:         "ANG-088",
			MemberName:         "Budi Santoso",
			SubmittedAt:        "08:55 WIB",
			Category:           "Kaleng Aluminium",
			EstimatedWeightKg:  1.0,
			Confidence:         0.92,
			Status:             "INDIKASI_DUPLIKAT",
			PriorityGroup:      "2_INDIKASI_DUPLIKAT",
			IsDuplicateSuspect: true,
			PHashDistance:      2,
			SHA256Short:        "e3b0...4429",
			Version:            1,
			Notes:              "Peringatan pHash kemiripan tinggi dengan foto setoran 2 minggu lalu. Tombol konfirmasi dikunci sampai pemeriksaan fisik selesai.",
		},
		{
			ID:                 "SET-2026-015",
			MemberCode:         "ANG-019",
			MemberName:         "Pak Rahmat",
			SubmittedAt:        "09:05 WIB",
			Category:           "Plastik PET (Bening)",
			EstimatedWeightKg:  2.4,
			Confidence:         0.91,
			Status:             "SIAP_TIMBANG",
			PriorityGroup:      "3_SIAP_TIMBANG",
			IsDuplicateSuspect: false,
			PHashDistance:      14,
			SHA256Short:        "8f3c...a91e",
			Version:            1,
			Notes:              "Foto lolos verifikasi keaslian file & kemiripan gambar.",
		},
	}, nil
}

func (s *staffServiceImpl) ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error) {
	if payload.Action == "CORRECT" || payload.Action == "REJECT" {
		if len(strings.TrimSpace(payload.Reason)) < 10 {
			return nil, fmt.Errorf("alasan tertulis wajib diisi minimal 10 karakter (FR-32)")
		}
	}
	// Return updated queue item representation
	return &pengurus.StaffQueueItem{
		ID:                depositID,
		Category:          payload.Category,
		EstimatedWeightKg: payload.WeightKg,
		Status:            payload.Action,
		Notes:             payload.Reason,
		Version:           payload.Version + 1,
	}, nil
}

func (s *staffServiceImpl) GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error) {
	return []pengurus.BalanceCorrectionRequest{
		{
			ID:          "KOR-2026-003",
			MemberCode:  "ANG-019",
			MemberName:  "Pak Rahmat",
			DepositRef:  "SET-2026-010",
			DeltaKg:     +0.4,
			Reason:      "Salah catat koma timbangan duduk (tertulis 2.0 kg padahal jarum 2.4 kg).",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "23 Nov 2026, 10:15 WIB",
			Status:      "DIAJUKAN",
		},
		{
			ID:          "KOR-2026-002",
			MemberCode:  "ANG-041",
			MemberName:  "Bu Sari",
			DepositRef:  "SET-2026-007",
			DeltaKg:     -0.3,
			Reason:      "Penyesuaian pengurangan tara kantong basah setelah ditimbang ulang.",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "18 Nov 2026, 11:00 WIB",
			Status:      "DISETUJUI",
			ApprovedBy:  "Superadmin: Tim Kelurahan",
			ApprovedAt:  "18 Nov 2026, 14:30 WIB",
		},
	}, nil
}

func (s *staffServiceImpl) CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error) {
	if len(strings.TrimSpace(req.Reason)) < 10 {
		return nil, fmt.Errorf("alasan permohonan koreksi saldo wajib minimal 10 karakter")
	}
	req.ID = fmt.Sprintf("KOR-2026-0%d", time.Now().UnixNano()%1000)
	req.Status = "DIAJUKAN"
	return &req, nil
}

package service

import (
	"fmt"
	"time"

	"bankami/backend/internal/model/anggota"
)

// MemberService mendefinisikan kontrak operasi untuk peran Warga (Anggota)
type MemberService interface {
	GetDashboard(userID string) (*anggota.MemberProfile, []anggota.MemberDepositItem, []anggota.LedgerEntry, error)
	CreateDeposit(memberCode string, category string, estimatedWeight float64, idempotencyKey string) (*anggota.MemberDepositItem, error)
	GetLedger(memberCode string) ([]anggota.LedgerEntry, error)
}

type memberServiceImpl struct{}

func NewMemberService() MemberService {
	return &memberServiceImpl{}
}

func (s *memberServiceImpl) GetDashboard(userID string) (*anggota.MemberProfile, []anggota.MemberDepositItem, []anggota.LedgerEntry, error) {
	profile := &anggota.MemberProfile{
		ID:             "MEM-041",
		UserID:         "USR-SARI",
		Name:           "Bu Sari",
		MemberCode:     "ANG-041",
		BankSampahName: "Pos Bank Sampah RW 04 Melati",
		RT:             "RT 02",
		RW:             "RW 04",
		CurrentBalance: 14.8,
		TotalDisposed:  28.4,
	}

	deposits := []anggota.MemberDepositItem{
		{
			ID:                "SET-2026-015",
			SubmittedAt:       "Hari ini, 09:05 WIB",
			Category:          "Plastik PET (Bening)",
			EstimatedWeightKg: 2.4,
			Confidence:        0.91,
			Status:            "MENUNGGU_VERIFIKASI",
			CanRetry:          false,
		},
		{
			ID:                "SET-2026-014",
			SubmittedAt:       "Hari ini, 08:42 WIB",
			Category:          "Kertas & Kardus",
			EstimatedWeightKg: 3.1,
			Confidence:        0.62,
			Status:            "DIKLASIFIKASI",
			CanRetry:          false,
		},
		{
			ID:                "SET-2026-012",
			SubmittedAt:       "Kemarin, 08:15 WIB",
			Category:          "Plastik PET (Bening)",
			EstimatedWeightKg: 1.7,
			ConfirmedWeightKg: 1.8,
			Confidence:        0.88,
			Status:            "DIKONFIRMASI",
			CanRetry:          false,
		},
	}

	ledger := []anggota.LedgerEntry{
		{
			EntryID:    "LDG-0091",
			DepositID:  "SET-2026-012",
			Timestamp:  "23 Nov 2026, 08:15 WIB",
			Type:       "SETORAN_TERKONFIRMASI",
			DeltaKg:    +1.8,
			VerifiedBy: "Pengurus: Pak Dedi",
			AuditNote:  "Dikonfirmasi sesuai timbangan duduk fisik di Pos RW 04.",
		},
		{
			EntryID:    "LDG-0084",
			DepositID:  "SET-2026-008",
			Timestamp:  "16 Nov 2026, 09:00 WIB",
			Type:       "SETORAN_TERKONFIRMASI",
			DeltaKg:    +3.2,
			VerifiedBy: "Pengurus: Pak Dedi",
			AuditNote:  "Dikonfirmasi kardus lipat kering.",
		},
	}

	return profile, deposits, ledger, nil
}

func (s *memberServiceImpl) CreateDeposit(memberCode string, category string, estimatedWeight float64, idempotencyKey string) (*anggota.MemberDepositItem, error) {
	newID := fmt.Sprintf("SET-2026-%d", time.Now().UnixNano()%10000)
	return &anggota.MemberDepositItem{
		ID:                newID,
		SubmittedAt:       "Baru saja",
		Category:          category,
		EstimatedWeightKg: estimatedWeight,
		Confidence:        0.85,
		Status:            "DIUNGGAH",
		CanRetry:          false,
	}, nil
}

func (s *memberServiceImpl) GetLedger(memberCode string) ([]anggota.LedgerEntry, error) {
	_, _, ledger, err := s.GetDashboard(memberCode)
	return ledger, err
}

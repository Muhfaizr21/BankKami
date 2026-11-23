package model

import "time"

// MutasiSaldo mewakili entitas mutasi buku besar append-only
type MutasiSaldo struct {
	ID           string    `json:"id"`
	DepositID    string    `json:"deposit_id,omitempty"`
	CorrectionID string    `json:"correction_id,omitempty"`
	MemberID     string    `json:"member_id"`
	BankSampahID string    `json:"bank_sampah_id"`
	Type         string    `json:"type"`
	DeltaKg      float64   `json:"delta_kg"`
	VerifiedBy   string    `json:"verified_by"`
	AuditNote    string    `json:"audit_note"`
	CreatedAt    time.Time `json:"created_at"`
}

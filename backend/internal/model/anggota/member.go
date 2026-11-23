package anggota

// MemberProfile merepresentasikan profil anggota warga (FR-01, FR-03)
type MemberProfile struct {
	ID             string  `json:"id"`
	UserID         string  `json:"user_id"`
	Name           string  `json:"name"`
	MemberCode     string  `json:"member_code"`
	BankSampahName string  `json:"bank_sampah_name"`
	RT             string  `json:"rt"`
	RW             string  `json:"rw"`
	CurrentBalance float64 `json:"current_balance_kg"`
	TotalDisposed  float64 `json:"total_disposed_kg"`
}

// MemberDepositItem merepresentasikan item setoran dalam antrean warga (FR-12, FR-14)
type MemberDepositItem struct {
	ID                 string  `json:"id"`
	SubmittedAt        string  `json:"submitted_at"`
	Category           string  `json:"category"`
	EstimatedWeightKg  float64 `json:"estimated_weight_kg"`
	ConfirmedWeightKg  float64 `json:"confirmed_weight_kg,omitempty"`
	Confidence         float64 `json:"confidence"`
	Status             string  `json:"status"` // Diunggah, Diklasifikasi, Menunggu Verifikasi, Gagal Klasifikasi, Dikonfirmasi, Dikoreksi, Ditolak
	CorrectionReason   string  `json:"correction_reason,omitempty"`
	RejectionReason    string  `json:"rejection_reason,omitempty"`
	CanRetry           bool    `json:"can_retry"` // True jika Gagal Klasifikasi
	PhotoURL           string  `json:"photo_url,omitempty"`
}

// LedgerEntry merepresentasikan baris mutasi saldo buku tabungan (FR-15, FR-40)
type LedgerEntry struct {
	EntryID     string  `json:"entry_id"`
	DepositID   string  `json:"deposit_id"`
	Timestamp   string  `json:"timestamp"`
	Type        string  `json:"type"` // SETORAN_TERKONFIRMASI, SETORAN_DIKOREKSI, KOREKSI_DUA_ORANG
	DeltaKg     float64 `json:"delta_kg"`
	VerifiedBy  string  `json:"verified_by"`
	AuditNote   string  `json:"audit_note"`
}

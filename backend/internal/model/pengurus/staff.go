package pengurus

// StaffQueueItem merepresentasikan item antrean di meja timbang pos RW (FR-30 s/d FR-35)
type StaffQueueItem struct {
	ID                 string  `json:"id"`
	MemberCode         string  `json:"member_code"`
	MemberName         string  `json:"member_name"`
	SubmittedAt        string  `json:"submitted_at"`
	Category           string  `json:"category"`
	EstimatedWeightKg  float64 `json:"estimated_weight_kg"`
	Confidence         float64 `json:"confidence"`
	Status             string  `json:"status"` // PERLU_PERHATIAN, INDIKASI_DUPLIKAT, SIAP_TIMBANG
	PriorityGroup      string  `json:"priority_group"`
	IsDuplicateSuspect bool    `json:"is_duplicate_suspect"`
	PHashDistance      int     `json:"phash_distance"`
	SHA256Short        string  `json:"sha256_short"`
	PhotoName          string  `json:"photo_name"`
	DuplicateRefID     string  `json:"duplicate_ref_id,omitempty"`
	Version            int     `json:"version"` // Optimistic locking version
	Notes              string  `json:"notes"`
	IsManual           bool    `json:"is_manual"`
}

// DecisionPayload merepresentasikan keputusan verifikasi pengurus di meja timbang
type DecisionPayload struct {
	Action            string  `json:"action"` // CONFIRM/KONFIRMASI, CORRECT/KOREKSI, REJECT/TOLAK, MARK_DUPLICATE/DUPLIKAT
	WeightKg          float64 `json:"weight_kg"`
	Category          string  `json:"category"`
	SecondaryCategory string  `json:"secondary_category,omitempty"`
	SecondaryWeightKg float64 `json:"secondary_weight_kg,omitempty"`
	Reason            string  `json:"reason"` // Wajib min 10 karakter jika CORRECT/REJECT
	PhysicalInspected bool    `json:"physical_inspected"`
	Version           int     `json:"version"`
	VerifiedBy        string  `json:"verified_by"`
}

// BalanceCorrectionRequest merepresentasikan pengajuan koreksi saldo dua akun (FR-41)
type BalanceCorrectionRequest struct {
	ID              string  `json:"id"`
	MemberCode      string  `json:"member_code"`
	MemberName      string  `json:"member_name"`
	DepositRef      string  `json:"deposit_ref"`
	DeltaKg         float64 `json:"delta_kg"`
	Reason          string  `json:"reason"`
	SubmittedBy     string  `json:"submitted_by"`
	SubmittedAt     string  `json:"submitted_at"`
	Status          string  `json:"status"` // DIAJUKAN, DISETUJUI, DITOLAK
	ApprovedBy      string  `json:"approved_by,omitempty"`
	ApprovedAt      string  `json:"approved_at,omitempty"`
}

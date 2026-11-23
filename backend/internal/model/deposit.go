package model

import "time"

// StatusSetoran mendefinisikan tahapan siklus hidup setoran sampah
type StatusSetoran string

const (
	StatusDiunggah           StatusSetoran = "DIUNGGAH"
	StatusDiklasifikasi       StatusSetoran = "DIKLASIFIKASI"
	StatusMenungguVerifikasi StatusSetoran = "MENUNGGU_VERIFIKASI"
	StatusPerluPerhatian     StatusSetoran = "PERLU_PERHATIAN"
	StatusGagalKlasifikasi   StatusSetoran = "GAGAL_KLASIFIKASI"
	StatusDikonfirmasi       StatusSetoran = "DIKONFIRMASI"
	StatusDikoreksi          StatusSetoran = "DIKOREKSI"
	StatusDitolak            StatusSetoran = "DITOLAK"
	StatusDuplikat           StatusSetoran = "DUPLIKAT"
)

// Deposit mewakili satu transaksi setoran sampah oleh warga
type Deposit struct {
	ID              string        `json:"id"`
	MemberID        string        `json:"member_id"`
	MemberName      string        `json:"member_name"`
	BankSampahID    string        `json:"bank_sampah_id"`
	SessionID       string        `json:"session_id,omitempty"`
	PhotoPath       string        `json:"photo_path,omitempty"`
	PhotoSHA256     string        `json:"photo_sha256,omitempty"`
	PhotoPHash      string        `json:"photo_phash,omitempty"`
	IdempotencyKey  string        `json:"idempotency_key"`
	Category        string        `json:"category"`
	EstimatedWeight float64       `json:"estimated_weight"` // estimasi bacaan AI
	ActualWeight    float64       `json:"actual_weight"`    // berat timbangan fisik
	Confidence      float64       `json:"confidence"`
	Status          StatusSetoran `json:"status"`
	Version         int           `json:"version"`          // Optimistic Concurrency Control (OCC)
	IsManual        bool          `json:"is_manual"`
	IsTrashNetMatch bool          `json:"is_trashnet_match"`
	AuditNote       string        `json:"audit_note,omitempty"`
	VerifiedBy      string        `json:"verified_by,omitempty"`
	VerifiedAt      *time.Time    `json:"verified_at,omitempty"`
	CreatedAt       time.Time     `json:"created_at"`
	UpdatedAt       time.Time     `json:"updated_at"`
}

// SetoranBaris memfasilitasi sampah campur multi-kategori
type SetoranBaris struct {
	ID        string  `json:"id"`
	DepositID string  `json:"deposit_id"`
	Category  string  `json:"category"`
	WeightKg  float64 `json:"weight_kg"`
}

// VerifyDepositRequest DTO saat pengurus memverifikasi antrean
type VerifyDepositRequest struct {
	Action       string  `json:"action"` // KONFIRMASI, KOREKSI, TOLAK, DUPLIKAT
	Category     string  `json:"category,omitempty"`
	ActualWeight float64 `json:"actual_weight"`
	Reason       string  `json:"reason"` // Wajib min 10 karakter jika Koreksi/Tolak
	Version      int     `json:"version"` // OCC version check
}

// ManualDepositRequest DTO untuk input manual pengurus
type ManualDepositRequest struct {
	MemberID     string  `json:"member_id"`
	Category     string  `json:"category"`
	ActualWeight float64 `json:"actual_weight"`
	Note         string  `json:"note,omitempty"`
}

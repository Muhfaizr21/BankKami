package konfigurasi_sistem

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// KunciKonfigurasi daftar kunci baku pada tabel `konfigurasi` (ARCHITECTURE Bab 5 & README)
const (
	KeyConfidenceThreshold      = "CONFIDENCE_THRESHOLD"       // Default: "0.70"
	KeyPhotoRetentionDays       = "PHOTO_RETENTION_DAYS"       // Default: "90"
	KeyMaxUploadSizeMB          = "MAX_UPLOAD_SIZE_MB"         // Default: "5"
	KeyClassificationTimeoutSec = "CLASSIFICATION_TIMEOUT_SEC" // Default: "30"
	KeyLoginLockoutMinutes      = "LOGIN_LOCKOUT_MINUTES"      // Default: "15"
	KeyMaxLoginAttempts         = "MAX_LOGIN_ATTEMPTS"         // Default: "5"
	KeyMinReasonLength          = "MIN_REASON_LENGTH"          // Default: "10"
)

// ItemKonfigurasiSistem mewakili baris tabel `konfigurasi` pada menu `⚙️ Konfigurasi Sistem & Retensi`
type ItemKonfigurasiSistem struct {
	Kunci       string    `json:"kunci" db:"kunci"`
	Nilai       string    `json:"nilai" db:"nilai"`
	TipeData    string    `json:"tipe_data" db:"tipe_data"` // "float", "int", "string", "bool"
	Deskripsi   string    `json:"deskripsi" db:"deskripsi"`
	DiubahOleh  *string   `json:"diubah_oleh,omitempty" db:"diubah_oleh"`
	UpdatedAt   time.Time `json:"updated_at" db:"updated_at"`
}

// UbahKonfigurasiRequest DTO saat Superadmin mengubah parameter sistem (setiap perubahan tercatat di log_audit)
type UbahKonfigurasiRequest struct {
	AdminID   string `json:"admin_id"`
	Kunci     string `json:"kunci"`
	NilaiBaru string `json:"nilai_baru"`
	Alasan    string `json:"alasan"` // Wajib dicatat ke log_audit
}

func (r *UbahKonfigurasiRequest) Validate() error {
	if strings.TrimSpace(r.Kunci) == "" || strings.TrimSpace(r.NilaiBaru) == "" {
		return errors.New("kunci dan nilai konfigurasi baru wajib diisi")
	}
	return common.ValidateMinReason(r.Alasan)
}

// BlacklistHashTrashNet mewakili tabel `blacklist_hash_publik` untuk menolak otomatis foto dataset publik
type BlacklistHashTrashNet struct {
	ID            string    `json:"id" db:"id"`
	SHA256Hash    string    `json:"sha256_hash" db:"sha256_hash"`
	PHash         string    `json:"phash" db:"phash"`
	SumberDataset string    `json:"sumber_dataset" db:"sumber_dataset"` // misal: "TrashNet-Stanford"
	LabelAsli     string    `json:"label_asli" db:"label_asli"`
	CreatedAt     time.Time `json:"created_at" db:"created_at"`
}

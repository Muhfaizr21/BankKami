package manajemen_akun

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

//BuatAkunPenggunaRequest mewakili form di menu `👤 Manajemen Akun & Penugasan` Superadmin (FR-03)
type BuatAkunPenggunaRequest struct {
	Username     string      `json:"username"`
	PasswordAwal string      `json:"password_awal"`
	NamaLengkap  string      `json:"nama_lengkap"`
	Role         common.Role `json:"role"`
	BankSampahID *string     `json:"bank_sampah_id,omitempty"` // Wajib jika Role == pengurus atau anggota
	WilayahRW    *string     `json:"wilayah_rw,omitempty"`     // Wajib jika Role == koordinator
}

// Validate menegakkan aturan FR-03 ("Superadmin membuat akun pengurus dan koordinator, lalu menetapkan bank sampah atau wilayah")
func (r *BuatAkunPenggunaRequest) Validate() error {
	if strings.TrimSpace(r.Username) == "" || strings.TrimSpace(r.NamaLengkap) == "" {
		return errors.New("username dan nama lengkap wajib diisi")
	}
	if len(r.PasswordAwal) < 8 {
		return errors.New("password awal minimal 8 karakter")
	}
	if !r.Role.IsValid() {
		return errors.New("role pengguna tidak valid")
	}
	if (r.Role == common.RolePengurus || r.Role == common.RoleAnggota) && (r.BankSampahID == nil || strings.TrimSpace(*r.BankSampahID) == "") {
		return errors.New("akun pengurus atau anggota wajib ditetapkan ke unit bank sampah (FR-03)")
	}
	if r.Role == common.RoleKoordinator && (r.WilayahRW == nil || strings.TrimSpace(*r.WilayahRW) == "") {
		return errors.New("akun koordinator wajib ditetapkan ke wilayah RT/RW (FR-03)")
	}
	return nil
}

// ItemAkunSistem menampilkan daftar pengguna beserta status kunci login 15 menit (FR-02, FR-03)
type ItemAkunSistem struct {
	UserID         string      `json:"user_id" db:"id"`
	Username       string      `json:"username" db:"username"`
	NamaLengkap    string      `json:"nama_lengkap" db:"nama_lengkap"`
	Role           common.Role `json:"role" db:"role"`
	BankSampahID   *string     `json:"bank_sampah_id,omitempty" db:"bank_sampah_id"`
	NamaBankSampah *string     `json:"nama_bank_sampah,omitempty" db:"nama_bank_sampah"`
	WilayahRW      *string     `json:"wilayah_rw,omitempty" db:"wilayah_rw"`
	IsActive       bool        `json:"is_active" db:"is_active"`
	FailedAttempts int         `json:"failed_attempts" db:"failed_attempts"`
	LockedUntil    *time.Time  `json:"locked_until,omitempty" db:"locked_until"`
	SedangTerkunci bool        `json:"sedang_terkunci"` // True jika gagal login >= 5x dalam 15 menit terakhir (FR-02)
	CreatedAt      time.Time   `json:"created_at" db:"created_at"`
}

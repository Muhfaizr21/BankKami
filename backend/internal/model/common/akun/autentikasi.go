package akun

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// Pengguna merepresentasikan tabel `pengguna` di PostgreSQL (ARCHITECTURE Bab 5)
type Pengguna struct {
	ID             string       `json:"id" db:"id"`
	Username       string       `json:"username" db:"username"`
	PasswordHash   string       `json:"-" db:"password_hash"`
	NamaLengkap    string       `json:"nama_lengkap" db:"nama_lengkap"`
	Role           common.Role  `json:"role" db:"role"`
	BankSampahID   *string      `json:"bank_sampah_id,omitempty" db:"bank_sampah_id"`
	WilayahRW      *string      `json:"wilayah_rw,omitempty" db:"wilayah_rw"`
	IsActive       bool         `json:"is_active" db:"is_active"`
	FailedAttempts int          `json:"-" db:"failed_attempts"`
	LockedUntil    *time.Time   `json:"locked_until,omitempty" db:"locked_until"`
	CreatedAt      time.Time    `json:"created_at" db:"created_at"`
	UpdatedAt      time.Time    `json:"updated_at" db:"updated_at"`
}

// IsLocked memeriksa apakah akun sedang dalam masa penguncian 15 menit (FR-02)
func (p *Pengguna) IsLocked(now time.Time) bool {
	return p.LockedUntil != nil && now.Before(*p.LockedUntil)
}

// RecordFailedLogin mencatat kegagalan login dan mengunci akun jika mencapai 5x (FR-02)
func (p *Pengguna) RecordFailedLogin(now time.Time) {
	p.FailedAttempts++
	if p.FailedAttempts >= common.MaxGagalLogin {
		lockUntil := now.Add(time.Duration(common.DurasiKunciAkunMenit) * time.Minute)
		p.LockedUntil = &lockUntil
	}
}

// ResetLoginAttempts menghapus hitungan gagal login setelah berhasil autentikasi
func (p *Pengguna) ResetLoginAttempts() {
	p.FailedAttempts = 0
	p.LockedUntil = nil
}

// LoginRequest DTO untuk FR-01 (Login dengan username dan password)
type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

func (r *LoginRequest) Validate() error {
	if strings.TrimSpace(r.Username) == "" || strings.TrimSpace(r.Password) == "" {
		return errors.New("username dan password wajib diisi")
	}
	return nil
}

// RegisterRequest DTO untuk pendaftaran akun warga/pengguna baru (FR-01, FR-03)
type RegisterRequest struct {
	NamaLengkap  string      `json:"nama_lengkap"`
	Username     string      `json:"username"`
	Password     string      `json:"password"`
	BankSampahID string      `json:"bank_sampah_id"`
	Role         common.Role `json:"role"`
}

func (r *RegisterRequest) Validate() error {
	if strings.TrimSpace(r.NamaLengkap) == "" || len(strings.TrimSpace(r.NamaLengkap)) < 3 {
		return errors.New("nama lengkap wajib diisi minimal 3 karakter")
	}
	if strings.TrimSpace(r.Username) == "" {
		return errors.New("username atau alamat email wajib diisi")
	}
	if len(r.Password) < 8 {
		return errors.New("kata sandi minimal 8 karakter")
	}
	if strings.TrimSpace(r.BankSampahID) == "" {
		return errors.New("unit pos bank sampah wajib dipilih")
	}
	if r.Role == "" {
		r.Role = common.RoleAnggota
	}
	return nil
}

// LoginResponse DTO hasil autentikasi (token dikirim via HttpOnly cookie sesuai NFR-04)
type LoginResponse struct {
	User            ProfilRingkas `json:"user"`
	AccessExpiresAt time.Time     `json:"access_expires_at"`
}

// ProfilRingkas informasi identitas di header sidebar untuk semua role
type ProfilRingkas struct {
	ID             string      `json:"id"`
	Username       string      `json:"username"`
	NamaLengkap    string      `json:"nama_lengkap"`
	Role           common.Role `json:"role"`
	KodeAnggota    *string     `json:"kode_anggota,omitempty"`
	BankSampahID   *string     `json:"bank_sampah_id,omitempty"`
	NamaBankSampah *string     `json:"nama_bank_sampah,omitempty"`
	WilayahRW      *string     `json:"wilayah_rw,omitempty"`
}

// GantiPasswordRequest DTO untuk FR-04 (Pengguna mengganti password sendiri)
type GantiPasswordRequest struct {
	PasswordLama       string `json:"password_lama"`
	PasswordBaru       string `json:"password_baru"`
	KonfirmasiPassword string `json:"konfirmasi_password"`
}

func (r *GantiPasswordRequest) Validate() error {
	if r.PasswordLama == "" || r.PasswordBaru == "" {
		return errors.New("password lama dan password baru wajib diisi")
	}
	if len(r.PasswordBaru) < 8 {
		return errors.New("password baru minimal 8 karakter")
	}
	if r.PasswordBaru != r.KonfirmasiPassword {
		return errors.New("konfirmasi password baru tidak cocok")
	}
	if r.PasswordLama == r.PasswordBaru {
		return errors.New("password baru tidak boleh sama dengan password lama")
	}
	return nil
}

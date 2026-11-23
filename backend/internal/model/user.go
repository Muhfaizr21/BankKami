package model

import "time"

// Role mendefinisikan peran pengguna di Bankami
type Role string

const (
	RoleAnggota     Role = "anggota"
	RolePengurus    Role = "pengurus"
	RoleKoordinator Role = "koordinator"
	RoleSuperadmin  Role = "superadmin"
)

// User merepresentasikan entitas pengguna dalam sistem
type User struct {
	ID             string    `json:"id"`
	Username       string    `json:"username"`
	FullName       string    `json:"full_name"`
	PasswordHash   string    `json:"-"`
	Role           Role      `json:"role"`
	BankSampahID   string    `json:"bank_sampah_id,omitempty"`
	WilayahRW      string    `json:"wilayah_rw,omitempty"`
	FailedAttempts int       `json:"-"`
	LockedUntil    *time.Time `json:"locked_until,omitempty"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}

// LoginRequest adalah DTO untuk request login
type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

// LoginResponse adalah DTO untuk hasil autentikasi
type LoginResponse struct {
	Token     string `json:"token"`
	User      User   `json:"user"`
	ExpiresAt string `json:"expires_at"`
}

// ChangePasswordRequest adalah DTO untuk perubahan kata sandi
type ChangePasswordRequest struct {
	OldPassword string `json:"old_password"`
	NewPassword string `json:"new_password"`
}

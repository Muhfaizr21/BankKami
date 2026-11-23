package manajemen_bank_sampah

import (
	"errors"
	"strings"
	"time"
)

// UnitBankSampah mewakili tabel `bank_sampah` pada menu `🏛️ Manajemen Bank Sampah` Superadmin (FR-70)
type UnitBankSampah struct {
	ID                string    `json:"id" db:"id"`
	KodePos           string    `json:"kode_pos" db:"kode_pos"`
	Nama              string    `json:"nama" db:"nama"`
	Alamat            string    `json:"alamat" db:"alamat"`
	Kelurahan         string    `json:"kelurahan" db:"kelurahan"`
	WilayahRW         string    `json:"wilayah_rw" db:"wilayah_rw"`
	JadwalSesiDefault string    `json:"jadwal_sesi_default" db:"jadwal_sesi"`
	KoordinatorUserID *string   `json:"koordinator_user_id,omitempty" db:"koordinator_id"`
	NamaKoordinator   *string   `json:"nama_koordinator,omitempty" db:"nama_koordinator"`
	JumlahPengurus    int       `json:"jumlah_pengurus" db:"jumlah_pengurus"` // Untuk cek syarat minimal 2 pengurus (PRD Bab 12.5 & FR-82)
	JumlahAnggota     int       `json:"jumlah_anggota" db:"jumlah_anggota"`
	IsActive          bool      `json:"is_active" db:"is_active"`
	CreatedAt         time.Time `json:"created_at" db:"created_at"`
	UpdatedAt         time.Time `json:"updated_at" db:"updated_at"`
}

// BuatBankSampahRequest DTO saat Superadmin menambah unit bank sampah baru (FR-70)
type BuatBankSampahRequest struct {
	KodePos           string  `json:"kode_pos"`
	Nama              string  `json:"nama"`
	Alamat            string  `json:"alamat"`
	Kelurahan         string  `json:"kelurahan"`
	WilayahRW         string  `json:"wilayah_rw"`
	JadwalSesiDefault string  `json:"jadwal_sesi_default"`
	KoordinatorUserID *string `json:"koordinator_user_id,omitempty"`
}

func (r *BuatBankSampahRequest) Validate() error {
	if strings.TrimSpace(r.Nama) == "" || strings.TrimSpace(r.WilayahRW) == "" {
		return errors.New("nama bank sampah dan wilayah RW wajib diisi (FR-70)")
	}
	return nil
}

// UbahStatusBankSampahRequest DTO untuk mengaktifkan / menonaktifkan bank sampah (FR-70)
type UbahStatusBankSampahRequest struct {
	BankSampahID string `json:"bank_sampah_id"`
	IsActive     bool   `json:"is_active"`
	Alasan       string `json:"alasan"`
}

// TetapkanKoordinatorRequest DTO untuk menetapkan koordinator RT/RW ke unit bank sampah (FR-03, FR-70)
type TetapkanKoordinatorRequest struct {
	BankSampahID      string `json:"bank_sampah_id"`
	KoordinatorUserID string `json:"koordinator_user_id"`
}

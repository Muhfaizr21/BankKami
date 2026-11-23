package master_kategori

import (
	"errors"
	"strings"
	"time"
)

// MasterKategoriMaterial mewakili tabel `kategori` pada menu `🏷️ Master Kategori Material` Superadmin (FR-71)
type MasterKategoriMaterial struct {
	ID        string    `json:"id" db:"id"`
	Nama      string    `json:"nama" db:"nama"`           // Constraint unik di PostgreSQL (ARCHITECTURE Bab 5)
	KodeAI    string    `json:"kode_ai" db:"kode_ai"`     // Label kelas CNN TrashNet (misal: "plastic", "cardboard", "paper", "metal", "glass")
	Deskripsi string    `json:"deskripsi" db:"deskripsi"` // Panduan pilah material
	IsActive  bool      `json:"is_active" db:"is_active"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}

// BuatKategoriRequest DTO untuk menambahkan master kategori sampah baru (FR-71)
type BuatKategoriRequest struct {
	Nama      string `json:"nama"`
	KodeAI    string `json:"kode_ai"`
	Deskripsi string `json:"deskripsi"`
}

func (r *BuatKategoriRequest) Validate() error {
	if strings.TrimSpace(r.Nama) == "" || strings.TrimSpace(r.KodeAI) == "" {
		return errors.New("nama kategori dan kode label AI wajib diisi (FR-71)")
	}
	return nil
}

// PerbaruiKategoriRequest DTO untuk memperbarui atau menonaktifkan kategori material (FR-71)
type PerbaruiKategoriRequest struct {
	KategoriID string `json:"kategori_id"`
	Nama       string `json:"nama"`
	KodeAI     string `json:"kode_ai"`
	Deskripsi  string `json:"deskripsi"`
	IsActive   bool   `json:"is_active"`
}

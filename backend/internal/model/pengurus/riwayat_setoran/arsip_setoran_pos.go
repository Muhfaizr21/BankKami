package riwayat_setoran

import (
	"time"

	"bankami/backend/internal/model/common"
)

// ItemRiwayatSetoranPos menampilkan daftar arsip di menu `📜 Riwayat Setoran Pos` pada sidebar Pengurus
type ItemRiwayatSetoranPos struct {
	SetoranID            string               `json:"setoran_id" db:"id"`
	KodeSetoran          string               `json:"kode_setoran" db:"kode_setoran"`
	KodeAnggota          string               `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota          string               `json:"nama_anggota" db:"nama_anggota"`
	KategoriMaterial     string               `json:"kategori_material" db:"kategori_material"`
	EstimasiBeratAIKg    float64              `json:"estimasi_berat_ai_kg" db:"estimasi_berat_kg"`
	BeratTimbanganKg     *float64             `json:"berat_timbangan_kg,omitempty" db:"berat_aktual_kg"`
	SelisihBeratKg       *float64             `json:"selisih_berat_kg,omitempty"` // Metrik akurasi berat (PRD Bab 9)
	Status               common.StatusSetoran `json:"status" db:"status"`
	IsManual             bool                 `json:"is_manual" db:"is_manual"`
	TanpaVerifikasiKedua bool                 `json:"tanpa_verifikasi_kedua" db:"tanpa_verifikasi_kedua"`
	NamaVerifikator      string               `json:"nama_verifikator" db:"nama_verifikator"`
	AlasanKeputusan      *string              `json:"alasan_keputusan,omitempty" db:"alasan_keputusan"`
	WaktuSetor           time.Time            `json:"waktu_setor" db:"created_at"`
	WaktuVerifikasi      *time.Time           `json:"waktu_verifikasi,omitempty" db:"diverifikasi_pada"`
}

// FilterRiwayatSetoranPos parameter pencarian dan filter untuk pengurus pos
type FilterRiwayatSetoranPos struct {
	BankSampahID string                `json:"bank_sampah_id"`
	Status       *common.StatusSetoran `json:"status,omitempty"`
	KategoriID   *string               `json:"kategori_id,omitempty"`
	AnggotaID    *string               `json:"anggota_id,omitempty"`
	HanyaManual  *bool                 `json:"hanya_manual,omitempty"`
	Pagination   common.PaginationFilter `json:"pagination"`
}

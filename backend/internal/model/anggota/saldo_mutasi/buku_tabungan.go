package saldo_mutasi

import (
	"time"

	"bankami/backend/internal/model/common"
)

// BukuTabunganAnggota mewakili tampilan menu `📒 Saldo & Riwayat Mutasi` milik warga (FR-15, FR-40)
type BukuTabunganAnggota struct {
	AnggotaID            string              `json:"anggota_id" db:"anggota_id"`
	KodeAnggota          string              `json:"kode_anggota" db:"kode_anggota"`
	NamaBankSampah       string              `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	TotalSaldoKg         float64             `json:"total_saldo_kg" db:"total_saldo_kg"` // Jumlah seluruh entri ledger (FR-40)
	TotalTransaksiMasuk  int                 `json:"total_transaksi_masuk" db:"total_transaksi_masuk"`
	TotalTransaksiKoreksi int                `json:"total_transaksi_koreksi" db:"total_transaksi_koreksi"`
	RiwayatMutasi        []BarisMutasiWarga  `json:"riwayat_mutasi"`
}

// BarisMutasiWarga merepresentasikan satu baris buku besar `mutasi_saldo` yang dilihat warga (append-only)
type BarisMutasiWarga struct {
	MutasiID         string            `json:"mutasi_id" db:"id"`
	KodeMutasi       string            `json:"kode_mutasi" db:"kode_mutasi"`
	SetoranID        *string           `json:"setoran_id,omitempty" db:"setoran_id"`
	KoreksiID        *string           `json:"koreksi_id,omitempty" db:"koreksi_id"`
	KodeReferensi    string            `json:"kode_referensi" db:"kode_referensi"`
	JenisMutasi      common.JenisMutasi `json:"jenis_mutasi" db:"jenis_mutasi"`
	KategoriMaterial *string           `json:"kategori_material,omitempty" db:"kategori_material"`
	DeltaKg          float64           `json:"delta_kg" db:"delta_kg"` // (+) penambahan atau (-) penyesuaian koreksi
	DiverifikasiOleh string            `json:"diverifikasi_oleh" db:"diverifikasi_oleh"`
	CatatanAudit     string            `json:"catatan_audit" db:"catatan_audit"`
	WaktuTercatat    time.Time         `json:"waktu_tercatat" db:"created_at"`
}

// IsAppendOnly menandakan bahwa entri buku tabungan tidak pernah bisa diedit/dihapus (FR-40, NFR-06)
func (b BarisMutasiWarga) IsAppendOnly() bool {
	return true
}

// FilterMutasiWarga parameter filter riwayat mutasi pribadi anggota
type FilterMutasiWarga struct {
	AnggotaID   string             `json:"anggota_id"`
	JenisMutasi *common.JenisMutasi `json:"jenis_mutasi,omitempty"`
	Pagination  common.PaginationFilter `json:"pagination"`
}

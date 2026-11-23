package laporan_bulanan

import (
	"errors"
	"time"
)

// FormatEksporLaporan jenis format unduhan laporan sesuai FR-80 (CSV atau PDF)
type FormatEksporLaporan string

const (
	FormatCSV FormatEksporLaporan = "CSV"
	FormatPDF FormatEksporLaporan = "PDF"
)

// ParameterLaporanBulananPos request untuk menu `📥 Laporan Bulanan (CSV / PDF)` (FR-80)
type ParameterLaporanBulananPos struct {
	BankSampahID string              `json:"bank_sampah_id"`
	Bulan        int                 `json:"bulan"` // 1 - 12
	Tahun        int                 `json:"tahun"` // misal: 2026
	Format       FormatEksporLaporan `json:"format"`
}

func (p *ParameterLaporanBulananPos) Validate() error {
	if p.BankSampahID == "" {
		return errors.New("bank_sampah_id wajib diisi")
	}
	if p.Bulan < 1 || p.Bulan > 12 {
		return errors.New("bulan harus antara 1 sampai 12")
	}
	if p.Tahun < 2024 || p.Tahun > 2100 {
		return errors.New("tahun laporan tidak valid")
	}
	if p.Format != FormatCSV && p.Format != FormatPDF {
		return errors.New("format laporan harus CSV atau PDF (FR-80)")
	}
	return nil
}

// LaporanBulananPosData struktur data hasil agregasi tabel setoran dan ledger (ARCHITECTURE Bab 4.5)
type LaporanBulananPosData struct {
	BankSampahID          string                      `json:"bank_sampah_id"`
	NamaBankSampah        string                      `json:"nama_bank_sampah"`
	PeriodeBulan          int                         `json:"periode_bulan"`
	PeriodeTahun          int                         `json:"periode_tahun"`
	TotalAnggotaMenyetor  int                         `json:"total_anggota_menyetor"`
	TotalTransaksiSetoran int                         `json:"total_transaksi_setoran"`
	TotalBeratMasukKg     float64                     `json:"total_berat_masuk_kg"`
	TotalKoreksiSaldoKg   float64                     `json:"total_koreksi_saldo_kg"`
	RincianPerKategori    []RekapKategoriBulananPos   `json:"rincian_per_kategori"`
	DaftarMutasiBulanan   []BarisDetailLaporanBulanan `json:"daftar_mutasi_bulanan"`
	DicetakPada           time.Time                   `json:"dicetak_pada"`
}

// RekapKategoriBulananPos total tonase per jenis material selama 1 bulan
type RekapKategoriBulananPos struct {
	NamaKategori  string  `json:"nama_kategori" db:"nama_kategori"`
	JumlahSetoran int     `json:"jumlah_setoran" db:"jumlah_setoran"`
	TotalBeratKg  float64 `json:"total_berat_kg" db:"total_berat_kg"`
}

// BarisDetailLaporanBulanan baris rincian untuk diekspor ke CSV/PDF oleh pengurus pos
type BarisDetailLaporanBulanan struct {
	Tanggal          time.Time `json:"tanggal" db:"created_at"`
	KodeMutasi       string    `json:"kode_mutasi" db:"kode_mutasi"`
	KodeAnggota      string    `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota      string    `json:"nama_anggota" db:"nama_anggota"`
	JenisTransaksi   string    `json:"jenis_transaksi" db:"jenis_mutasi"`
	KategoriMaterial string    `json:"kategori_material" db:"kategori_material"`
	BeratKg          float64   `json:"berat_kg" db:"delta_kg"`
	Verifikator      string    `json:"verifikator" db:"diverifikasi_oleh"`
}

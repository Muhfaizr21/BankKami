package rekap_agregat

import (
	"errors"
	"time"
)

// PermintaanUnduhRekapAgregat request menu `📥 Unduh Rekap Agregat Bulanan` oleh Koordinator (FR-62, FR-63)
type PermintaanUnduhRekapAgregat struct {
	WilayahRW string `json:"wilayah_rw"`
	Bulan     int    `json:"bulan"` // 1 - 12
	Tahun     int    `json:"tahun"`
	Format    string `json:"format"` // "CSV" atau "PDF"
}

func (r *PermintaanUnduhRekapAgregat) Validate() error {
	if r.WilayahRW == "" {
		return errors.New("wilayah_rw wajib diisi")
	}
	if r.Bulan < 1 || r.Bulan > 12 {
		return errors.New("bulan harus antara 1 sampai 12")
	}
	if r.Format != "CSV" && r.Format != "PDF" {
		return errors.New("format rekap harus CSV atau PDF")
	}
	return nil
}

// DokumenRekapAgregatWilayah payload rekapitulasi kolektif tanpa PII (FR-62, FR-63)
type DokumenRekapAgregatWilayah struct {
	WilayahRW              string                     `json:"wilayah_rw"`
	PeriodeBulan           int                        `json:"periode_bulan"`
	PeriodeTahun           int                        `json:"periode_tahun"`
	TotalBankSampahAktif   int                        `json:"total_bank_sampah_aktif"`
	TotalWargaPartisipan   int                        `json:"total_warga_partisipan"`
	TotalTransaksiSetoran  int                        `json:"total_transaksi_setoran"`
	TotalTonaseTerkelolaKg float64                    `json:"total_tonase_terkelola_kg"`
	RekapPerPos            []BarisRekapAgregatPerPos  `json:"rekap_per_pos"`
	DicetakPada            time.Time                  `json:"dicetak_pada"`
}

// BarisRekapAgregatPerPos baris rekapitulasi per unit pos bank sampah (tanpa mencantumkan nama/saldo warga)
type BarisRekapAgregatPerPos struct {
	NamaBankSampah      string  `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	JumlahWargaAktif    int     `json:"jumlah_warga_aktif" db:"jumlah_warga_aktif"`
	JumlahSetoran       int     `json:"jumlah_setoran" db:"jumlah_setoran"`
	TotalBeratKg        float64 `json:"total_berat_kg" db:"total_berat_kg"`
	KategoriDominan     string  `json:"kategori_dominan" db:"kategori_dominan"`
}

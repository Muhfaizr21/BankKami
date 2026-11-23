package tren_material

// LaporanKomposisiMaterialWilayah mewakili menu `📊 Tren & Komposisi Material` pada sidebar Koordinator
type LaporanKomposisiMaterialWilayah struct {
	WilayahRW            string                        `json:"wilayah_rw"`
	PeriodeBulan         int                           `json:"periode_bulan"`
	PeriodeTahun         int                           `json:"periode_tahun"`
	TotalBeratWilayahKg  float64                       `json:"total_berat_wilayah_kg"`
	DistribusiMaterial   []ProporsiKategoriWilayah     `json:"distribusi_material"`
}

// ProporsiKategoriWilayah menampilkan agregat tonase dan persentase per jenis sampah tanpa data individu (FR-63)
type ProporsiKategoriWilayah struct {
	KategoriID        string  `json:"kategori_id" db:"kategori_id"`
	NamaKategori      string  `json:"nama_kategori" db:"nama_kategori"`
	JumlahTransaksi   int     `json:"jumlah_transaksi" db:"jumlah_transaksi"`
	TotalBeratKg      float64 `json:"total_berat_kg" db:"total_berat_kg"`
	PersentaseTonase  float64 `json:"persentase_tonase"`
}

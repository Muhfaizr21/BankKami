package panduan

// PanduanPilahDanFoto menyajikan informasi menu `📖 Panduan Pilah & Foto` (Mitigasi Risiko PRD Bab 11)
type PanduanPilahDanFoto struct {
	AturanUnggah     AturanTeknisFoto        `json:"aturan_unggah"`
	LangkahPemotretan []TipsKualitasFoto     `json:"langkah_pemotretan"`
	DaftarMaterial   []KategoriMaterialWarga `json:"daftar_material"`
}

// AturanTeknisFoto merangkum batasan FR-11 untuk ditampilkan di layar panduan warga
type AturanTeknisFoto struct {
	FormatDiizinkan []string `json:"format_diizinkan"` // ["JPG", "PNG", "HEIC"]
	MaksimalUkuranMB int     `json:"maksimal_ukuran_mb"` // 5 MB
	MasaRetensiHari  int     `json:"masa_retensi_hari"`  // 90 Hari (NFR-05)
}

// TipsKualitasFoto panduan visual agar akurasi kamera AI tinggi
type TipsKualitasFoto struct {
	Urutan      int    `json:"urutan"`
	Judul       string `json:"judul"`
	Deskripsi   string `json:"deskripsi"`
	ContohBenar string `json:"contoh_benar"`
	ContohSalah string `json:"contoh_salah"`
}

// KategoriMaterialWarga daftar jenis sampah daur ulang yang diterima pos bank sampah
type KategoriMaterialWarga struct {
	KategoriID       string `json:"kategori_id" db:"id"`
	NamaKategori     string `json:"nama_kategori" db:"nama"`
	KodeKelasAI      string `json:"kode_kelas_ai" db:"kode_ai"`
	SyaratPenerimaan string `json:"syarat_penerimaan" db:"deskripsi"`
	IsActive         bool   `json:"is_active" db:"is_active"`
}

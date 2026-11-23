package ringkasan_pos

import "time"

// RingkasanOperasionalPos menyajikan data menu `📊 Ringkasan Pos Hari Ini` pada sidebar Pengurus
type RingkasanOperasionalPos struct {
	BankSampahID        string                    `json:"bank_sampah_id" db:"bank_sampah_id"`
	NamaBankSampah      string                    `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	WilayahRW           string                    `json:"wilayah_rw" db:"wilayah_rw"`
	TanggalOperasional  time.Time                 `json:"tanggal_operasional"`
	MetrikAntrean       MetrikAntreanHarian       `json:"metrik_antrean"`
	TonaseHarianTotalKg float64                   `json:"tonase_harian_total_kg" db:"tonase_harian_total_kg"`
	TonasePerKategori   []TonaseKategoriHarianPos `json:"tonase_per_kategori"`
	StatusLayananAI     StatusLayananAIPos        `json:"status_layanan_ai"`
}

// MetrikAntreanHarian menampilkan breakdown badge antrean di sidebar Pengurus (`⚖️ Antrean Verifikasi`)
type MetrikAntreanHarian struct {
	TotalMenunggu       int `json:"total_menunggu" db:"total_menunggu"`
	JumlahPerluPerhatian int `json:"jumlah_perlu_perhatian" db:"jumlah_perlu_perhatian"` // Skor AI < 0.70 / Gagal AI (FR-22)
	JumlahIndikasiDuplikat int `json:"jumlah_indikasi_duplikat" db:"jumlah_indikasi_duplikat"` // SHA-256 / pHash mirip (FR-35)
	JumlahSiapTimbang   int `json:"jumlah_siap_timbang" db:"jumlah_siap_timbang"`         // Skor AI >= 0.70
	SelesaiHariIni      int `json:"selesai_hari_ini" db:"selesai_hari_ini"`
}

// TonaseKategoriHarianPos merinci hasil timbangan fisik pos hari ini per material
type TonaseKategoriHarianPos struct {
	KategoriID    string  `json:"kategori_id" db:"kategori_id"`
	NamaKategori  string  `json:"nama_kategori" db:"nama_kategori"`
	JumlahSetoran int     `json:"jumlah_setoran" db:"jumlah_setoran"`
	TotalBeratKg  float64 `json:"total_berat_kg" db:"total_berat_kg"`
}

// StatusLayananAIPos memberitahu pengurus jika layanan AI sedang lambat/down sehingga tetap bisa input manual (FR-24)
type StatusLayananAIPos struct {
	IsAvailable          bool    `json:"is_available"`
	RataRataWaktuDetik   float64 `json:"rata_rata_waktu_detik"`
	PesanModeOperasional string  `json:"pesan_mode_operasional"`
}

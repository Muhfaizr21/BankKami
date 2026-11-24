package statistik_wilayah

import "time"

// DashboardStatistikWilayah mewakili menu `📈 Dashboard Statistik Wilayah` untuk Koordinator RT/RW
// Catatan SOLID (ISP & Privasi): Struct ini DIJAMIN tidak memiliki field nama warga, foto, atau saldo individu.
type DashboardStatistikWilayah struct {
	WilayahRW             string                     `json:"wilayah_rw" db:"wilayah_rw"`
	JumlahPosAktif        int                        `json:"jumlah_pos_aktif" db:"jumlah_pos_aktif"`
	JumlahAnggotaAktif    int                        `json:"jumlah_anggota_aktif" db:"jumlah_anggota_aktif"`       //
	TotalSetoranBulanIni  int                        `json:"total_setoran_bulan_ini" db:"total_setoran_bulan_ini"` //
	TotalBeratBulanIniKg  float64                    `json:"total_berat_bulan_ini_kg" db:"total_berat_bulan_ini_kg"` //
	TotalBeratKumulatifKg float64                    `json:"total_berat_kumulatif_kg" db:"total_berat_kumulatif_kg"`
	TrenBulanan           []TitikTrenBulananWilayah  `json:"tren_bulanan"`                                         //
	DiperbaruiPada        time.Time                  `json:"diperbarui_pada"`
}

// TitikTrenBulananWilayah mewakili data grafik tren bulanan wilayah secara kolektif
type TitikTrenBulananWilayah struct {
	Tahun              int     `json:"tahun" db:"tahun"`
	Bulan              int     `json:"bulan" db:"bulan"`
	LabelBulan         string  `json:"label_bulan"`
	AnggotaAktifSetor  int     `json:"anggota_aktif_setor" db:"anggota_aktif_setor"`
	JumlahSetoran      int     `json:"jumlah_setoran" db:"jumlah_setoran"`
	TotalBeratKg       float64 `json:"total_berat_kg" db:"total_berat_kg"`
}

// ContainsPersonalData mengembalikan false sebagai jaminan kepatuhan kontrak privasi
func (d DashboardStatistikWilayah) ContainsPersonalData() bool {
	return false
}

package beranda

import (
	"time"

	"bankami/backend/internal/model/common"
)

// RingkasanBerandaAnggota menyajikan data menu `🏠 Beranda & Ringkasan` pada sidebar Anggota
type RingkasanBerandaAnggota struct {
	AnggotaID            string                    `json:"anggota_id" db:"anggota_id"`
	KodeAnggota          string                    `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota          string                    `json:"nama_anggota" db:"nama_anggota"`
	NamaBankSampah       string                    `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	SaldoTerkonfirmasiKg float64                   `json:"saldo_terkonfirmasi_kg" db:"saldo_terkonfirmasi_kg"`
	KontribusiBulanIni   StatistikKontribusiWarga  `json:"kontribusi_bulan_ini"`
	SetoranTerakhir      *TrackerSetoranTerakhir   `json:"setoran_terakhir,omitempty"`
}

// StatistikKontribusiWarga merangkum keaktifan warga pada bulan berjalan
type StatistikKontribusiWarga struct {
	BulanTahun              string  `json:"bulan_tahun"`
	TotalSetoranTerkonfirmasi int   `json:"total_setoran_terkonfirmasi" db:"total_setoran_terkonfirmasi"`
	TotalBeratKg            float64 `json:"total_berat_kg" db:"total_berat_kg"`
	SetoranMenungguAntrean  int     `json:"setoran_menunggu_antrean" db:"setoran_menunggu_antrean"`
}

// TrackerSetoranTerakhir menampilkan kartu progres setoran terbaru warga di halaman beranda
type TrackerSetoranTerakhir struct {
	SetoranID        string               `json:"setoran_id" db:"setoran_id"`
	KodeSetoran      string               `json:"kode_setoran" db:"kode_setoran"`
	KategoriMaterial string               `json:"kategori_material" db:"kategori_material"`
	EstimasiBeratKg  float64              `json:"estimasi_berat_kg" db:"estimasi_berat_kg"`
	BeratAktualKg    *float64             `json:"berat_aktual_kg,omitempty" db:"berat_aktual_kg"`
	Status           common.StatusSetoran `json:"status" db:"status"`
	WaktuUnggah      time.Time            `json:"waktu_unggah" db:"waktu_unggah"`
	CatatanPengurus  *string              `json:"catatan_pengurus,omitempty" db:"catatan_pengurus"`
}

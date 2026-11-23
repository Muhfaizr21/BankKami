package daftar_bank_sampah

import "time"

// ItemBankSampahWilayah mewakili baris pos pada menu `🏛️ Daftar & Status Bank Sampah` Koordinator (FR-61, FR-63)
type ItemBankSampahWilayah struct {
	BankSampahID            string     `json:"bank_sampah_id" db:"id"`
	NamaBankSampah          string     `json:"nama_bank_sampah" db:"nama"`
	AlamatPos               string     `json:"alamat_pos" db:"alamat"`
	WilayahRW               string     `json:"wilayah_rw" db:"wilayah_rw"`
	JadwalSesi              string     `json:"jadwal_sesi" db:"jadwal_sesi"`
	IsActive                bool       `json:"is_active" db:"is_active"`
	JumlahAnggotaTerdaftar  int        `json:"jumlah_anggota_terdaftar" db:"jumlah_anggota_terdaftar"`
	JumlahAnggotaAktifBulan int        `json:"jumlah_anggota_aktif_bulan" db:"jumlah_anggota_aktif_bulan"`
	TotalSetoranBulanIni    int        `json:"total_setoran_bulan_ini" db:"total_setoran_bulan_ini"`
	TotalBeratBulanIniKg    float64    `json:"total_berat_bulan_ini_kg" db:"total_berat_bulan_ini_kg"`
	AktivitasTerakhirPada   *time.Time `json:"aktivitas_terakhir_pada,omitempty" db:"aktivitas_terakhir_pada"`
}

// FilterBankSampahWilayah parameter filter daftar pos di wilayah koordinator
type FilterBankSampahWilayah struct {
	WilayahRW  string `json:"wilayah_rw"`
	HanyaAktif *bool  `json:"hanya_aktif,omitempty"`
}

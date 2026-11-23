package daftar_anggota

import "time"

// ItemAnggotaPos mewakili baris warga pada menu `👥 Daftar Anggota Pos` di sidebar Pengurus
type ItemAnggotaPos struct {
	AnggotaID            string     `json:"anggota_id" db:"id"`
	UserID               string     `json:"user_id" db:"user_id"`
	BankSampahID         string     `json:"bank_sampah_id" db:"bank_sampah_id"`
	KodeAnggota          string     `json:"kode_anggota" db:"kode_anggota"`
	NamaLengkap          string     `json:"nama_lengkap" db:"nama_lengkap"`
	Username             string     `json:"username" db:"username"`
	SaldoTerkonfirmasiKg float64    `json:"saldo_terkonfirmasi_kg" db:"saldo_terkonfirmasi_kg"`
	TotalSetoranSelesai  int        `json:"total_setoran_selesai" db:"total_setoran_selesai"`
	SetoranTerakhirPada  *time.Time `json:"setoran_terakhir_pada,omitempty" db:"setoran_terakhir_pada"`
	StatusAktif          bool       `json:"status_aktif" db:"status_aktif"`
	TerdaftarPada        time.Time  `json:"terdaftar_pada" db:"created_at"`
}

// PencarianAnggotaPosFilter parameter pencarian cepat anggota saat pelayanan di meja timbang
type PencarianAnggotaPosFilter struct {
	BankSampahID string `json:"bank_sampah_id"`
	KataKunci    string `json:"kata_kunci,omitempty"` // Nama atau Kode Anggota (misal: ANG-041)
	HanyaAktif   bool   `json:"hanya_aktif"`
}

package model

import (
	"time"

	"bankami/backend/internal/model/common"
)

// Deposit adalah entitas inti tabel `setoran` di PostgreSQL yang menjembatani seluruh role (ARCHITECTURE Bab 5)
type Deposit struct {
	ID                   string               `json:"id" db:"id"`
	KodeSetoran          string               `json:"kode_setoran" db:"kode_setoran"`
	AnggotaID            string               `json:"anggota_id" db:"anggota_id"`
	BankSampahID         string               `json:"bank_sampah_id" db:"bank_sampah_id"`
	KategoriID           *string              `json:"kategori_id,omitempty" db:"kategori_id"`
	JadwalSesi           string               `json:"jadwal_sesi" db:"jadwal_sesi"`
	FotoPath             *string              `json:"foto_path,omitempty" db:"foto_path"`
	HashFotoSHA256       *string              `json:"hash_foto_sha256,omitempty" db:"hash_foto"`
	PHashFoto            *string              `json:"phash_foto,omitempty" db:"phash_foto"`
	IdempotencyKey       string               `json:"idempotency_key" db:"idempotency_key"`
	PrediksiKategoriID   *string              `json:"prediksi_kategori_id,omitempty" db:"prediksi_kategori_id"`
	EstimasiBeratKg      float64              `json:"estimasi_berat_kg" db:"estimasi_berat_kg"`
	SkorKepercayaan      float64              `json:"skor_kepercayaan" db:"skor_kepercayaan"`
	BeratAktualKg        *float64             `json:"berat_aktual_kg,omitempty" db:"berat_aktual_kg"`
	Status               common.StatusSetoran `json:"status" db:"status"`
	IsManual             bool                 `json:"is_manual" db:"is_manual"`
	TanpaVerifikasiKedua bool                 `json:"tanpa_verifikasi_kedua" db:"tanpa_verifikasi_kedua"`
	IsDuplikatFlag       bool                 `json:"is_duplikat_flag" db:"is_duplikat_flag"`
	AlasanKeputusan      *string              `json:"alasan_keputusan,omitempty" db:"alasan_keputusan"`
	DiverifikasiOleh     *string              `json:"diverifikasi_oleh,omitempty" db:"diverifikasi_oleh"`
	DiverifikasiPada     *time.Time           `json:"diverifikasi_pada,omitempty" db:"diverifikasi_pada"`
	Version              int                  `json:"version" db:"version"`
	FotoDihapusPada      *time.Time           `json:"foto_dihapus_pada,omitempty" db:"foto_dihapus_pada"`
	CreatedAt            time.Time            `json:"created_at" db:"created_at"`
	UpdatedAt            time.Time            `json:"updated_at" db:"updated_at"`
}

// JobKlasifikasi adalah entitas tabel `job_klasifikasi` untuk antrean worker AI dengan SELECT ... FOR UPDATE SKIP LOCKED
type JobKlasifikasi struct {
	ID            string                  `json:"id" db:"id"`
	SetoranID     string                  `json:"setoran_id" db:"setoran_id"`
	StatusAntrean common.StatusAntreanJob `json:"status_antrean" db:"status_antrean"`
	PercobaanKe   int                     `json:"percobaan_ke" db:"percobaan_ke"`
	MaksPercobaan int                     `json:"maks_percobaan" db:"maks_percobaan"`
	PesanError    *string                 `json:"pesan_error,omitempty" db:"pesan_error"`
	LockedAt      *time.Time              `json:"locked_at,omitempty" db:"locked_at"`
	SelesaiPada   *time.Time              `json:"selesai_pada,omitempty" db:"selesai_pada"`
	CreatedAt     time.Time               `json:"created_at" db:"created_at"`
	UpdatedAt     time.Time               `json:"updated_at" db:"updated_at"`
}

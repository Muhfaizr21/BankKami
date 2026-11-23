package status_setoran

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// ItemStatusSetoran mewakili baris setoran warga pada menu `⏳ Status & Antrean Setoran` (FR-12, FR-13, FR-14)
type ItemStatusSetoran struct {
	SetoranID          string               `json:"setoran_id" db:"id"`
	KodeSetoran        string               `json:"kode_setoran" db:"kode_setoran"`
	NamaBankSampah     string               `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	JadwalSesi         string               `json:"jadwal_sesi" db:"jadwal_sesi"`
	KategoriMaterial   string               `json:"kategori_material" db:"kategori_material"`
	EstimasiBeratKg    float64              `json:"estimasi_berat_kg" db:"estimasi_berat_kg"`
	LabelBeratEstimasi string               `json:"label_berat_estimasi"` // FR-23: selalu berlabel "Estimasi"
	BeratAktualKg      *float64             `json:"berat_aktual_kg,omitempty" db:"berat_aktual_kg"`
	Status             common.StatusSetoran `json:"status" db:"status"`
	AlasanPengurus     *string              `json:"alasan_pengurus,omitempty" db:"alasan_keputusan"`
	BisaKirimUlang     bool                 `json:"bisa_kirim_ulang"` // True hanya jika Status == GAGAL_KLASIFIKASI (FR-13)
	WaktuDikirim       time.Time            `json:"waktu_dikirim" db:"created_at"`
	WaktuDiverifikasi  *time.Time           `json:"waktu_diverifikasi,omitempty" db:"diverifikasi_pada"`
}

// CanResubmit menegakkan aturan FR-13 (Anggota hanya dapat mengirim ulang setoran yang berstatus Gagal Klasifikasi)
func (i *ItemStatusSetoran) CanResubmit() bool {
	return i.Status == common.StatusGagalKlasifikasi
}

// CanMemberEdit menegakkan aturan FR-14 (Anggota tidak dapat mengubah setoran setelah dikirim)
func (i *ItemStatusSetoran) CanMemberEdit() bool {
	return false
}

// KirimUlangSetoranRequest DTO untuk mengirim ulang foto ketika layanan AI gagal klasifikasi (FR-13)
type KirimUlangSetoranRequest struct {
	SetoranID      string               `json:"setoran_id"`
	AnggotaID      string               `json:"anggota_id"`
	StatusSaatIni  common.StatusSetoran `json:"status_saat_ini"`
	IdempotencyKey string               `json:"idempotency_key"`
	FotoPathBaru   string               `json:"-"`
	HashSHA256Baru string               `json:"hash_sha256_baru"`
	HashPHashBaru  string               `json:"hash_phash_baru"`
}

// Validate memastikan hanya setoran GAGAL_KLASIFIKASI yang boleh dikirim ulang (FR-13)
func (r *KirimUlangSetoranRequest) Validate() error {
	if strings.TrimSpace(r.SetoranID) == "" || strings.TrimSpace(r.AnggotaID) == "" {
		return errors.New("id setoran dan id anggota wajib diisi")
	}
	if r.StatusSaatIni != common.StatusGagalKlasifikasi {
		return common.ErrResubmitNotAllowed
	}
	return nil
}

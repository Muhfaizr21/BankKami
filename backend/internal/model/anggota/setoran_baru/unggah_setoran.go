package setoran_baru

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// LabelEstimasiWajib adalah label konstanta sesuai FR-23 ("Berat dari foto selalu ditampilkan dengan label estimasi")
const LabelEstimasiWajib = "Estimasi (Menunggu Timbangan Fisik Pengurus)"

// BuatSetoranRequest mewakili payload unggah setoran baru di menu `📸 Setoran Baru` (FR-10, FR-11, FR-50)
type BuatSetoranRequest struct {
	AnggotaID      string            `json:"anggota_id"`
	BankSampahID   string            `json:"bank_sampah_id"`
	KategoriAwalID *string           `json:"kategori_awal_id,omitempty"`
	JadwalSesi     string            `json:"jadwal_sesi"`
	IdempotencyKey string            `json:"idempotency_key"` // Header Idempotency-Key (FR-50)
	Foto           MetadataFileFoto  `json:"foto"`
}

// MetadataFileFoto mewakili informasi berkas foto yang diunggah warga (FR-11, FR-50)
type MetadataFileFoto struct {
	NamaFileAsli string `json:"nama_file_asli"`
	FormatExt    string `json:"format_ext"`     // JPG, PNG, atau HEIC
	UkuranBytes  int64  `json:"ukuran_bytes"`   // Maksimal 5 MB
	PathSimpan   string `json:"-"`              // Disimpan di disk lokal terproteksi
	HashSHA256   string `json:"hash_sha256"`    // Untuk cek foto identik & TrashNet
	HashPHash    string `json:"hash_phash"`     // Perceptual hash untuk cek kemiripan gambar
}

// Validate menerapkan aturan FR-10, FR-11, dan FR-50 secara ketat (SRP)
func (r *BuatSetoranRequest) Validate() error {
	if strings.TrimSpace(r.AnggotaID) == "" || strings.TrimSpace(r.BankSampahID) == "" {
		return errors.New("identitas anggota dan tujuan bank sampah wajib dipilih (FR-10)")
	}
	if strings.TrimSpace(r.IdempotencyKey) == "" {
		return errors.New("idempotency_key wajib disertakan untuk mencegah pengiriman ganda (FR-50)")
	}
	return r.Foto.Validate()
}

// Validate memeriksa syarat format JPG/PNG/HEIC dan ukuran maksimal 5 MB (FR-11)
func (f *MetadataFileFoto) Validate() error {
	if f.UkuranBytes <= 0 || f.UkuranBytes > common.MaxUkuranFotoBytes {
		return common.ErrPhotoSizeExceeded
	}
	ext := strings.ToUpper(strings.TrimPrefix(strings.TrimSpace(f.FormatExt), "."))
	switch ext {
	case "JPG", "JPEG", "PNG", "HEIC":
		return nil
	default:
		return common.ErrInvalidPhotoFormat
	}
}

// HasilPemeriksaanKeaslianFoto menyimpan hasil lapisan anti-duplikat (FR-50, FR-51)
type HasilPemeriksaanKeaslianFoto struct {
	IsIdempotentReplay  bool    `json:"is_idempotent_replay"`
	IsTrashNetDataset   bool    `json:"is_trashnet_dataset"` // Jika true, tolak otomatis (FR-51)
	IsExactSHA256Match  bool    `json:"is_exact_sha256_match"`
	IsSimilarPHashMatch bool    `json:"is_similar_phash_match"`
	JarakHammingPHash   int     `json:"jarak_hamming_phash"`
	SetoranSerupaID     *string `json:"setoran_serupa_id,omitempty"`
}

// HasilBacaanKameraAI mewakili output prediksi AI dengan label wajib "Estimasi" (FR-21, FR-22, FR-23)
type HasilBacaanKameraAI struct {
	PrediksiKategoriID   string  `json:"prediksi_kategori_id" db:"prediksi_kategori_id"`
	PrediksiKategoriNama string  `json:"prediksi_kategori_nama" db:"prediksi_kategori_nama"`
	EstimasiBeratKg      float64 `json:"estimasi_berat_kg" db:"estimasi_berat_kg"`
	LabelBerat           string  `json:"label_berat"` // Selalu berisi LabelEstimasiWajib (FR-23)
	SkorKepercayaan      float64 `json:"skor_kepercayaan" db:"skor_kepercayaan"`
	PerluPerhatianKhusus bool    `json:"perlu_perhatian_khusus"` // True jika skor < 0.70 (FR-22)
}

// BuatSetoranResponse DTO yang dikembalikan ke warga setelah unggah berhasil (ARCHITECTURE Bab 4.1)
type BuatSetoranResponse struct {
	SetoranID       string               `json:"setoran_id"`
	KodeSetoran     string               `json:"kode_setoran"`
	Status          common.StatusSetoran `json:"status"`
	LabelEstimasi   string               `json:"label_estimasi"`
	EstimasiAI      *HasilBacaanKameraAI `json:"estimasi_ai,omitempty"`
	WaktuPengiriman time.Time            `json:"waktu_pengiriman"`
}

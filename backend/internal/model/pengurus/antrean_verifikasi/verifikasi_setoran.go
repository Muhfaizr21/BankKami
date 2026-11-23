package antrean_verifikasi

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// PrioritasAntrean menentukan urutan tampil di meja verifikasi pengurus (PRD Bab 7.2)
type PrioritasAntrean int

const (
	Prioritas1PerluPerhatian   PrioritasAntrean = 1 // Tampil paling atas (FR-22, Bab 7.2)
	Prioritas2IndikasiDuplikat PrioritasAntrean = 2 // Tampil urutan kedua (FR-35, Bab 7.2)
	Prioritas3SiapTimbang      PrioritasAntrean = 3 // Tampil urutan normal
)

// TipeKeputusanPengurus mendefinisikan 4 tombol aksi keputusan pengurus (FR-31)
type TipeKeputusanPengurus string

const (
	KeputusanKonfirmasi TipeKeputusanPengurus = "KONFIRMASI"
	KeputusanKoreksi    TipeKeputusanPengurus = "KOREKSI"
	KeputusanTolak      TipeKeputusanPengurus = "TOLAK"
	KeputusanDuplikat   TipeKeputusanPengurus = "DUPLIKAT"
)

// AffectsBalance menegakkan FR-33 ("Setoran hanya memengaruhi saldo setelah dikonfirmasi atau dikoreksi")
func (k TipeKeputusanPengurus) AffectsBalance() bool {
	return k == KeputusanKonfirmasi || k == KeputusanKoreksi
}

// RequiresMandatoryReason menegakkan FR-32 ("Koreksi dan penolakan wajib disertai alasan minimal 10 karakter")
func (k TipeKeputusanPengurus) RequiresMandatoryReason() bool {
	return k == KeputusanKoreksi || k == KeputusanTolak || k == KeputusanDuplikat
}

// ItemAntreanVerifikasi mewakili satu kartu setoran pada menu `⚖️ Antrean Verifikasi` (FR-30..FR-35)
type ItemAntreanVerifikasi struct {
	SetoranID            string                `json:"setoran_id" db:"id"`
	KodeSetoran          string                `json:"kode_setoran" db:"kode_setoran"`
	BankSampahID         string                `json:"bank_sampah_id" db:"bank_sampah_id"`
	AnggotaID            string                `json:"anggota_id" db:"anggota_id"`
	KodeAnggota          string                `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota          string                `json:"nama_anggota" db:"nama_anggota"`
	JadwalSesi           string                `json:"jadwal_sesi" db:"jadwal_sesi"`
	EndpointFoto         string                `json:"endpoint_foto"` // Akses terproteksi (ARCHITECTURE Bab 6.4)
	HashSHA256           string                `json:"hash_sha256" db:"hash_foto"`
	PrediksiKategoriID   *string               `json:"prediksi_kategori_id,omitempty" db:"prediksi_kategori_id"`
	PrediksiKategoriNama string                `json:"prediksi_kategori_nama" db:"prediksi_kategori_nama"`
	EstimasiBeratKg      float64               `json:"estimasi_berat_kg" db:"estimasi_berat_kg"`
	SkorKepercayaan      float64               `json:"skor_kepercayaan" db:"skor_kepercayaan"`
	Status               common.StatusSetoran  `json:"status" db:"status"`
	Prioritas            PrioritasAntrean      `json:"prioritas"`
	IsManual             bool                  `json:"is_manual" db:"is_manual"`
	IsDuplikatFlag       bool                  `json:"is_duplikat_flag" db:"is_duplikat_flag"`
	CatatanPeringatan    string                `json:"catatan_peringatan"`
	Version              int                   `json:"version" db:"version"` // Optimistic Concurrency Control (HTTP 409)
	WaktuMasuk           time.Time             `json:"waktu_masuk" db:"created_at"`
}

// BarisMaterialCampur memfasilitasi tabel `setoran_baris` bila sampah campur dipecah oleh pengurus (ARCHITECTURE Bab 5 & ADR-05)
type BarisMaterialCampur struct {
	KategoriID string  `json:"kategori_id" db:"kategori_id"`
	BeratKg    float64 `json:"berat_kg" db:"berat_kg"`
	Catatan    string  `json:"catatan,omitempty" db:"catatan"`
}

// KeputusanVerifikasiRequest DTO saat pengurus menekan Konfirmasi / Koreksi / Tolak / Duplikat (FR-31..FR-35)
type KeputusanVerifikasiRequest struct {
	SetoranID                  string                `json:"setoran_id"`
	BankSampahID               string                `json:"bank_sampah_id"`
	PengurusID                 string                `json:"pengurus_id"`
	Keputusan                  TipeKeputusanPengurus `json:"keputusan"`
	KategoriAktualID           string                `json:"kategori_aktual_id"`
	BeratTimbanganAktualKg     float64               `json:"berat_timbangan_aktual_kg"`
	RincianBarisCampur         []BarisMaterialCampur `json:"rincian_baris_campur,omitempty"`
	Alasan                     string                `json:"alasan,omitempty"`
	IsFlaggedDuplikatOlehSistem bool                 `json:"is_flagged_duplikat_oleh_sistem"`
	SudahDiperiksaFisikDuplikat bool                 `json:"sudah_diperiksa_fisik_duplikat"`
	Version                    int                   `json:"version"` // Wajib cocok dengan version di DB (ARCHITECTURE Bab 4.3)
}

// Validate menegakkan seluruh aturan bisnis FR-31, FR-32, FR-33, FR-35, dan OCC
func (r *KeputusanVerifikasiRequest) Validate() error {
	if strings.TrimSpace(r.SetoranID) == "" || strings.TrimSpace(r.PengurusID) == "" {
		return errors.New("id setoran dan identitas pengurus verifikator wajib diisi")
	}
	if r.Version <= 0 {
		return errors.New("nomor version wajib dikirim untuk mencegah konflik konkurensi")
	}
	// FR-35: Setoran yang ditandai duplikat tidak bisa langsung dikonfirmasi sebelum pengurus memutuskan
	if r.IsFlaggedDuplikatOlehSistem && r.Keputusan == KeputusanKonfirmasi && !r.SudahDiperiksaFisikDuplikat {
		return common.ErrDuplicateUnresolved
	}
	// FR-32: Koreksi dan penolakan wajib disertai alasan minimal 10 karakter
	if r.Keputusan.RequiresMandatoryReason() {
		if err := common.ValidateMinReason(r.Alasan); err != nil {
			return err
		}
	}
	// FR-33: Jika memengaruhi saldo (Konfirmasi / Koreksi), berat timbangan fisik wajib > 0
	if r.Keputusan.AffectsBalance() {
		if r.BeratTimbanganAktualKg <= 0 {
			return errors.New("berat timbangan fisik aktual wajib lebih besar dari 0 kg")
		}
		if strings.TrimSpace(r.KategoriAktualID) == "" && len(r.RincianBarisCampur) == 0 {
			return errors.New("kategori material wajib ditetapkan")
		}
	}
	return nil
}

// HasilVerifikasiResponse DTO hasil transaksi atomik (update setoran + tulis mutasi_saldo + tulis log_audit)
type HasilVerifikasiResponse struct {
	SetoranID       string               `json:"setoran_id"`
	StatusBaru      common.StatusSetoran `json:"status_baru"`
	VersionBaru     int                  `json:"version_baru"`
	MutasiLedgerID  *string              `json:"mutasi_ledger_id,omitempty"`
	DeltaSaldoKg    float64              `json:"delta_saldo_kg"`
	LogAuditID      string               `json:"log_audit_id"`
	DiverifikasiPada time.Time           `json:"diverifikasi_pada"`
}

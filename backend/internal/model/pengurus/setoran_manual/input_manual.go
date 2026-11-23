package setoran_manual

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// InputSetoranManualRequest mewakili form menu `✍️ Input Setoran Manual` bagi warga tanpa HP (FR-34, FR-82)
type InputSetoranManualRequest struct {
	BankSampahID           string  `json:"bank_sampah_id"`
	PengurusPencatatID     string  `json:"pengurus_pencatat_id"`
	AnggotaID              string  `json:"anggota_id"`
	KategoriID             string  `json:"kategori_id"`
	JadwalSesi             string  `json:"jadwal_sesi"`
	BeratTimbanganKg       float64 `json:"berat_timbangan_kg"`
	CatatanPencatatan      string  `json:"catatan_pencatatan,omitempty"`
	IdempotencyKey         string  `json:"idempotency_key"`
	JumlahPengurusAktifPos int     `json:"jumlah_pengurus_aktif_pos"`
}

// Validate memeriksa kelengkapan input setoran manual (FR-34)
func (r *InputSetoranManualRequest) Validate() error {
	if strings.TrimSpace(r.BankSampahID) == "" || strings.TrimSpace(r.PengurusPencatatID) == "" {
		return errors.New("bank sampah dan pengurus pencatat wajib diisi")
	}
	if strings.TrimSpace(r.AnggotaID) == "" || strings.TrimSpace(r.KategoriID) == "" {
		return errors.New("anggota penyetor dan kategori material wajib dipilih (FR-34)")
	}
	if r.BeratTimbanganKg <= 0 {
		return errors.New("berat timbangan fisik wajib lebih dari 0 kg")
	}
	if strings.TrimSpace(r.IdempotencyKey) == "" {
		return errors.New("idempotency_key wajib disertakan")
	}
	return nil
}

// RequiresSingleStaffAuditFlag menegakkan FR-82 ("Setoran manual ditandai 'tanpa verifikasi kedua' jika hanya ada satu pengurus")
func (r *InputSetoranManualRequest) RequiresSingleStaffAuditFlag() bool {
	return r.JumlahPengurusAktifPos <= 1
}

// SetoranManualResponse DTO setelah setoran manual masuk ke antrean verifikasi (FR-34)
type SetoranManualResponse struct {
	SetoranID            string               `json:"setoran_id"`
	KodeSetoran          string               `json:"kode_setoran"`
	Status               common.StatusSetoran `json:"status"` // Tetap masuk antrean verifikasi sesuai FR-34
	IsManual             bool                 `json:"is_manual"`
	TanpaVerifikasiKedua bool                 `json:"tanpa_verifikasi_kedua"` // Flag FR-82
	LabelAudit           string               `json:"label_audit,omitempty"`
	CreatedAt            time.Time            `json:"created_at"`
}

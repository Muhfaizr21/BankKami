package koreksi_saldo

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// AjukanKoreksiSaldoRequest mewakili form di menu `🔄 Pengajuan Koreksi Saldo` oleh Pengurus (FR-41)
// Catatan SOLID (ISP): Pengurus hanya memiliki model Pengajuan, tanpa method Persetujuan (FR-42).
type AjukanKoreksiSaldoRequest struct {
	BankSampahID       string  `json:"bank_sampah_id"`
	PengajuPengurusID  string  `json:"pengaju_pengurus_id"`
	AnggotaID          string  `json:"anggota_id"`
	SetoranTerkaitID   *string `json:"setoran_terkait_id,omitempty"`
	DeltaBeratKg       float64 `json:"delta_berat_kg"` // Bisa positif (+) atau negatif (-)
	AlasanPengajuan    string  `json:"alasan_pengajuan"`
}

// Validate memeriksa syarat pengajuan koreksi saldo oleh pengurus (FR-41)
func (r *AjukanKoreksiSaldoRequest) Validate() error {
	if strings.TrimSpace(r.BankSampahID) == "" || strings.TrimSpace(r.PengajuPengurusID) == "" {
		return errors.New("bank sampah dan identitas pengurus pengaju wajib diisi")
	}
	if strings.TrimSpace(r.AnggotaID) == "" {
		return errors.New("anggota yang saldonya dikoreksi wajib dipilih")
	}
	if r.DeltaBeratKg == 0 {
		return errors.New("nominal/berat koreksi tidak boleh 0 kg")
	}
	return common.ValidateMinReason(r.AlasanPengajuan)
}

// ItemPengajuanKoreksiPos menampilkan daftar status pengajuan koreksi saldo di pos pengurus
type ItemPengajuanKoreksiPos struct {
	KoreksiID        string               `json:"koreksi_id" db:"id"`
	KodeKoreksi      string               `json:"kode_koreksi" db:"kode_koreksi"`
	AnggotaID        string               `json:"anggota_id" db:"anggota_id"`
	KodeAnggota      string               `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota      string               `json:"nama_anggota" db:"nama_anggota"`
	SetoranTerkaitID *string              `json:"setoran_terkait_id,omitempty" db:"setoran_id"`
	DeltaBeratKg     float64              `json:"delta_berat_kg" db:"delta_kg"`
	AlasanPengajuan  string               `json:"alasan_pengajuan" db:"alasan_pengajuan"`
	NamaPengaju      string               `json:"nama_pengaju" db:"nama_pengaju"`
	NamaPenyetuju    *string              `json:"nama_penyetuju,omitempty" db:"nama_penyetuju"`
	Status           common.StatusKoreksi `json:"status" db:"status"`
	AlasanKeputusan  *string              `json:"alasan_keputusan,omitempty" db:"alasan_keputusan"`
	WaktuDiajukan    time.Time            `json:"waktu_diajukan" db:"created_at"`
	WaktuDiputuskan  *time.Time           `json:"waktu_diputuskan,omitempty" db:"diputuskan_pada"`
}

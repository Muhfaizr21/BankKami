package persetujuan_koreksi

import (
	"errors"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
)

// ItemAntreanOtorisasiKoreksi mewakili permohonan pada menu `✅ Persetujuan Koreksi Saldo` Superadmin (FR-42, FR-43)
type ItemAntreanOtorisasiKoreksi struct {
	KoreksiID           string               `json:"koreksi_id" db:"id"`
	KodeKoreksi         string               `json:"kode_koreksi" db:"kode_koreksi"`
	BankSampahID        string               `json:"bank_sampah_id" db:"bank_sampah_id"`
	NamaBankSampah      string               `json:"nama_bank_sampah" db:"nama_bank_sampah"`
	AnggotaID           string               `json:"anggota_id" db:"anggota_id"`
	KodeAnggota         string               `json:"kode_anggota" db:"kode_anggota"`
	NamaAnggota         string               `json:"nama_anggota" db:"nama_anggota"`
	SetoranTerkaitID    *string              `json:"setoran_terkait_id,omitempty" db:"setoran_id"`
	SaldoSaatIniKg      float64              `json:"saldo_saat_ini_kg" db:"saldo_saat_ini_kg"`
	DeltaBeratKg        float64              `json:"delta_berat_kg" db:"delta_kg"`
	EstimasiSaldoAkhirKg float64             `json:"estimasi_saldo_akhir_kg"`
	AlasanPengajuan     string               `json:"alasan_pengajuan" db:"alasan_pengajuan"`
	PengajuID           string               `json:"pengaju_id" db:"pengaju_id"`
	NamaPengaju         string               `json:"nama_pengaju" db:"nama_pengaju"`
	Status              common.StatusKoreksi `json:"status" db:"status"`
	WaktuDiajukan       time.Time            `json:"waktu_diajukan" db:"created_at"`
}

// KeputusanOtorisasiKoreksiRequest DTO saat Superadmin menyetujui atau menolak koreksi saldo (FR-42, FR-43, FR-75)
// Catatan SOLID: Superadmin wajib merujuk pada `KoreksiID` yang diajukan Pengurus (tidak bisa mengedit saldo langsung sesuai FR-75).
type KeputusanOtorisasiKoreksiRequest struct {
	KoreksiID          string               `json:"koreksi_id"`
	PengajuID          string               `json:"pengaju_id"`          // Diambil dari record koreksi_saldo di DB
	PenyetujuAdminID   string               `json:"penyetuju_admin_id"`  // ID Superadmin yang sedang login
	Keputusan          common.StatusKoreksi `json:"keputusan"`           // DISETUJUI atau DITOLAK
	CatatanKeputusan   string               `json:"catatan_keputusan"`
}

// Validate menegakkan prinsip Dual-Control / Maker-Checker (FR-42 & FR-75)
func (r *KeputusanOtorisasiKoreksiRequest) Validate() error {
	if strings.TrimSpace(r.KoreksiID) == "" {
		return common.ErrDirectBalanceEditDenied
	}
	if strings.TrimSpace(r.PengajuID) == "" || strings.TrimSpace(r.PenyetujuAdminID) == "" {
		return errors.New("identitas pengaju dan penyetuju wajib terisi")
	}
	// FR-42: Pengaju tidak boleh menyetujui koreksinya sendiri
	if r.PengajuID == r.PenyetujuAdminID {
		return common.ErrSelfApprovalForbidden
	}
	if r.Keputusan != common.KoreksiDisetujui && r.Keputusan != common.KoreksiDitolak {
		return errors.New("keputusan harus DISETUJUI atau DITOLAK")
	}
	return common.ValidateMinReason(r.CatatanKeputusan)
}

// HasilOtorisasiKoreksiResponse DTO hasil transaksi atomik (update koreksi_saldo + tulis mutasi_saldo + tulis log_audit FR-43)
type HasilOtorisasiKoreksiResponse struct {
	KoreksiID      string               `json:"koreksi_id"`
	StatusAkhir    common.StatusKoreksi `json:"status_akhir"`
	MutasiLedgerID *string              `json:"mutasi_ledger_id,omitempty"` // Terisi jika DISETUJUI (FR-43)
	LogAuditID     string               `json:"log_audit_id"`               // Wajib tercatat di log audit (FR-43)
	DiputuskanPada time.Time            `json:"diputuskan_pada"`
}

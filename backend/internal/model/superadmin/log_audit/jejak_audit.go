package log_audit

import (
	"encoding/json"
	"time"

	"bankami/backend/internal/model/common"
)

// JenisAksiAudit mengkategorikan seluruh aksi yang wajib tercatat di log_audit (FR-72, FR-74, FR-81, FR-82)
type JenisAksiAudit string

const (
	AksiVerifikasiKonfirmasi     JenisAksiAudit = "VERIFIKASI_KONFIRMASI"
	AksiVerifikasiKoreksi        JenisAksiAudit = "VERIFIKASI_KOREKSI"
	AksiVerifikasiTolak          JenisAksiAudit = "VERIFIKASI_TOLAK"
	AksiVerifikasiDuplikat       JenisAksiAudit = "VERIFIKASI_DUPLIKAT"
	AksiSetoranManualTunggal     JenisAksiAudit = "SETORAN_MANUAL_TANPA_VERIFIKASI_KEDUA" // FR-82
	AksiKoreksiSaldoDiajukan     JenisAksiAudit = "KOREKSI_SALDO_DIAJUKAN"
	AksiKoreksiSaldoDisetujui    JenisAksiAudit = "KOREKSI_SALDO_DISETUJUI"               // FR-43
	AksiKoreksiSaldoDitolak      JenisAksiAudit = "KOREKSI_SALDO_DITOLAK"
	AksiUbahKonfigurasiSistem    JenisAksiAudit = "UBAH_KONFIGURASI_SISTEM"               // FR-72
	AksiKelolaBankSampah         JenisAksiAudit = "KELOLA_BANK_SAMPAH"                    // FR-70
	AksiKelolaAkunStaf           JenisAksiAudit = "KELOLA_AKUN_STAF"                      // FR-03
	AksiKelolaMasterKategori     JenisAksiAudit = "KELOLA_MASTER_KATEGORI"                // FR-71
)

// EntriLogAudit mewakili baris tabel `log_audit` pada menu `🛡️ Log Audit Global (Append-Only)` (FR-74, FR-81)
type EntriLogAudit struct {
	AuditID        string          `json:"audit_id" db:"id"`
	PelakuID       string          `json:"pelaku_id" db:"pelaku_id"`
	NamaPelaku     string          `json:"nama_pelaku" db:"nama_pelaku"`
	PelakuRole     common.Role     `json:"pelaku_role" db:"pelaku_role"`
	BankSampahID   *string         `json:"bank_sampah_id,omitempty" db:"bank_sampah_id"`
	Aksi           JenisAksiAudit  `json:"aksi" db:"aksi"`
	EntitasTarget  string          `json:"entitas_target" db:"entitas_target"` // misal: "setoran", "koreksi_saldo", "konfigurasi"
	EntitasID      string          `json:"entitas_id" db:"entitas_id"`
	NilaiSebelum   json.RawMessage `json:"nilai_sebelum,omitempty" db:"nilai_sebelum"` // JSONB before state (FR-81)
	NilaiSesudah   json.RawMessage `json:"nilai_sesudah,omitempty" db:"nilai_sesudah"` // JSONB after state (FR-81)
	Alasan         string          `json:"alasan" db:"alasan"`                         // Alasan aksi (FR-81)
	IPAddress      string          `json:"ip_address,omitempty" db:"ip_address"`
	WaktuKejadian  time.Time       `json:"waktu_kejadian" db:"created_at"`
}

// IsAppendOnly menegakkan FR-74 & ARCHITECTURE Bab 5 ("Log tidak dapat diubah / tidak punya UPDATE atau DELETE")
func (e EntriLogAudit) IsAppendOnly() bool {
	return true
}

// FilterLogAuditGlobal filter pencarian jejak audit oleh Superadmin
type FilterLogAuditGlobal struct {
	PelakuID      *string                 `json:"pelaku_id,omitempty"`
	PelakuRole    *common.Role            `json:"pelaku_role,omitempty"`
	BankSampahID  *string                 `json:"bank_sampah_id,omitempty"`
	Aksi          *JenisAksiAudit         `json:"aksi,omitempty"`
	EntitasTarget *string                 `json:"entitas_target,omitempty"`
	Pagination    common.PaginationFilter `json:"pagination"`
}

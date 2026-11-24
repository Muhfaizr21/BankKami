package common

import (
	"errors"
	"strings"
	"time"
)

// ============================================================================
// SOLID DOMAIN CONTRACTS (ISP, LSP, DIP)
// ============================================================================

// Validatable memisahkan kontrak validasi mandiri pada setiap DTO/Entitas (SRP & ISP)
type Validatable interface {
	Validate() error
}

// Auditable adalah kontrak untuk setiap entitas yang wajib tercatat di log_audit
type Auditable interface {
	AuditEntityName() string
	AuditRecordID() string
}

// ImmutableEntry adalah penanda kontrak untuk entitas append-only seperti Ledger & Audit
type ImmutableEntry interface {
	IsAppendOnly() bool
}

// ============================================================================
// STANDAR DOMAIN ERRORS
// ============================================================================

var (
	ErrInvalidInput            = errors.New("input data tidak valid")
	ErrReasonTooShort          = errors.New("alasan wajib diisi minimal 10 karakter")
	ErrInvalidPhotoFormat      = errors.New("format foto harus JPG, PNG, atau HEIC")
	ErrPhotoSizeExceeded       = errors.New("ukuran foto melebihi batas maksimal 5 MB")
	ErrPublicDatasetRejected   = errors.New("foto ditolak otomatis karena cocok dengan dataset publik TrashNet")
	ErrDuplicateUnresolved     = errors.New("setoran terindikasi duplikat tidak dapat langsung dikonfirmasi tanpa keputusan pemeriksaan fisik")
	ErrDepositImmutable        = errors.New("anggota tidak dapat mengubah setoran yang sudah dikirim")
	ErrResubmitNotAllowed      = errors.New("kirim ulang hanya diizinkan untuk setoran berstatus GAGAL_KLASIFIKASI")
	ErrSelfApprovalForbidden   = errors.New("pengaju tidak boleh menyetujui koreksi saldonya sendiri")
	ErrDirectBalanceEditDenied = errors.New("superadmin dilarang mengubah saldo secara langsung tanpa pengajuan pengurus")
	ErrOptimisticLockConflict  = errors.New("konflik versi data (HTTP 409): setoran telah diperbarui oleh pengurus lain")
	ErrAccountLocked           = errors.New("akun terkunci selama 15 menit setelah 5 kali gagal login")
)

// ============================================================================
// DOMAIN ENUMS & CONSTANTS (OCP)
// ============================================================================

// Role mendefinisikan 4 peran utama dalam sistem Bankami (PRD Bab 4 & 5.1)
type Role string

const (
	RoleAnggota     Role = "anggota"
	RolePengurus    Role = "pengurus"
	RoleKoordinator Role = "koordinator"
	RoleSuperadmin  Role = "superadmin"
)

func (r Role) IsValid() bool {
	switch r {
	case RoleAnggota, RolePengurus, RoleKoordinator, RoleSuperadmin:
		return true
	default:
		return false
	}
}

// StatusSetoran merepresentasikan siklus hidup setoran sampah (PRD Bab 6.2 - 6.4)
type StatusSetoran string

const (
	StatusDiunggah           StatusSetoran = "DIUNGGAH"
	StatusDiklasifikasi      StatusSetoran = "DIKLASIFIKASI"
	StatusMenungguVerifikasi StatusSetoran = "MENUNGGU_VERIFIKASI"
	StatusPerluPerhatian     StatusSetoran = "PERLU_PERHATIAN"
	StatusGagalKlasifikasi   StatusSetoran = "GAGAL_KLASIFIKASI"
	StatusDikonfirmasi       StatusSetoran = "DIKONFIRMASI"
	StatusDikoreksi          StatusSetoran = "DIKOREKSI"
	StatusDitolak            StatusSetoran = "DITOLAK"
	StatusDuplikat           StatusSetoran = "DUPLIKAT"
)

// IsFinal mengembalikan true jika setoran sudah mencapai status akhir (untuk retensi foto 90 hari)
func (s StatusSetoran) IsFinal() bool {
	switch s {
	case StatusDikonfirmasi, StatusDikoreksi, StatusDitolak, StatusDuplikat:
		return true
	default:
		return false
	}
}

// JenisMutasi merepresentasikan tipe transaksi pada tabel mutasi_saldo
type JenisMutasi string

const (
	MutasiSetoranTerkonfirmasi JenisMutasi = "SETORAN_TERKONFIRMASI"
	MutasiSetoranDikoreksi     JenisMutasi = "SETORAN_DIKOREKSI"
	MutasiKoreksiDuaOrang      JenisMutasi = "KOREKSI_DUA_ORANG"
)

// StatusKoreksi merepresentasikan status pengajuan koreksi saldo
type StatusKoreksi string

const (
	KoreksiDiajukan  StatusKoreksi = "DIAJUKAN"
	KoreksiDisetujui StatusKoreksi = "DISETUJUI"
	KoreksiDitolak   StatusKoreksi = "DITOLAK"
)

// StatusAntreanJob merepresentasikan status antrean worker AI pada tabel job_klasifikasi
type StatusAntreanJob string

const (
	JobMenunggu  StatusAntreanJob = "MENUNGGU"
	JobDiproses  StatusAntreanJob = "DIPROSES"
	JobSelesai   StatusAntreanJob = "SELESAI"
	JobGagal     StatusAntreanJob = "GAGAL"
)

// Konstanta aturan bisnis global sesuai PRD & ARCHITECTURE
const (
	MinAlasanKarakter          = 10
	MaxUkuranFotoBytes         = 5 * 1024 * 1024 // 5 MB
	DefaultConfidenceThreshold = 0.70            // Ambang kepercayaan AI
	DefaultRetensiFotoHari     = 90              // Retensi foto 90 hari
	MaxGagalLogin              = 5               // Maksimal gagal login
	DurasiKunciAkunMenit       = 15              // Durasi kunci akun 15 menit
)

// ValidateMinReason memeriksa apakah alasan memenuhi syarat minimal 10 karakter
func ValidateMinReason(reason string) error {
	if len(strings.TrimSpace(reason)) < MinAlasanKarakter {
		return ErrReasonTooShort
	}
	return nil
}

// PaginationFilter parameter standar untuk daftar berhalaman
type PaginationFilter struct {
	Page     int       `json:"page" db:"-"`
	PageSize int       `json:"page_size" db:"-"`
	FromDate *time.Time `json:"from_date,omitempty" db:"-"`
	ToDate   *time.Time `json:"to_date,omitempty" db:"-"`
}

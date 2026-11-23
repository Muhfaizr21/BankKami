package notifikasi

import "time"

// TipeNotifikasi mengelompokkan pemicu notifikasi dalam aplikasi (PRD Bab 5.1 & ARCHITECTURE Bab 2.6)
type TipeNotifikasi string

const (
	NotifSetoranDikonfirmasi TipeNotifikasi = "SETORAN_DIKONFIRMASI"
	NotifSetoranDikoreksi    TipeNotifikasi = "SETORAN_DIKOREKSI"
	NotifSetoranDitolak      TipeNotifikasi = "SETORAN_DITOLAK"
	NotifGagalKlasifikasiAI  TipeNotifikasi = "GAGAL_KLASIFIKASI_AI"
	NotifKoreksiSaldoDiajukan TipeNotifikasi = "KOREKSI_SALDO_DIAJUKAN"
	NotifKoreksiSaldoDiputus TipeNotifikasi = "KOREKSI_SALDO_DIPUTUS"
)

// Notifikasi merepresentasikan tabel `notifikasi` di PostgreSQL
type Notifikasi struct {
	ID          string         `json:"id" db:"id"`
	UserID      string         `json:"user_id" db:"user_id"`
	Judul       string         `json:"judul" db:"judul"`
	Pesan       string         `json:"pesan" db:"pesan"`
	Tipe        TipeNotifikasi `json:"tipe" db:"tipe"`
	ReferensiID *string        `json:"referensi_id,omitempty" db:"referensi_id"`
	IsRead      bool           `json:"is_read" db:"is_read"`
	CreatedAt   time.Time      `json:"created_at" db:"created_at"`
}

// RingkasanNotifikasiUser menampilkan badge lonceng di sidebar/topbar
type RingkasanNotifikasiUser struct {
	UnreadCount int          `json:"unread_count"`
	Items       []Notifikasi `json:"items"`
}

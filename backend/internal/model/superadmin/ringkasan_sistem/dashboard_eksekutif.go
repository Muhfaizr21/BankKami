package ringkasan_sistem

import "time"

// RingkasanEksekutifSistem menyajikan data menu `🌐 Ringkasan Eksekutif Sistem` pada sidebar Superadmin
type RingkasanEksekutifSistem struct {
	TotalBankSampahAktif     int                     `json:"total_bank_sampah_aktif" db:"total_bank_sampah_aktif"`
	TotalPenggunaPerRole     DistribusiPenggunaRole  `json:"total_pengguna_per_role"`
	KoreksiMenungguOtorisasi int                     `json:"koreksi_menunggu_otorisasi" db:"koreksi_menunggu_otorisasi"`
	StatusAntreanJobAI       RingkasanAntreanJob     `json:"status_antrean_job_ai"`
	MetrikPilotUtama         RingkasanMetrikPilot    `json:"metrik_pilot_utama"`
	WaktuServer              time.Time               `json:"waktu_server"`
}

// DistribusiPenggunaRole jumlah akun terdaftar berdasarkan 4 role
type DistribusiPenggunaRole struct {
	JumlahAnggota     int `json:"jumlah_anggota" db:"jumlah_anggota"`
	JumlahPengurus    int `json:"jumlah_pengurus" db:"jumlah_pengurus"`
	JumlahKoordinator int `json:"jumlah_koordinator" db:"jumlah_koordinator"`
	JumlahSuperadmin  int `json:"jumlah_superadmin" db:"jumlah_superadmin"`
}

// RingkasanAntreanJob memantau kesehatan tabel `job_klasifikasi` (ARCHITECTURE Bab 8)
type RingkasanAntreanJob struct {
	JobTertunda  int `json:"job_tertunda" db:"job_tertunda"`
	JobDiproses  int `json:"job_diproses" db:"job_diproses"`
	JobSelesai   int `json:"job_selesai" db:"job_selesai"`
	JobGagal     int `json:"job_gagal" db:"job_gagal"`
}

// RingkasanMetrikPilot merangkum indikator keberhasilan pilot (PRD Bab 3 & Bab 9)
type RingkasanMetrikPilot struct {
	RataRataDetikSetoranKeKonfirmasi float64 `json:"rata_rata_detik_setoran_ke_konfirmasi"`
	RataRataSelisihBeratKg           float64 `json:"rata_rata_selisih_berat_kg"`
	TingkatKoreksiPengurusPersen     float64 `json:"tingkat_koreksi_pengurus_persen"`
	TotalDuplikatTerdeteksi          int     `json:"total_duplikat_terdeteksi"`
	WargaAktifMingguIni              int     `json:"warga_aktif_minggu_ini"`
}

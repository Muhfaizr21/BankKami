package pengurus

import (
	"sync"
	"time"

	"bankami/backend/internal/model/common"
	modelpengurus "bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
)

// PosStore adalah penyimpanan state operasional Pos RW yang thread-safe (Single Source of Truth)
// Menghubungkan seluruh 7 fitur Pengurus secara sinkron sesuai prinsip SOLID (SRP & DIP).
type PosStore struct {
	Mu          sync.RWMutex
	Queue       []modelpengurus.StaffQueueItem
	History     []riwayat_setoran.ItemRiwayatSetoranPos
	Corrections []modelpengurus.BalanceCorrectionRequest
	Members     []daftar_anggota.ItemAnggotaPos
}

var (
	defaultStore     *PosStore
	defaultStoreOnce sync.Once
)

// GetDefaultStore mengembalikan singleton PosStore untuk sinkronisasi lintas controller/fitur
func GetDefaultStore() *PosStore {
	defaultStoreOnce.Do(func() {
		defaultStore = NewPosStore()
	})
	return defaultStore
}

// NewPosStore menginisialisasi PosStore baru dengan data awal Pos RW 04 Melati & sinkronisasi Supabase
func NewPosStore() *PosStore {
	s := &PosStore{}
	s.ResetSeedData()
	s.SyncFromSupabase()
	return s
}

// BaselineSaldoAnggota memastikan perhitungan saldo dasar warga konsisten 100% antara Role Anggota dan Role Pengurus
func BaselineSaldoAnggota(kodeAnggota string) float64 {
	baselines := map[string]float64{
		"ANG-041": 10.1,
		"ANG-019": 22.4,
		"ANG-099": 13.8,
		"ANG-088": 8.5,
		"ANG-052": 11.2,
		"ANG-064": 9.6,
	}
	return baselines[kodeAnggota]
}

// ComputeSyncedBalance menghitung total saldo terkonfirmasi warga yang seragam di seluruh role
func ComputeSyncedBalance(kodeAnggota string, mutasiSum float64) float64 {
	total := BaselineSaldoAnggota(kodeAnggota) + mutasiSum
	if total < 0 {
		return 0
	}
	return total
}

func (s *PosStore) ResetSeedData() {
	s.Mu.Lock()
	defer s.Mu.Unlock()

	now := time.Now()

	// 1. Antrean Verifikasi Meja Timbang (3 Urutan Prioritas Otomatis)
	s.Queue = []modelpengurus.StaffQueueItem{
		{
			ID:                 "SET-2026-014",
			MemberCode:         "ANG-041",
			MemberName:         "Bu Sari (RT 02)",
			SubmittedAt:        "08:42 WIB",
			Category:           "Kertas & Kardus",
			EstimatedWeightKg:  3.1,
			Confidence:         0.62,
			Status:             "PERLU_PERHATIAN",
			PriorityGroup:      "PERLU_PERHATIAN",
			IsDuplicateSuspect: false,
			PHashDistance:      18,
			SHA256Short:        "e3b0c442...114a",
			PhotoName:          "kardus_teras_pagi.jpg",
			Version:            1,
			Notes:              "Skor kepercayaan AI 0.62 (< 0.70) akibat pencahayaan redup di teras rumah. Periksa kondisi fisik kelembapan kardus.",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-016",
			MemberCode:         "ANG-088",
			MemberName:         "Budi Santoso (RT 05)",
			SubmittedAt:        "08:55 WIB",
			Category:           "Kaleng Logam / Aluminium",
			EstimatedWeightKg:  1.0,
			Confidence:         0.92,
			Status:             "INDIKASI_DUPLIKAT",
			PriorityGroup:      "INDIKASI_DUPLIKAT",
			IsDuplicateSuspect: true,
			PHashDistance:      2,
			SHA256Short:        "8f14e45f...901c",
			PhotoName:          "kaleng_susu_bekas.jpg",
			DuplicateRefID:     "SET-2026-004",
			Version:            1,
			Notes:              "Kemiripan perceptual hash 98% (jarak pHash 2) dengan foto setoran SET-2026-004. Tombol Konfirmasi dikunci sampai pemeriksaan fisik selesai.",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-015",
			MemberCode:         "ANG-019",
			MemberName:         "Pak Rahmat (RT 03)",
			SubmittedAt:        "09:05 WIB",
			Category:           "Plastik PET (Bening)",
			EstimatedWeightKg:  2.4,
			Confidence:         0.94,
			Status:             "SIAP_TIMBANG",
			PriorityGroup:      "SIAP_TIMBANG",
			IsDuplicateSuspect: false,
			PHashDistance:      24,
			SHA256Short:        "4a89f10c...88b2",
			PhotoName:          "botol_pet_bening.jpg",
			Version:            1,
			Notes:              "Lolos verifikasi keaslian citra & klasifikasi AI (Skor 0.94 >= 0.70). Siap ditimbang fisik di meja pos.",
			IsManual:           false,
		},
		{
			ID:                 "SET-2026-017",
			MemberCode:         "ANG-052",
			MemberName:         "Ibu Dewi (RT 04)",
			SubmittedAt:        "09:18 WIB",
			Category:           "Kaca / Botol Beling",
			EstimatedWeightKg:  2.0,
			Confidence:         0.89,
			Status:             "SIAP_TIMBANG",
			PriorityGroup:      "SIAP_TIMBANG",
			IsDuplicateSuspect: false,
			PHashDistance:      21,
			SHA256Short:        "7c41b09e...441f",
			PhotoName:          "botol_kecap_kaca.jpg",
			Version:            1,
			Notes:              "Botol kaca utuh bersih (Skor 0.89 >= 0.70). Siap ditimbang di meja pos.",
			IsManual:           false,
		},
	}

	// 2. Riwayat Setoran Pos Selesai Diproses
	s.History = []riwayat_setoran.ItemRiwayatSetoranPos{
		{
			SetoranID:            "SET-2026-012",
			KodeSetoran:          "SET-2026-012",
			KodeAnggota:          "ANG-041",
			NamaAnggota:          "Bu Sari",
			KategoriMaterial:     "Plastik PET (Bening)",
			EstimasiBeratAIKg:    1.7,
			BeratTimbanganKg:     FloatPtr(1.8),
			SelisihBeratKg:       FloatPtr(0.1),
			Status:               common.StatusDikonfirmasi,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      StringPtr("Disetujui sesuai hasil timbangan duduk fisik Pos RW 04 (1.8 kg)."),
			WaktuSetor:           now.Add(-2 * time.Hour),
			WaktuVerifikasi:      TimePtr(now.Add(-90 * time.Minute)),
		},
		{
			SetoranID:            "MAN-2026-010",
			KodeSetoran:          "MAN-2026-010",
			KodeAnggota:          "ANG-099",
			NamaAnggota:          "Mbah Joyo",
			KategoriMaterial:     "Kertas & Kardus",
			EstimasiBeratAIKg:    4.2,
			BeratTimbanganKg:     FloatPtr(4.2),
			SelisihBeratKg:       FloatPtr(0.0),
			Status:               common.StatusDikonfirmasi,
			IsManual:             true,
			TanpaVerifikasiKedua: true,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      StringPtr("Setoran manual warga tanpa HP (Penanda audit: tanpa verifikasi kedua)."),
			WaktuSetor:           now.Add(-3 * time.Hour),
			WaktuVerifikasi:      TimePtr(now.Add(-150 * time.Minute)),
		},
		{
			SetoranID:            "SET-2026-009",
			KodeSetoran:          "SET-2026-009",
			KodeAnggota:          "ANG-041",
			NamaAnggota:          "Bu Sari",
			KategoriMaterial:     "Kertas & Kardus",
			EstimasiBeratAIKg:    3.5,
			BeratTimbanganKg:     FloatPtr(3.2),
			SelisihBeratKg:       FloatPtr(-0.3),
			Status:               common.StatusDikoreksi,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      StringPtr("Dikoreksi dari 3.5 kg ke 3.2 kg. Alasan: Pengurangan tara tali rafia dan kardus lembap 0.3 kg."),
			WaktuSetor:           now.Add(-48 * time.Hour),
			WaktuVerifikasi:      TimePtr(now.Add(-47 * time.Hour)),
		},
		{
			SetoranID:            "SET-2026-006",
			KodeSetoran:          "SET-2026-006",
			KodeAnggota:          "ANG-088",
			NamaAnggota:          "Budi Santoso",
			KategoriMaterial:     "Plastik PET (Bening)",
			EstimasiBeratAIKg:    2.0,
			BeratTimbanganKg:     FloatPtr(0.0),
			SelisihBeratKg:       FloatPtr(-2.0),
			Status:               common.StatusDuplikat,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      StringPtr("Ditolak karena menggunakan foto yang sama berulang kali. Saldo tidak bertambah."),
			WaktuSetor:           now.Add(-96 * time.Hour),
			WaktuVerifikasi:      TimePtr(now.Add(-95 * time.Hour)),
		},
		{
			SetoranID:            "SET-2026-005",
			KodeSetoran:          "SET-2026-005",
			KodeAnggota:          "ANG-041",
			NamaAnggota:          "Bu Sari",
			KategoriMaterial:     "Kertas & Kardus",
			EstimasiBeratAIKg:    1.5,
			BeratTimbanganKg:     FloatPtr(0.0),
			SelisihBeratKg:       FloatPtr(-1.5),
			Status:               common.StatusDitolak,
			IsManual:             false,
			TanpaVerifikasiKedua: false,
			NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
			AlasanKeputusan:      StringPtr("Ditolak pengurus. Alasan: Kertas bungkus makanan basah dan berminyak."),
			WaktuSetor:           now.Add(-120 * time.Hour),
			WaktuVerifikasi:      TimePtr(now.Add(-119 * time.Hour)),
		},
	}

	// 3. Pengajuan Koreksi Saldo
	s.Corrections = []modelpengurus.BalanceCorrectionRequest{
		{
			ID:          "KOR-2026-003",
			MemberCode:  "ANG-019",
			MemberName:  "Pak Rahmat",
			DepositRef:  "SET-2026-011",
			DeltaKg:     +0.4,
			Reason:      "Salah ketik angka desimal jarum timbangan duduk (2.0 kg seharusnya 2.4 kg).",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "24 Nov 2026 • 08:30 WIB",
			Status:      "Diajukan",
		},
		{
			ID:          "KOR-2026-002",
			MemberCode:  "ANG-041",
			MemberName:  "Bu Sari",
			DepositRef:  "SET-2026-007",
			DeltaKg:     -0.3,
			Reason:      "Penyesuaian tara karung goni basah saat hujan.",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "18 Nov 2026 • 13:45 WIB",
			Status:      "Disetujui",
			ApprovedBy:  "Superadmin: Tim Pengelola Kelurahan",
			ApprovedAt:  "18 Nov 2026 • 14:30 WIB",
		},
		{
			ID:          "KOR-2026-001",
			MemberCode:  "ANG-088",
			MemberName:  "Budi Santoso",
			DepositRef:  "SET-2026-002",
			DeltaKg:     +1.2,
			Reason:      "Klaim tambahan botol plastik susulan di luar jam sesi.",
			SubmittedBy: "Pengurus: Pak Dedi",
			SubmittedAt: "05 Nov 2026 • 11:10 WIB",
			Status:      "Ditolak",
			ApprovedBy:  "Superadmin: Tim Pengelola Kelurahan",
			ApprovedAt:  "05 Nov 2026 • 15:00 WIB",
		},
	}

	// 4. Daftar Anggota Pos RW 04
	s.Members = []daftar_anggota.ItemAnggotaPos{
		{
			AnggotaID:            "a1-sari",
			UserID:               "u1-sari",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-041",
			NamaLengkap:          "Bu Sari",
			Username:             "sari.warga@bankami.id",
			SaldoTerkonfirmasiKg: 14.8,
			TotalSetoranSelesai:  12,
			SetoranTerakhirPada:  TimePtr(now.Add(-2 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-60 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a2-rahmat",
			UserID:               "u2-rahmat",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-019",
			NamaLengkap:          "Pak Rahmat",
			Username:             "rahmat@bankami.id",
			SaldoTerkonfirmasiKg: 22.4,
			TotalSetoranSelesai:  15,
			SetoranTerakhirPada:  TimePtr(now.Add(-24 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-90 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a3-joyo",
			UserID:               "u3-joyo",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-099",
			NamaLengkap:          "Mbah Joyo (Lansia)",
			Username:             "joyo.manual@bankami.id",
			SaldoTerkonfirmasiKg: 18.0,
			TotalSetoranSelesai:  9,
			SetoranTerakhirPada:  TimePtr(now.Add(-3 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-120 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a4-budi",
			UserID:               "u4-budi",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-088",
			NamaLengkap:          "Budi Santoso",
			Username:             "budi@bankami.id",
			SaldoTerkonfirmasiKg: 8.5,
			TotalSetoranSelesai:  6,
			SetoranTerakhirPada:  TimePtr(now.Add(-48 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-30 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a5-dewi",
			UserID:               "u5-dewi",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-052",
			NamaLengkap:          "Ibu Dewi",
			Username:             "dewi@bankami.id",
			SaldoTerkonfirmasiKg: 11.2,
			TotalSetoranSelesai:  8,
			SetoranTerakhirPada:  TimePtr(now.Add(-36 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-45 * 24 * time.Hour),
		},
		{
			AnggotaID:            "a6-hendra",
			UserID:               "u6-hendra",
			BankSampahID:         "POS-RW04-MELATI",
			KodeAnggota:          "ANG-064",
			NamaLengkap:          "Pak Hendra (Lansia)",
			Username:             "hendra.manual@bankami.id",
			SaldoTerkonfirmasiKg: 9.6,
			TotalSetoranSelesai:  7,
			SetoranTerakhirPada:  TimePtr(now.Add(-72 * time.Hour)),
			StatusAktif:          true,
			TerdaftarPada:        now.Add(-40 * 24 * time.Hour),
		},
	}
}

func FloatPtr(v float64) *float64    { return &v }
func StringPtr(v string) *string     { return &v }
func TimePtr(v time.Time) *time.Time { return &v }

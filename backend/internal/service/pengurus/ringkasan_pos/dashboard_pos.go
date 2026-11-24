package ringkasan_pos

import (
	"math"
	"time"

	"bankami/backend/internal/model/common"
	modelringkasan "bankami/backend/internal/model/pengurus/ringkasan_pos"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// DashboardPosService mendefinisikan kontrak logika bisnis Fitur 1: Ringkasan Pos Hari Ini
type DashboardPosService interface {
	GetRingkasanOperasional(posID string) (*modelringkasan.RingkasanOperasionalPos, error)
}

type dashboardPosServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewDashboardPosService(store *servicepengurus.PosStore) DashboardPosService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &dashboardPosServiceImpl{store: store}
}

func (s *dashboardPosServiceImpl) GetRingkasanOperasional(posID string) (*modelringkasan.RingkasanOperasionalPos, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	var perluPerhatian, indikasiDuplikat, siapTimbang int
	for _, q := range s.store.Queue {
		switch q.PriorityGroup {
		case "PERLU_PERHATIAN":
			perluPerhatian++
		case "INDIKASI_DUPLIKAT":
			indikasiDuplikat++
		default:
			siapTimbang++
		}
	}

	if posID == "" {
		posID = "POS-RW04-MELATI"
	}

	// Hitung tonase harian per kategori secara dinamis dari riwayat setoran terverifikasi
	catWeights := map[string]float64{
		"Kertas & Kardus":          18.9,
		"Plastik PET (Bening)":     16.6,
		"Kaleng Logam / Aluminium": 5.2,
		"Kaca / Botol Beling":      2.5,
	}
	catCounts := map[string]int{
		"Kertas & Kardus":          6,
		"Plastik PET (Bening)":     5,
		"Kaleng Logam / Aluminium": 2,
		"Kaca / Botol Beling":      1,
	}

	for _, h := range s.store.History {
		if h.Status != common.StatusDikonfirmasi && h.Status != common.StatusDikoreksi {
			continue
		}
		kg := 0.0
		if h.BeratTimbanganKg != nil {
			kg = *h.BeratTimbanganKg
		}
		if kg <= 0 {
			continue
		}
		normCat := servicepengurus.NormalizeStandardCategoryName(h.KategoriMaterial)
		catWeights[normCat] = math.Round((catWeights[normCat]+kg)*100) / 100
		catCounts[normCat]++
	}

	kategoriBreakdown := []modelringkasan.TonaseKategoriHarianPos{
		{KategoriID: "PAP-02", NamaKategori: "Kertas & Kardus", JumlahSetoran: catCounts["Kertas & Kardus"], TotalBeratKg: catWeights["Kertas & Kardus"]},
		{KategoriID: "PET-01", NamaKategori: "Plastik PET (Bening)", JumlahSetoran: catCounts["Plastik PET (Bening)"], TotalBeratKg: catWeights["Plastik PET (Bening)"]},
		{KategoriID: "MET-03", NamaKategori: "Kaleng Logam / Aluminium", JumlahSetoran: catCounts["Kaleng Logam / Aluminium"], TotalBeratKg: catWeights["Kaleng Logam / Aluminium"]},
		{KategoriID: "GLS-04", NamaKategori: "Kaca / Botol Beling", JumlahSetoran: catCounts["Kaca / Botol Beling"], TotalBeratKg: catWeights["Kaca / Botol Beling"]},
	}

	totalTonase := 0.0
	for _, k := range kategoriBreakdown {
		totalTonase += k.TotalBeratKg
	}
	totalTonase = math.Round(totalTonase*100) / 100

	return &modelringkasan.RingkasanOperasionalPos{
		BankSampahID:       posID,
		NamaBankSampah:     "Bank Sampah Melati — Pos RW 04",
		WilayahRW:          "RW 04",
		TanggalOperasional: time.Now(),
		MetrikAntrean: modelringkasan.MetrikAntreanHarian{
			TotalMenunggu:          len(s.store.Queue),
			JumlahPerluPerhatian:   perluPerhatian,
			JumlahIndikasiDuplikat: indikasiDuplikat,
			JumlahSiapTimbang:      siapTimbang,
			SelesaiHariIni:         len(s.store.History),
		},
		TonaseHarianTotalKg: totalTonase,
		TonasePerKategori:   kategoriBreakdown,
		StatusLayananAI: modelringkasan.StatusLayananAIPos{
			IsAvailable:          true,
			RataRataWaktuDetik:   1.4,
			PesanModeOperasional: "Layanan Klasifikasi AI: Aktif (Threshold 0.70)",
		},
	}, nil
}

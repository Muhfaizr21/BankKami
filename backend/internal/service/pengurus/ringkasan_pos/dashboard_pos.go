package ringkasan_pos

import (
	"time"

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

	kategoriBreakdown := []modelringkasan.TonaseKategoriHarianPos{
		{KategoriID: "PAP-02", NamaKategori: "Kertas & Kardus", JumlahSetoran: 7, TotalBeratKg: 22.1},
		{KategoriID: "PET-01", NamaKategori: "Plastik PET (Bening)", JumlahSetoran: 6, TotalBeratKg: 18.4},
		{KategoriID: "MET-03", NamaKategori: "Kaleng Aluminium", JumlahSetoran: 2, TotalBeratKg: 5.2},
		{KategoriID: "GLS-04", NamaKategori: "Botol Kaca / Beling", JumlahSetoran: 1, TotalBeratKg: 2.5},
	}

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
			SelesaiHariIni:         len(s.store.History) + 11,
		},
		TonaseHarianTotalKg: 48.2,
		TonasePerKategori:   kategoriBreakdown,
		StatusLayananAI: modelringkasan.StatusLayananAIPos{
			IsAvailable:          true,
			RataRataWaktuDetik:   1.4,
			PesanModeOperasional: "Layanan Klasifikasi AI: Aktif (Threshold 0.70)",
		},
	}, nil
}

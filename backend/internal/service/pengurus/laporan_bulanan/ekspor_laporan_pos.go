package laporan_bulanan

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"math"
	"strconv"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
	modellaporan "bankami/backend/internal/model/pengurus/laporan_bulanan"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// EksporLaporanPosService mendefinisikan kontrak logika bisnis Fitur 7: Laporan Bulanan Pos (CSV / PDF)
type EksporLaporanPosService interface {
	GetLaporanBulanan(params modellaporan.ParameterLaporanBulananPos) (*modellaporan.LaporanBulananPosData, error)
	ExportCSV(params modellaporan.ParameterLaporanBulananPos) ([]byte, error)
}

type eksporLaporanPosServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewEksporLaporanPosService(store *servicepengurus.PosStore) EksporLaporanPosService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &eksporLaporanPosServiceImpl{store: store}
}

func (s *eksporLaporanPosServiceImpl) GetLaporanBulanan(params modellaporan.ParameterLaporanBulananPos) (*modellaporan.LaporanBulananPosData, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	if params.Bulan <= 0 || params.Bulan > 12 {
		params.Bulan = int(time.Now().Month())
	}
	if params.Tahun <= 0 {
		params.Tahun = time.Now().Year()
	}

	catWeights := map[string]float64{
		"Kertas & Kardus":          0,
		"Plastik PET (Bening)":     0,
		"Kaleng Logam / Aluminium": 0,
		"Kaca / Botol Beling":      0,
	}
	catCounts := map[string]int{
		"Kertas & Kardus":          0,
		"Plastik PET (Bening)":     0,
		"Kaleng Logam / Aluminium": 0,
		"Kaca / Botol Beling":      0,
	}

	var detailMutasi []modellaporan.BarisDetailLaporanBulanan
	for _, h := range s.store.History {
		// Filter berdasarkan periode bulan dan tahun bila tahun cocok (atau masukkan seluruh riwayat aktif jika bulan ini)
		if !h.WaktuSetor.IsZero() && h.WaktuSetor.Year() == params.Tahun && int(h.WaktuSetor.Month()) != params.Bulan {
			continue
		}

		berat := 0.0
		if h.BeratTimbanganKg != nil {
			berat = *h.BeratTimbanganKg
		}
		normCat := servicepengurus.NormalizeStandardCategoryName(h.KategoriMaterial)
		if h.Status == common.StatusDikonfirmasi || h.Status == common.StatusDikoreksi {
			catWeights[normCat] = math.Round((catWeights[normCat]+berat)*100) / 100
			catCounts[normCat]++
		}

		detailMutasi = append(detailMutasi, modellaporan.BarisDetailLaporanBulanan{
			Tanggal:          h.WaktuSetor,
			KodeMutasi:       "MUT-" + h.SetoranID,
			KodeAnggota:      h.KodeAnggota,
			NamaAnggota:      h.NamaAnggota,
			JenisTransaksi:   string(h.Status),
			KategoriMaterial: normCat,
			BeratKg:          berat,
			Verifikator:      h.NamaVerifikator,
		})
	}

	kategoriList := []modellaporan.RekapKategoriBulananPos{
		{NamaKategori: "Kertas & Kardus", JumlahSetoran: catCounts["Kertas & Kardus"], TotalBeratKg: catWeights["Kertas & Kardus"]},
		{NamaKategori: "Plastik PET (Bening)", JumlahSetoran: catCounts["Plastik PET (Bening)"], TotalBeratKg: catWeights["Plastik PET (Bening)"]},
		{NamaKategori: "Kaleng Logam / Aluminium", JumlahSetoran: catCounts["Kaleng Logam / Aluminium"], TotalBeratKg: catWeights["Kaleng Logam / Aluminium"]},
		{NamaKategori: "Kaca / Botol Beling", JumlahSetoran: catCounts["Kaca / Botol Beling"], TotalBeratKg: catWeights["Kaca / Botol Beling"]},
	}

	totalBeratMasuk := 0.0
	for _, k := range kategoriList {
		totalBeratMasuk += k.TotalBeratKg
	}
	totalBeratMasuk = math.Round(totalBeratMasuk*100) / 100

	totalKoreksiKg := 0.0
	for _, c := range s.store.Corrections {
		if strings.EqualFold(c.Status, "Disetujui") {
			totalKoreksiKg += c.DeltaKg
		}
	}
	totalKoreksiKg = math.Round(totalKoreksiKg*100) / 100

	return &modellaporan.LaporanBulananPosData{
		BankSampahID:          "POS-RW04-MELATI",
		NamaBankSampah:        "Bank Sampah Melati — Pos RW 04",
		PeriodeBulan:          params.Bulan,
		PeriodeTahun:          params.Tahun,
		TotalAnggotaMenyetor:  len(s.store.Members),
		TotalTransaksiSetoran: len(detailMutasi),
		TotalBeratMasukKg:     totalBeratMasuk,
		TotalKoreksiSaldoKg:   totalKoreksiKg,
		RincianPerKategori:    kategoriList,
		DaftarMutasiBulanan:   detailMutasi,
		DicetakPada:           time.Now(),
	}, nil
}

func (s *eksporLaporanPosServiceImpl) ExportCSV(params modellaporan.ParameterLaporanBulananPos) ([]byte, error) {
	data, err := s.GetLaporanBulanan(params)
	if err != nil {
		return nil, err
	}

	var buf bytes.Buffer
	w := csv.NewWriter(&buf)

	w.Write([]string{"# BANKAMI LAPORAN BULANAN POS BANK SAMPAH"})
	w.Write([]string{"Unit:", data.NamaBankSampah})
	w.Write([]string{"Periode:", fmt.Sprintf("Bulan %d Tahun %d", data.PeriodeBulan, data.PeriodeTahun)})
	w.Write([]string{"Total Transaksi:", strconv.Itoa(data.TotalTransaksiSetoran)})
	w.Write([]string{"Total Berat (Kg):", fmt.Sprintf("%.2f", data.TotalBeratMasukKg)})
	w.Write([]string{})

	w.Write([]string{
		"Tanggal",
		"Kode_Mutasi",
		"Kode_Anggota",
		"Nama_Anggota",
		"Jenis_Transaksi",
		"Kategori_Material",
		"Berat_Kg",
		"Verifikator",
	})

	for _, row := range data.DaftarMutasiBulanan {
		w.Write([]string{
			row.Tanggal.Format("2006-01-02 15:04"),
			row.KodeMutasi,
			row.KodeAnggota,
			row.NamaAnggota,
			row.JenisTransaksi,
			row.KategoriMaterial,
			fmt.Sprintf("%.2f", row.BeratKg),
			row.Verifikator,
		})
	}

	w.Flush()
	if err := w.Error(); err != nil {
		return nil, fmt.Errorf("gagal merender file CSV: %w", err)
	}
	return buf.Bytes(), nil
}

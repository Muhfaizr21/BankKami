package laporan_bulanan

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"strconv"
	"time"

	modellaporan "bankami/backend/internal/model/pengurus/laporan_bulanan"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// EksporLaporanPosService mendefinisikan kontrak logika bisnis Fitur 7: Laporan Bulanan Pos (CSV / PDF - FR-80)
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

	kategoriList := []modellaporan.RekapKategoriBulananPos{
		{NamaKategori: "Kertas & Kardus", JumlahSetoran: 42, TotalBeratKg: 268.4},
		{NamaKategori: "Plastik PET (Bening)", JumlahSetoran: 51, TotalBeratKg: 234.0},
		{NamaKategori: "Kaleng Aluminium", JumlahSetoran: 19, TotalBeratKg: 72.5},
		{NamaKategori: "Botol Kaca / Beling", JumlahSetoran: 12, TotalBeratKg: 37.5},
	}

	var detailMutasi []modellaporan.BarisDetailLaporanBulanan
	for _, h := range s.store.History {
		berat := 0.0
		if h.BeratTimbanganKg != nil {
			berat = *h.BeratTimbanganKg
		}
		detailMutasi = append(detailMutasi, modellaporan.BarisDetailLaporanBulanan{
			Tanggal:          h.WaktuSetor,
			KodeMutasi:       "MUT-" + h.SetoranID,
			KodeAnggota:      h.KodeAnggota,
			NamaAnggota:      h.NamaAnggota,
			JenisTransaksi:   string(h.Status),
			KategoriMaterial: h.KategoriMaterial,
			BeratKg:          berat,
			Verifikator:      h.NamaVerifikator,
		})
	}

	return &modellaporan.LaporanBulananPosData{
		BankSampahID:          "POS-RW04-MELATI",
		NamaBankSampah:        "Bank Sampah Melati — Pos RW 04",
		PeriodeBulan:          params.Bulan,
		PeriodeTahun:          params.Tahun,
		TotalAnggotaMenyetor:  len(s.store.Members),
		TotalTransaksiSetoran: len(s.store.History) + 11,
		TotalBeratMasukKg:     48.2,
		TotalKoreksiSaldoKg:   0.4,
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

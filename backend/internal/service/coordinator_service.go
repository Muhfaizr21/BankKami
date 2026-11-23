package service

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"time"

	"bankami/backend/internal/model/koordinator"
)

// CoordinatorService mendefinisikan kontrak layanan untuk peran Koordinator RT/RW
type CoordinatorService interface {
	GetStats(rw string) (*koordinator.CoordinatorStats, error)
	GetWasteBanks(rw string) ([]koordinator.WasteBankInfo, error)
	GetAnalytics(rw string) ([]koordinator.MaterialComposition, error)
	ExportMonthlyReportCSV(rw string, period string) ([]byte, error)
}

type coordinatorServiceImpl struct{}

// NewCoordinatorService membuat instance baru CoordinatorService
func NewCoordinatorService() CoordinatorService {
	return &coordinatorServiceImpl{}
}

func (s *coordinatorServiceImpl) GetStats(rw string) (*koordinator.CoordinatorStats, error) {
	if rw == "" {
		rw = "RW 04"
	}

	return &koordinator.CoordinatorStats{
		RegionName:        fmt.Sprintf("Wilayah %s, Kelurahan Pilot", rw),
		ActiveMembers:     142,
		TotalDeposits:     318,
		TotalWeightKg:     1480.5,
		ParticipationRate: 78.4,
		LastUpdated:       time.Now().Format("02 Jan 2006, 15:04 WIB"),
		MonthlyTrends: []koordinator.MonthlyTrend{
			{Month: "Jul 2026", WeightKg: 180.4, ActiveMembers: 84},
			{Month: "Ags 2026", WeightKg: 220.1, ActiveMembers: 98},
			{Month: "Sep 2026", WeightKg: 310.8, ActiveMembers: 115},
			{Month: "Okt 2026", WeightKg: 360.2, ActiveMembers: 130},
			{Month: "Nov 2026", WeightKg: 409.0, ActiveMembers: 142},
		},
	}, nil
}

func (s *coordinatorServiceImpl) GetWasteBanks(rw string) ([]koordinator.WasteBankInfo, error) {
	return []koordinator.WasteBankInfo{
		{
			ID:            "BS-RW04-01",
			Name:          "Pos Bank Sampah RW 04 Melati",
			RW:            "04",
			RT:            "01, 02, 03",
			Status:        "Aktif",
			Schedule:      "Sabtu pagi (08:00 - 11:30 WIB)",
			ActiveMembers: 58,
			TotalWeightKg: 612.4,
		},
		{
			ID:            "BS-RW04-02",
			Name:          "Pos Bank Sampah RT 02 Asri",
			RW:            "04",
			RT:            "02",
			Status:        "Aktif",
			Schedule:      "Minggu pagi (08:30 - 11:00 WIB)",
			ActiveMembers: 36,
			TotalWeightKg: 394.8,
		},
		{
			ID:            "BS-RW04-03",
			Name:          "Pos Bank Sampah RT 04 Bersih",
			RW:            "04",
			RT:            "04",
			Status:        "Aktif",
			Schedule:      "Sabtu sore (15:30 - 17:30 WIB)",
			ActiveMembers: 32,
			TotalWeightKg: 328.5,
		},
		{
			ID:            "BS-RW04-04",
			Name:          "Pos Bank Sampah RT 05 Sejahtera",
			RW:            "04",
			RT:            "05",
			Status:        "Nonaktif",
			Schedule:      "Dalam evaluasi jadwal pengurus",
			ActiveMembers: 16,
			TotalWeightKg: 144.8,
		},
	}, nil
}

func (s *coordinatorServiceImpl) GetAnalytics(rw string) ([]koordinator.MaterialComposition, error) {
	return []koordinator.MaterialComposition{
		{
			Category:         "Plastik PET (Bening)",
			WeightKg:         621.8,
			Percentage:       42.0,
			TransactionCount: 148,
			ColorHex:         "#2d7a4f",
		},
		{
			Category:         "Kertas & Kardus",
			WeightKg:         473.8,
			Percentage:       32.0,
			TransactionCount: 96,
			ColorHex:         "#d97736",
		},
		{
			Category:         "Logam / Kaleng Aluminium",
			WeightKg:         236.9,
			Percentage:       16.0,
			TransactionCount: 47,
			ColorHex:         "#4b6b94",
		},
		{
			Category:         "Kaca & Botol Beling",
			WeightKg:         148.0,
			Percentage:       10.0,
			TransactionCount: 27,
			ColorHex:         "#8c5e9f",
		},
	}, nil
}

func (s *coordinatorServiceImpl) ExportMonthlyReportCSV(rw string, period string) ([]byte, error) {
	if period == "" {
		period = "November 2026"
	}
	if rw == "" {
		rw = "RW 04"
	}

	buf := new(bytes.Buffer)
	writer := csv.NewWriter(buf)

	// Header disclaimer privasi
	_ = writer.Write([]string{"# BANKAMI - LAPORAN REKAPITULASI AGREGAT WILAYAH"})
	_ = writer.Write([]string{"# Kepatuhan Privasi: NFR-05 & FR-63 (Zero PII - Tanpa Data Pribadi)"})
	_ = writer.Write([]string{fmt.Sprintf("# Wilayah: %s | Periode: %s | Dicetak: %s", rw, period, time.Now().Format("02-01-2006 15:04:05"))})
	_ = writer.Write([]string{""})

	// Kolom tabel
	header := []string{
		"Periode",
		"Unit Bank Sampah",
		"Cakupan RT",
		"Jumlah Warga Aktif",
		"Plastik PET (kg)",
		"Kertas & Kardus (kg)",
		"Logam (kg)",
		"Kaca (kg)",
		"Total Sampah (kg)",
	}
	_ = writer.Write(header)

	rows := [][]string{
		{period, "Pos RW 04 Melati", "RT 01, 02, 03", "58", "257.2", "195.9", "99.5", "59.8", "612.4"},
		{period, "Pos RT 02 Asri", "RT 02", "36", "165.8", "126.3", "63.2", "39.5", "394.8"},
		{period, "Pos RT 04 Bersih", "RT 04", "32", "138.0", "105.1", "52.6", "32.8", "328.5"},
		{period, "Pos RT 05 Sejahtera", "RT 05", "16", "60.8", "46.3", "23.2", "14.5", "144.8"},
	}

	for _, r := range rows {
		_ = writer.Write(r)
	}

	// Baris total
	_ = writer.Write([]string{
		"TOTAL AKUMULASI",
		fmt.Sprintf("Semua Pos %s", rw),
		"RT 01 - RT 05",
		"142",
		"621.8",
		"473.6",
		"238.5",
		"146.6",
		"1480.5",
	})

	writer.Flush()
	return buf.Bytes(), nil
}

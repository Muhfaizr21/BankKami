package koordinator

// CoordinatorStats merepresentasikan ringkasan eksekutif wilayah RT/RW (FR-60, Zero PII)
type CoordinatorStats struct {
	RegionName      string         `json:"region_name"`
	ActiveMembers   int            `json:"active_members"`
	TotalDeposits   int            `json:"total_deposits"`
	TotalWeightKg   float64        `json:"total_weight_kg"`
	ParticipationRate float64      `json:"participation_rate"`
	MonthlyTrends   []MonthlyTrend `json:"monthly_trends"`
	LastUpdated     string         `json:"last_updated"`
}

// MonthlyTrend merepresentasikan tren bulanan sampah terkelola
type MonthlyTrend struct {
	Month         string  `json:"month"`
	WeightKg      float64 `json:"weight_kg"`
	ActiveMembers int     `json:"active_members"`
}

// WasteBankInfo merepresentasikan unit bank sampah di bawah binaan RT/RW (FR-61)
type WasteBankInfo struct {
	ID            string  `json:"id"`
	Name          string  `json:"name"`
	RW            string  `json:"rw"`
	RT            string  `json:"rt"`
	Status        string  `json:"status"` // "Aktif" / "Nonaktif"
	Schedule      string  `json:"schedule"`
	ActiveMembers int     `json:"active_members"`
	TotalWeightKg float64 `json:"total_weight_kg"`
}

// MaterialComposition merepresentasikan komposisi jenis material pilahan (FR-60, FITUR 4.2)
type MaterialComposition struct {
	Category         string  `json:"category"`
	WeightKg         float64 `json:"weight_kg"`
	Percentage       float64 `json:"percentage"`
	TransactionCount int     `json:"transaction_count"`
	ColorHex         string  `json:"color_hex"`
}

// AggregateReportRow merepresentasikan baris rekapitulasi laporan bulanan agregat (FR-62)
type AggregateReportRow struct {
	Period        string  `json:"period"`
	WasteBankName string  `json:"waste_bank_name"`
	RT            string  `json:"rt"`
	ActiveMembers int     `json:"active_members"`
	PlasticPETKg  float64 `json:"plastic_pet_kg"`
	CardboardKg   float64 `json:"cardboard_kg"`
	MetalKg       float64 `json:"metal_kg"`
	GlassKg       float64 `json:"glass_kg"`
	TotalWeightKg float64 `json:"total_weight_kg"`
}

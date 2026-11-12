package model

// Deposit represents a bank deposit transaction
type Deposit struct {
	ID           string `json:"id"`
	UserID       string `json:"user_id"`
	BankSampahID string `json:"bank_sampah_id"`
	PhotoHash    string `json:"photo_hash"`
	Category     string `json:"category"`
	EstimatedWeight float64 `json:"estimated_weight"`
	Confidence   float64 `json:"confidence"`
	Status       string `json:"status"`
	CreatedAt    string `json:"created_at"`
}
package repository

import (
	"testing"

	"bankami/backend/internal/config"
)

func TestSupabaseConnection(t *testing.T) {
	cfg := config.LoadConfig()
	db, err := InitDB(cfg.DatabaseURL)
	if err != nil {
		t.Fatalf("Gagal terhubung ke Supabase: %v", err)
	}
	defer db.Close()

	var version string
	if err := db.QueryRow("SELECT version();").Scan(&version); err != nil {
		t.Fatalf("Gagal query ke Supabase: %v", err)
	}
	t.Logf("Sukses terhubung ke Supabase PostgreSQL! Versi: %s", version)
}

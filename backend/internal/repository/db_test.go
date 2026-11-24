package repository

import (
	"os"
	"path/filepath"
	"testing"

	"bankami/backend/internal/config"
)

func TestSupabaseConnectionAndSchemaMigration(t *testing.T) {
	cfg := config.LoadConfig()
	db, err := InitDB(cfg.DatabaseURL)
	if err != nil {
		t.Fatalf("Gagal terhubung ke Supabase: %v", err)
	}
	defer db.Close()

	// Cari file migrasi 001_init_bankami_schema.sql
	candidates := []string{
		"migrations/001_init_bankami_schema.sql",
		"../../migrations/001_init_bankami_schema.sql",
	}
	var migrationFile string
	for _, c := range candidates {
		if _, err := os.Stat(c); err == nil {
			migrationFile = filepath.Clean(c)
			break
		}
	}
	if migrationFile == "" {
		t.Fatalf("File migrasi 001_init_bankami_schema.sql tidak ditemukan")
	}

	if err := RunMigrationFile(db, migrationFile); err != nil {
		t.Fatalf("Gagal migrasi skema ke Supabase: %v", err)
	}

	// Jalankan juga migrasi 003 dan 004 (2.552+ hash asli dari 4 dataset publik)
	seedGroups := [][]string{
		{"migrations/003_seed_trashnet_dataset.sql", "../../migrations/003_seed_trashnet_dataset.sql"},
		{"migrations/004_seed_real_4datasets_hashes.sql", "../../migrations/004_seed_real_4datasets_hashes.sql"},
	}
	for _, group := range seedGroups {
		for _, sc := range group {
			if _, err := os.Stat(sc); err == nil {
				if err := RunMigrationFile(db, filepath.Clean(sc)); err != nil {
					t.Fatalf("Gagal seed dataset ke Supabase (%s): %v", sc, err)
				}
				break
			}
		}
	}

	var hashCount int
	if err := db.QueryRow(`SELECT COUNT(*) FROM blacklist_hash_publik`).Scan(&hashCount); err == nil {
		t.Logf("Blacklist Hash Dataset TrashNet di Supabase: %d baris terdaftar.", hashCount)
	}

	// Verifikasi jumlah tabel utama Bankami di public schema
	var tableCount int
	err = db.QueryRow(`
		SELECT COUNT(*)
		FROM information_schema.tables
		WHERE table_schema = 'public'
		  AND table_name IN (
			'kategori', 'bank_sampah', 'pengguna', 'anggota',
			'setoran', 'setoran_baris', 'koreksi_saldo', 'mutasi_saldo',
			'log_audit', 'job_klasifikasi', 'konfigurasi', 'notifikasi',
			'blacklist_hash_publik'
		  );
	`).Scan(&tableCount)
	if err != nil {
		t.Fatalf("Gagal memeriksa daftar tabel di Supabase: %v", err)
	}

	if tableCount != 13 {
		t.Fatalf("Diharapkan 13 tabel utama Bankami terbuat, ditemukan: %d", tableCount)
	}
	t.Logf("Sukses! Seluruh %d tabel utama Bankami telah aktif di Supabase PostgreSQL.", tableCount)
}

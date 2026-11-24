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

func TestCheckSetoranTable(t *testing.T) {
	cfg := config.LoadConfig()
	db, err := InitDB(cfg.DatabaseURL)
	if err != nil {
		t.Fatalf("Gagal terhubung ke Supabase: %v", err)
	}
	defer db.Close()

	var totalCount int
	err = db.QueryRow("SELECT COUNT(*) FROM setoran").Scan(&totalCount)
	if err != nil {
		t.Fatalf("Error query count setoran: %v", err)
	}
	t.Logf("TOTAL_SETORAN_COUNT: %d", totalCount)

	testID := "SET-2026-TEST-999"
	res, insertErr := db.Exec(`
		INSERT INTO setoran (
			kode_setoran, anggota_id, bank_sampah_id, kategori_id, jadwal_sesi,
			foto_path, hash_foto, phash_foto, idempotency_key, prediksi_kategori_id,
			estimasi_berat_kg, skor_kepercayaan, status, is_manual, tanpa_verifikasi_kedua,
			is_duplikat_flag, alasan_keputusan, version
		) VALUES (
			$1,
			COALESCE((SELECT id FROM anggota WHERE kode_anggota = $2 LIMIT 1), '33333333-3333-4333-8333-333333333301'),
			$3,
			COALESCE((SELECT id FROM kategori WHERE nama = $4 LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
			'Sabtu Pagi (08:00 - 11:30 WIB)',
			'test.jpg', 'hash123', 'phash123', 'IDEMP-TEST-DEBUG-999',
			(SELECT id FROM kategori LIMIT 1),
			2.4, 0.94, 'MENUNGGU_VERIFIKASI', FALSE, FALSE,
			FALSE, 'Test insert', 1
		)
		ON CONFLICT (kode_setoran) DO NOTHING
	`, testID, "ANG-041", "a1b2c3d4-e5f6-4890-abcd-ef1234567801", "Plastik PET (Bening)")
	if insertErr != nil {
		t.Logf("INSERT_ERROR_DETAIL: %v", insertErr)
	} else {
		aff, _ := res.RowsAffected()
		t.Logf("INSERT_SUCCESS! RowsAffected: %d", aff)
		_, _ = db.Exec("DELETE FROM setoran WHERE kode_setoran = $1", testID)
	}

	rows, err := db.Query(`
		SELECT id, kode_setoran, status, estimasi_berat_kg, COALESCE(foto_path, ''), COALESCE(idempotency_key, ''), created_at
		FROM setoran
		ORDER BY created_at DESC
		LIMIT 10
	`)
	if err != nil {
		t.Fatalf("Error query rows setoran: %v", err)
	}
	defer rows.Close()

	t.Logf("--- DAFTAR 10 SETORAN TERBARU DI SUPABASE ---")
	count := 0
	for rows.Next() {
		count++
		var id, kode, status, fotoPath, idemp string
		var berat float64
		var createdAt interface{}
		if err := rows.Scan(&id, &kode, &status, &berat, &fotoPath, &idemp, &createdAt); err != nil {
			t.Logf("Scan error: %v", err)
			continue
		}
		t.Logf("[%d] Kode: %s | Status: %s | Berat: %.2f kg | Foto: %s | Idemp: %s | Created: %v",
			count, kode, status, berat, fotoPath, idemp, createdAt)
	}
}

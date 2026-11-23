package repository

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"strings"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
)

var DB *sql.DB

// InitDB menginisialisasi koneksi basis data PostgreSQL (Supabase)
func InitDB(databaseURL string) (*sql.DB, error) {
	if strings.Contains(databaseURL, "[YOUR-DATABASE-PASSWORD]") {
		log.Println("[WARN] DATABASE_URL masih memuat '[YOUR-DATABASE-PASSWORD]'. Silakan lengkapi password Supabase di file .env")
		return nil, fmt.Errorf("password database belum diisi")
	}

	db, err := sql.Open("pgx", databaseURL)
	if err != nil {
		return nil, fmt.Errorf("gagal membuka koneksi database: %w", err)
	}

	db.SetMaxOpenConns(20)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(15 * time.Minute)

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := db.PingContext(ctx); err != nil {
		return nil, fmt.Errorf("gagal ping database Supabase: %w", err)
	}

	log.Println("[SUCCESS] Terhubung ke Supabase PostgreSQL!")
	DB = db
	return db, nil
}

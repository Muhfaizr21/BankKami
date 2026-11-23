package main

import (
	"fmt"
	"log"
	"net/http"

	"bankami/backend/internal/config"
	"bankami/backend/internal/repository"
	"bankami/backend/internal/view"
)

func main() {
	cfg := config.LoadConfig()

	// Inisialisasi koneksi database Supabase
	if _, err := repository.InitDB(cfg.DatabaseURL); err != nil {
		log.Printf("[INFO] Database belum terkoneksi: %v", err)
	}

	mux := http.NewServeMux()

	// Health check route
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		dbStatus := "DISCONNECTED"
		if repository.DB != nil && repository.DB.Ping() == nil {
			dbStatus = "CONNECTED"
		}

		view.SendSuccess(w, "Bankami Backend API is healthy", map[string]string{
			"status":   "UP",
			"env":      "pilot",
			"database": dbStatus,
		})
	})

	serverAddr := fmt.Sprintf(":%s", cfg.Port)
	log.Printf("Server Bankami berjalan di http://localhost%s", serverAddr)

	if err := http.ListenAndServe(serverAddr, mux); err != nil {
		log.Fatalf("Gagal menjalankan server: %v", err)
	}
}

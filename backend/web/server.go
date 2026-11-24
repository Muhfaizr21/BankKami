package web

import (
	"bufio"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	ctrlpengurus "bankami/backend/internal/controller/pengurus"
	"bankami/backend/internal/repository"
	"bankami/backend/internal/service"
	"bankami/backend/web/handler"
)

// loadEnv membaca berkas .env secara otomatis jika ada
func loadEnv() {
	envPaths := []string{".env", filepath.Join("..", ".env"), "backend/.env"}
	for _, p := range envPaths {
		file, err := os.Open(p)
		if err != nil {
			continue
		}
		defer file.Close()

		scanner := bufio.NewScanner(file)
		for scanner.Scan() {
			line := strings.TrimSpace(scanner.Text())
			if line == "" || strings.HasPrefix(line, "#") {
				continue
			}
			parts := strings.SplitN(line, "=", 2)
			if len(parts) == 2 {
				k := strings.TrimSpace(parts[0])
				v := strings.TrimSpace(parts[1])
				// Set jika belum diset dari sistem
				if os.Getenv(k) == "" {
					os.Setenv(k, v)
				}
			}
		}
		break
	}
}

// Start menginisialisasi dan menjalankan HTTP REST API server
func Start() {
	loadEnv()

	dbURL := os.Getenv("DATABASE_URL")
	if dbURL != "" && repository.DB == nil {
		if _, err := repository.InitDB(dbURL); err != nil {
			log.Printf("[INFO] Database Supabase belum terkoneksi: %v", err)
		} else {
			log.Println("[SUCCESS] Terhubung ke Supabase PostgreSQL via web.Start()")
		}
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()

	// Endpoint health check sesuai spesifikasi arsitektur
	mux.HandleFunc("/healthz", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{
			"status":   "ok",
			"service":  "bankami-backend",
			"version":  "1.0.0-pilot",
			"database": "supabase-pooler-configured",
		})
	})

	// Endpoint status dasar API v1
	mux.HandleFunc("/api/v1", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"message": "Selamat datang di API Bankami V1",
			"endpoints": []string{
				"/healthz",
				"/api/v1/deposits",
				"/api/v1/coordinator/stats",
				"/api/v1/coordinator/waste-banks",
				"/api/v1/coordinator/analytics",
				"/api/v1/coordinator/reports/export",
			},
		})
	})

	// Inisialisasi service dan handler seluruh 4 Role + Auth (FR-01 s/d FR-75)
	authSvc := service.NewAuthService()
	authHdl := handler.NewAuthHandler(authSvc)

	coordinatorSvc := service.NewCoordinatorService()
	coordinatorHdl := handler.NewCoordinatorHandler(coordinatorSvc)

	memberSvc := service.NewMemberService()
	memberHdl := handler.NewMemberHandler(memberSvc)

	pengurusCtrl := ctrlpengurus.NewPengurusController(nil)

	adminSvc := service.NewAdminService()
	adminHdl := handler.NewAdminHandler(adminSvc)

	// Rute Autentikasi (FR-01 s/d FR-04)
	mux.HandleFunc("/api/v1/auth/login", authHdl.Login())
	mux.HandleFunc("/api/v1/auth/register", authHdl.Register())
	mux.HandleFunc("/api/v1/auth/accounts", authHdl.GetDemoAccounts())

	// Rute Koordinator RT/RW (FR-60 s/d FR-63)
	mux.HandleFunc("/api/v1/coordinator/stats", coordinatorHdl.GetStats())
	mux.HandleFunc("/api/v1/coordinator/waste-banks", coordinatorHdl.GetWasteBanks())
	mux.HandleFunc("/api/v1/coordinator/analytics", coordinatorHdl.GetAnalytics())
	mux.HandleFunc("/api/v1/coordinator/reports/export", coordinatorHdl.ExportReport())

	// Rute Warga / Anggota (FR-10 s/d FR-15)
	mux.HandleFunc("/api/v1/member/dashboard", memberHdl.GetDashboard())
	mux.HandleFunc("/api/v1/member/deposits", memberHdl.CreateDeposit())

	// Rute Pengurus Pos RW Hierarkis: controller/pengurus/<fitur>/<isi_fitur>.go (FR-30 s/d FR-35, FR-41, FR-80, FR-82)
	pengurusCtrl.RegisterRoutes(mux)

	// Rute Superadmin / Pengelola & AI Dataset Engine (FR-70 s/d FR-75, FR-50, FR-51)
	mux.HandleFunc("/api/v1/admin/dashboard", adminHdl.GetDashboard())
	mux.HandleFunc("/api/v1/admin/audit-logs", adminHdl.GetAuditLogs())
	mux.HandleFunc("/api/v1/admin/ai-monitoring", adminHdl.GetAIMonitoring())
	mux.HandleFunc("/api/v1/admin/settings", adminHdl.GetSystemConfig())
	mux.HandleFunc("/api/v1/admin/settings/update", adminHdl.UpdateSystemConfig())
	mux.HandleFunc("/api/v1/admin/corrections", adminHdl.GetCorrections())
	mux.HandleFunc("/api/v1/admin/corrections/approve", adminHdl.ApproveCorrection())
	mux.HandleFunc("/api/v1/admin/corrections/reject", adminHdl.RejectCorrection())
	mux.HandleFunc("/api/v1/admin/waste-banks", adminHdl.HandleWasteBanks())
	mux.HandleFunc("/api/v1/admin/waste-banks/toggle", adminHdl.ToggleWasteBank())
	mux.HandleFunc("/api/v1/admin/users", adminHdl.HandleUsers())
	mux.HandleFunc("/api/v1/admin/users/unlock", adminHdl.UnlockUser())
	mux.HandleFunc("/api/v1/admin/categories", adminHdl.HandleCategories())
	mux.HandleFunc("/api/v1/admin/categories/toggle", adminHdl.ToggleCategory())
	mux.HandleFunc("/api/v1/ai/dataset", adminHdl.GetAIMonitoring())
	mux.HandleFunc("/api/v1/ai/classify", adminHdl.ClassifyImage())

	addr := fmt.Sprintf(":%s", port)
	log.Printf("[Bankami] Server aktif di http://localhost:%s\n", port)
	log.Printf("[Bankami] Database URL: %s\n", maskDatabaseURL(os.Getenv("DATABASE_URL")))
	log.Printf("[Bankami] Endpoint health check: http://localhost:%s/healthz\n", port)

	if err := http.ListenAndServe(addr, mux); err != nil && err != http.ErrServerClosed {
		log.Fatalf("[Bankami] Gagal menjalankan server: %v", err)
	}
}

// maskDatabaseURL menyamarkan password pada string koneksi database di log console
func maskDatabaseURL(url string) string {
	if url == "" {
		return "(belum diatur)"
	}
	// Masking sederhana agar password tidak terekspos di terminal log
	parts := strings.Split(url, "@")
	if len(parts) > 1 {
		return "postgresql://***:***@" + parts[1]
	}
	return "postgresql://***"
}

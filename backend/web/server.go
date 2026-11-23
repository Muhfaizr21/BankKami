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

	staffSvc := service.NewStaffService()
	staffHdl := handler.NewStaffHandler(staffSvc)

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

	// Rute Pengurus Pos RW (FR-30 s/d FR-35, FR-41, FR-80, FR-82)
	mux.HandleFunc("/api/v1/staff/dashboard", staffHdl.GetDashboard())
	mux.HandleFunc("/api/v1/staff/queue", staffHdl.GetQueue())
	mux.HandleFunc("/api/v1/staff/decision", staffHdl.ProcessDecision())
	mux.HandleFunc("/api/v1/staff/deposits/manual", staffHdl.CreateManualDeposit())
	mux.HandleFunc("/api/v1/staff/history", staffHdl.GetHistory())
	mux.HandleFunc("/api/v1/staff/corrections", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodPost {
			staffHdl.CreateCorrection()(w, r)
		} else {
			staffHdl.GetCorrections()(w, r)
		}
	})
	mux.HandleFunc("/api/v1/staff/members", staffHdl.GetMembers())
	mux.HandleFunc("/api/v1/staff/reports", staffHdl.GetMonthlyReport())
	mux.HandleFunc("/api/v1/staff/reports/export", staffHdl.ExportReportCSV())

	// Rute Superadmin / Pengelola (FR-70 s/d FR-75)
	mux.HandleFunc("/api/v1/admin/dashboard", adminHdl.GetDashboard())
	mux.HandleFunc("/api/v1/admin/audit-logs", adminHdl.GetAuditLogs())
	mux.HandleFunc("/api/v1/admin/ai-monitoring", adminHdl.GetAIMonitoring())
	mux.HandleFunc("/api/v1/admin/settings", adminHdl.GetSystemConfig())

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

package main

import (
	"fmt"
	"log"
	"net/http"

	"bankami/backend/internal/config"
	"bankami/backend/internal/repository"
	"bankami/backend/internal/service"
	"bankami/backend/internal/view"
	"bankami/backend/web/handler"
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

	// Inisialisasi Auth & 4 Role Handlers (Anggota, Pengurus, Koordinator, Superadmin)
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

	// Rute Autentikasi & Akun Demo (FR-01 s/d FR-04)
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

	serverAddr := fmt.Sprintf(":%s", cfg.Port)
	log.Printf("Server Bankami berjalan di http://localhost%s", serverAddr)
	log.Printf("Health check: http://localhost%s/healthz", serverAddr)

	if err := http.ListenAndServe(serverAddr, mux); err != nil {
		log.Fatalf("Gagal menjalankan server: %v", err)
	}
}


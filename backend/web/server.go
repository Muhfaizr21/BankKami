package web

import (
	"fmt"
	"log"
	"net/http"
	"strings"

	"bankami/backend/internal/config"
	ctrlpengurus "bankami/backend/internal/controller/pengurus"
	"bankami/backend/internal/middleware"
	"bankami/backend/internal/repository"
	"bankami/backend/internal/service"
	servicepengurus "bankami/backend/internal/service/pengurus"
	"bankami/backend/internal/view"
	"bankami/backend/web/handler"
)

// Start menginisialisasi koneksi database, menjalankan migrasi idempotent, dan menjalankan HTTP REST API server
func Start() {
	cfg := config.LoadConfig()

	if cfg.DatabaseURL != "" && repository.DB == nil {
		if db, err := repository.InitDB(cfg.DatabaseURL); err != nil {
			log.Printf("[INFO] Database Supabase belum terkoneksi: %v", err)
		} else {
			_ = repository.RunMigrationFile(db, "migrations/001_init_bankami_schema.sql")
			_ = repository.RunMigrationFile(db, "migrations/002_seed_demo_accounts.sql")
			_ = repository.RunMigrationFile(db, "migrations/003_seed_trashnet_dataset.sql")
			_ = repository.RunMigrationFile(db, "migrations/004_seed_real_4datasets_hashes.sql")
			servicepengurus.GetDefaultStore().SyncFromSupabase()
		}
	}

	mux := http.NewServeMux()

	// Endpoint health check
	mux.HandleFunc("/healthz", func(w http.ResponseWriter, r *http.Request) {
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

	// Endpoint status dasar API v1
	mux.HandleFunc("/api/v1", func(w http.ResponseWriter, r *http.Request) {
		view.SendSuccess(w, "Selamat datang di API Bankami V1", map[string]interface{}{
			"endpoints": []string{
				"/healthz",
				"/api/v1/auth/login",
				"/api/v1/auth/register",
				"/api/v1/auth/change-password",
				"/api/v1/member/dashboard",
				"/api/v1/member/deposits",
				"/api/v1/member/deposits/retry",
				"/api/v1/staff/dashboard",
				"/api/v1/staff/queue",
				"/api/v1/staff/decision",
				"/api/v1/coordinator/stats",
				"/api/v1/coordinator/waste-banks",
				"/api/v1/coordinator/analytics",
				"/api/v1/admin/dashboard",
			},
		})
	})

	// Inisialisasi service dan handler seluruh 4 Role + Auth
	authSvc := service.NewAuthService()
	authHdl := handler.NewAuthHandler(authSvc)

	coordinatorSvc := service.NewCoordinatorService()
	coordinatorHdl := handler.NewCoordinatorHandler(coordinatorSvc)

	memberSvc := service.NewMemberService()
	memberHdl := handler.NewMemberHandler(memberSvc)

	pengurusCtrl := ctrlpengurus.NewPengurusController(servicepengurus.GetDefaultStore())

	adminSvc := service.NewAdminService()
	adminHdl := handler.NewAdminHandler(adminSvc)

	// Panaskan worker inferensi CNN Python (127.0.0.1:5001) di background agar siap tanpa jeda
	go func() {
		if service.EnsurePythonAIServerRunning() {
			log.Println("[SUCCESS] Worker Computer Vision CNN (127.0.0.1:5001) aktif & siap melayani deteksi")
		}
	}()

	// Rute Autentikasi
	mux.HandleFunc("/api/v1/auth/login", authHdl.Login())
	mux.HandleFunc("/api/v1/auth/register", authHdl.Register())
	mux.HandleFunc("/api/v1/auth/change-password", authHdl.ChangePassword())
	mux.HandleFunc("/api/v1/auth/accounts", authHdl.GetDemoAccounts())

	// Rute Koordinator RT/RW
	mux.HandleFunc("/api/v1/coordinator/stats", coordinatorHdl.GetStats())
	mux.HandleFunc("/api/v1/coordinator/waste-banks", coordinatorHdl.GetWasteBanks())
	mux.HandleFunc("/api/v1/coordinator/analytics", coordinatorHdl.GetAnalytics())
	mux.HandleFunc("/api/v1/coordinator/reports/export", coordinatorHdl.ExportReport())

	// Rute Warga / Anggota
	mux.HandleFunc("/api/v1/member/dashboard", memberHdl.GetDashboard())
	mux.HandleFunc("/api/v1/member/deposits", memberHdl.CreateDeposit())
	mux.HandleFunc("/api/v1/member/deposits/retry", memberHdl.RetryClassification())

	// Rute Pengurus Pos RW Hierarkis: controller/pengurus/<fitur>/<isi_fitur>.go
	pengurusCtrl.RegisterRoutes(mux)

	// Rute Superadmin / Pengelola & AI Dataset Engine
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

	addr := fmt.Sprintf(":%s", cfg.Port)
	log.Printf("[Bankami] Server aktif di http://localhost:%s\n", cfg.Port)
	log.Printf("[Bankami] Database URL: %s\n", maskDatabaseURL(cfg.DatabaseURL))
	log.Printf("[Bankami] Endpoint health check: http://localhost:%s/healthz\n", cfg.Port)

	if err := http.ListenAndServe(addr, middleware.Logger(mux)); err != nil && err != http.ErrServerClosed {
		log.Fatalf("[Bankami] Gagal menjalankan server: %v", err)
	}
}

func maskDatabaseURL(url string) string {
	if url == "" {
		return "(belum diatur)"
	}
	parts := strings.Split(url, "@")
	if len(parts) > 1 {
		return "postgresql://***:***@" + parts[1]
	}
	return "postgresql://***"
}

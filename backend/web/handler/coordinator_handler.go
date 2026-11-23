package handler

import (
	"encoding/json"
	"fmt"
	"net/http"

	"bankami/backend/internal/service"
)

// CoordinatorHandler menangani rute HTTP untuk peran Koordinator RT/RW (FR-60 s/d FR-63)
type CoordinatorHandler struct {
	coordinatorService service.CoordinatorService
}

// NewCoordinatorHandler membuat instance baru CoordinatorHandler
func NewCoordinatorHandler(s service.CoordinatorService) *CoordinatorHandler {
	return &CoordinatorHandler{coordinatorService: s}
}

// setCORSAndSecurityHeaders menambahkan header CORS dan penanda Zero PII
func setCORSAndSecurityHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, Idempotency-Key")
	w.Header().Set("X-Privacy-Mode", "Zero-PII-Aggregate-Only")
	w.Header().Set("X-Role-Scope", "Coordinator-RW")
}

// GetStats mengembalikan ringkasan statistik wilayah agregat (FR-60)
func (h *CoordinatorHandler) GetStats() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		rw := r.URL.Query().Get("rw")
		stats, err := h.coordinatorService.GetStats(rw)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat statistik wilayah"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(stats)
	}
}

// GetWasteBanks mengembalikan daftar bank sampah di wilayah RT/RW (FR-61)
func (h *CoordinatorHandler) GetWasteBanks() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		rw := r.URL.Query().Get("rw")
		list, err := h.coordinatorService.GetWasteBanks(rw)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat daftar bank sampah"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total": len(list),
			"data":  list,
		})
	}
}

// GetAnalytics mengembalikan data komposisi material dan tren wilayah (FR-60, FITUR 4.2)
func (h *CoordinatorHandler) GetAnalytics() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		rw := r.URL.Query().Get("rw")
		analytics, err := h.coordinatorService.GetAnalytics(rw)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat data komposisi material"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"composition": analytics,
		})
	}
}

// ExportReport mengunduh rekap bulanan agregat dalam format CSV (FR-62)
func (h *CoordinatorHandler) ExportReport() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		rw := r.URL.Query().Get("rw")
		period := r.URL.Query().Get("period")
		if period == "" {
			period = "November-2026"
		}

		csvData, err := h.coordinatorService.ExportMonthlyReportCSV(rw, period)
		if err != nil {
			http.Error(w, `{"error":"Gagal menghasilkan rekapitulasi CSV"}`, http.StatusInternalServerError)
			return
		}

		fileName := fmt.Sprintf("Rekap_Agregat_%s_%s.csv", rw, period)
		w.Header().Set("Content-Type", "text/csv; charset=utf-8")
		w.Header().Set("Content-Disposition", fmt.Sprintf(`attachment; filename="%s"`, fileName))
		w.WriteHeader(http.StatusOK)
		w.Write(csvData)
	}
}

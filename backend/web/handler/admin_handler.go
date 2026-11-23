package handler

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/service"
)

// AdminHandler menangani rute HTTP untuk peran Superadmin / Pengelola (FR-70 s/d FR-75)
type AdminHandler struct {
	adminService service.AdminService
}

func NewAdminHandler(s service.AdminService) *AdminHandler {
	return &AdminHandler{adminService: s}
}

func (h *AdminHandler) GetDashboard() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		summary, err := h.adminService.GetDashboard()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat ringkasan admin"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(summary)
	}
}

func (h *AdminHandler) GetAuditLogs() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		logs, err := h.adminService.GetAuditLogs()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat jejak log audit"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"logs": logs,
		})
	}
}

func (h *AdminHandler) GetAIMonitoring() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		metrics, err := h.adminService.GetAIMonitoring()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat metrik AI"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(metrics)
	}
}

func (h *AdminHandler) GetSystemConfig() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		config, err := h.adminService.GetSystemConfig()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat konfigurasi sistem"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(config)
	}
}

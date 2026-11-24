package handler

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/model/superadmin"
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

func (h *AdminHandler) ClassifyImage() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		var req superadmin.AIClassifyRequest
		_ = json.NewDecoder(r.Body).Decode(&req)

		res, err := h.adminService.ClassifyImage(req)
		if err != nil {
			http.Error(w, `{"error":"Gagal menjalankan klasifikasi citra AI"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(res)
	}
}

func (h *AdminHandler) ApproveCorrection() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		var req struct {
			CorrectionID string `json:"correction_id"`
			ApproverID   string `json:"approver_id"`
			SubmitterID  string `json:"submitter_id"`
		}
		_ = json.NewDecoder(r.Body).Decode(&req)

		if err := h.adminService.ApproveCorrection(req.CorrectionID, req.ApproverID, req.SubmitterID); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnprocessableEntity)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{"status": "DISETUJUI"})
	}
}

func (h *AdminHandler) RejectCorrection() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		var req struct {
			CorrectionID string `json:"correction_id"`
			ApproverID   string `json:"approver_id"`
			Reason       string `json:"reason"`
		}
		_ = json.NewDecoder(r.Body).Decode(&req)

		if err := h.adminService.RejectCorrection(req.CorrectionID, req.ApproverID, req.Reason); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnprocessableEntity)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{"status": "DITOLAK"})
	}
}

func (h *AdminHandler) GetCorrections() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		corrections, err := h.adminService.GetCorrections()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat daftar tiket koreksi saldo"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"corrections": corrections,
		})
	}
}

func (h *AdminHandler) HandleWasteBanks() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method == http.MethodPost {
			var req superadmin.CreateWasteBankRequest
			_ = json.NewDecoder(r.Body).Decode(&req)
			item, err := h.adminService.CreateWasteBank(req)
			if err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusCreated)
			json.NewEncoder(w).Encode(item)
			return
		}

		items, err := h.adminService.GetWasteBanks()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat unit bank sampah"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"waste_banks": items,
		})
	}
}

func (h *AdminHandler) HandleUsers() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method == http.MethodPost {
			var req superadmin.CreateUserRequest
			_ = json.NewDecoder(r.Body).Decode(&req)
			item, err := h.adminService.CreateUser(req)
			if err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusCreated)
			json.NewEncoder(w).Encode(item)
			return
		}

		users, err := h.adminService.GetUsers()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat daftar pengguna"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"users": users,
		})
	}
}

func (h *AdminHandler) HandleCategories() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method == http.MethodPost {
			var req superadmin.CreateCategoryRequest
			_ = json.NewDecoder(r.Body).Decode(&req)
			item, err := h.adminService.CreateCategory(req)
			if err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusCreated)
			json.NewEncoder(w).Encode(item)
			return
		}

		categories, err := h.adminService.GetCategories()
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat katalog material"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"categories": categories,
		})
	}
}

func (h *AdminHandler) UpdateSystemConfig() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Method tidak diizinkan, gunakan POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var req superadmin.UpdateSystemConfigRequest
		_ = json.NewDecoder(r.Body).Decode(&req)
		if err := h.adminService.UpdateSystemConfig(req); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{
			"message": "Konfigurasi sistem berhasil diperbarui dan dicatat ke log audit",
		})
	}
}

func (h *AdminHandler) ToggleWasteBank() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Method tidak diizinkan, gunakan POST"}`, http.StatusMethodNotAllowed)
			return
		}
		var req superadmin.ToggleWasteBankRequest
		_ = json.NewDecoder(r.Body).Decode(&req)
		if err := h.adminService.ToggleWasteBankStatus(req.ID, req.Active, req.Actor); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{"success": true, "id": req.ID, "active": req.Active})
	}
}

func (h *AdminHandler) UnlockUser() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Method tidak diizinkan, gunakan POST"}`, http.StatusMethodNotAllowed)
			return
		}
		var req superadmin.UnlockUserRequest
		_ = json.NewDecoder(r.Body).Decode(&req)
		if err := h.adminService.UnlockUser(req.Username, req.Actor); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{"success": true, "username": req.Username, "status": "Aktif"})
	}
}

func (h *AdminHandler) ToggleCategory() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Method tidak diizinkan, gunakan POST"}`, http.StatusMethodNotAllowed)
			return
		}
		var req superadmin.ToggleCategoryRequest
		_ = json.NewDecoder(r.Body).Decode(&req)
		if err := h.adminService.ToggleCategoryStatus(req.ID, req.Active, req.Actor); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{"success": true, "id": req.ID, "active": req.Active})
	}
}

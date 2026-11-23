package handler

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/service"
)

// StaffHandler menangani rute HTTP operasional pos bank sampah (FR-30 s/d FR-35, FR-41)
type StaffHandler struct {
	staffService service.StaffService
}

func NewStaffHandler(s service.StaffService) *StaffHandler {
	return &StaffHandler{staffService: s}
}

func (h *StaffHandler) GetQueue() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		queue, err := h.staffService.GetQueue(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat antrean pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total": len(queue),
			"queue": queue,
		})
	}
}

func (h *StaffHandler) ProcessDecision() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		var payload struct {
			DepositID string                   `json:"deposit_id"`
			Decision  pengurus.DecisionPayload `json:"decision"`
		}
		if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
			http.Error(w, `{"error":"Payload tidak valid"}`, http.StatusBadRequest)
			return
		}

		updated, err := h.staffService.ProcessDecision(payload.DepositID, payload.Decision)
		if err != nil {
			http.Error(w, `{"error":"`+err.Error()+`"}`, http.StatusBadRequest)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(updated)
	}
}

func (h *StaffHandler) GetCorrections() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		corrections, err := h.staffService.GetCorrections("")
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat riwayat pengajuan koreksi"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"corrections": corrections,
		})
	}
}

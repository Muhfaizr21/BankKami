package handler

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/service"
)

// MemberHandler menangani rute HTTP untuk peran Warga (Anggota) (FR-10 s/d FR-15)
type MemberHandler struct {
	memberService service.MemberService
}

func NewMemberHandler(s service.MemberService) *MemberHandler {
	return &MemberHandler{memberService: s}
}

func (h *MemberHandler) GetDashboard() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		profile, deposits, ledger, err := h.memberService.GetDashboard("USR-SARI")
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat data warga"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"profile":  profile,
			"deposits": deposits,
			"ledger":   ledger,
		})
	}
}

func (h *MemberHandler) CreateDeposit() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		idempotencyKey := r.Header.Get("Idempotency-Key")
		var req struct {
			Category        string  `json:"category"`
			EstimatedWeight float64 `json:"estimated_weight_kg"`
		}
		_ = json.NewDecoder(r.Body).Decode(&req)

		item, err := h.memberService.CreateDeposit("ANG-041", req.Category, req.EstimatedWeight, idempotencyKey)
		if err != nil {
			http.Error(w, `{"error":"Gagal membuat setoran"}`, http.StatusBadRequest)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(item)
	}
}

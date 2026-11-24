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
		var req service.MemberCreateDepositInput
		_ = json.NewDecoder(r.Body).Decode(&req)
		if req.IdempotencyKey == "" {
			req.IdempotencyKey = idempotencyKey
		}

		item, aiRes, err := h.memberService.CreateDepositWithDatasetValidation(req)
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnprocessableEntity)
			json.NewEncoder(w).Encode(map[string]interface{}{
				"error":         err.Error(),
				"ai_evaluation": aiRes,
			})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"deposit":       item,
			"ai_evaluation": aiRes,
		})
	}
}

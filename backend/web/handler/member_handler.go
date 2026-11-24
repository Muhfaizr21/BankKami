package handler

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/middleware"
	"bankami/backend/internal/service"
)

// MemberHandler menangani rute HTTP untuk peran Warga (Anggota)
type MemberHandler struct {
	memberService service.MemberService
}

func NewMemberHandler(s service.MemberService) *MemberHandler {
	return &MemberHandler{memberService: s}
}

func (h *MemberHandler) GetDashboard() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		middleware.SetCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		userID := r.URL.Query().Get("user_id")
		if userID == "" {
			userID = r.URL.Query().Get("username")
		}
		if userID == "" {
			userID = r.URL.Query().Get("kode_anggota")
		}
		if userID == "" {
			userID = r.Header.Get("X-User-ID")
		}
		if userID == "" {
			userID = "USR-SARI"
		}

		profile, deposits, ledger, err := h.memberService.GetDashboard(userID)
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
		middleware.SetCORSHeaders(w)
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

func (h *MemberHandler) RetryClassification() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		middleware.SetCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Method tidak diizinkan, gunakan POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var payload struct {
			DepositID string `json:"deposit_id"`
		}
		_ = json.NewDecoder(r.Body).Decode(&payload)

		item, err := h.memberService.RetryDepositClassification(payload.DepositID)
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"success": true,
			"deposit": item,
		})
	}
}

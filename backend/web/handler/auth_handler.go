package handler

import (
	"encoding/json"
	"net/http"
	"strings"

	"bankami/backend/internal/middleware"
	"bankami/backend/internal/model/common/akun"
	"bankami/backend/internal/service"
)

// AuthHandler menangani request HTTP untuk autentikasi, manajemen sesi, dan akun demo
type AuthHandler struct {
	authService service.AuthService
}

func NewAuthHandler(s service.AuthService) *AuthHandler {
	return &AuthHandler{authService: s}
}

// Login menangani POST /api/v1/auth/login
func (h *AuthHandler) Login() http.HandlerFunc {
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

		var req akun.LoginRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{
				"error": "Format JSON tidak valid",
			})
			return
		}

		if err := req.Validate(); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{
				"error": err.Error(),
			})
			return
		}

		resp, err := h.authService.Login(r.Context(), req.Username, req.Password)
		if err != nil {
			status := http.StatusUnauthorized
			if strings.Contains(err.Error(), "terkunci") || strings.Contains(err.Error(), "dikunci") {
				status = http.StatusLocked
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(status)
			json.NewEncoder(w).Encode(map[string]string{
				"error": err.Error(),
			})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"message": "Login berhasil",
			"data":    resp,
		})
	}
}

// Register menangani POST /api/v1/auth/register
func (h *AuthHandler) Register() http.HandlerFunc {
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

		var req akun.RegisterRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{
				"error": "Format JSON tidak valid",
			})
			return
		}

		if err := req.Validate(); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{
				"error": err.Error(),
			})
			return
		}

		resp, err := h.authService.Register(r.Context(), req)
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{
				"error": err.Error(),
			})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"message": "Pendaftaran akun berhasil",
			"data":    resp,
		})
	}
}

// ChangePassword menangani POST /api/v1/auth/change-password
func (h *AuthHandler) ChangePassword() http.HandlerFunc {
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
			Username           string `json:"username"`
			PasswordLama       string `json:"password_lama"`
			PasswordBaru       string `json:"password_baru"`
			KonfirmasiPassword string `json:"konfirmasi_password"`
		}
		if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": "Format JSON tidak valid"})
			return
		}

		if payload.KonfirmasiPassword == "" {
			payload.KonfirmasiPassword = payload.PasswordBaru
		}

		err := h.authService.ChangePassword(r.Context(), payload.Username, akun.GantiPasswordRequest{
			PasswordLama:       payload.PasswordLama,
			PasswordBaru:       payload.PasswordBaru,
			KonfirmasiPassword: payload.KonfirmasiPassword,
		})
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]string{"message": "Password berhasil diperbarui secara aman"})
	}
}

// GetDemoAccounts menangani GET /api/v1/auth/accounts
func (h *AuthHandler) GetDemoAccounts() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		middleware.SetCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		accounts := h.authService.GetDemoAccounts()
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total": len(accounts),
			"data":  accounts,
		})
	}
}

package middleware

import (
	"log"
	"net"
	"net/http"
	"strings"
)

// SetCORSHeaders menambahkan header CORS standar tanpa mencemari scope role lain
func SetCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, Idempotency-Key, X-User-ID, X-User-Role, X-Requested-With")
}

// SetCoordinatorPrivacyHeaders menambahkan header CORS dan penanda privasi agregat khusus Role Koordinator
func SetCoordinatorPrivacyHeaders(w http.ResponseWriter) {
	SetCORSHeaders(w)
	w.Header().Set("X-Privacy-Mode", "Zero-PII-Aggregate-Only")
	w.Header().Set("X-Role-Scope", "Coordinator-RW")
}

// ExtractClientIP membaca alamat IP klien dari header proxy atau RemoteAddr
func ExtractClientIP(r *http.Request) string {
	if r == nil {
		return "127.0.0.1"
	}
	if xff := strings.TrimSpace(r.Header.Get("X-Forwarded-For")); xff != "" {
		parts := strings.Split(xff, ",")
		if ip := strings.TrimSpace(parts[0]); ip != "" {
			return ip
		}
	}
	if xrip := strings.TrimSpace(r.Header.Get("X-Real-IP")); xrip != "" {
		return xrip
	}
	if host, _, err := net.SplitHostPort(strings.TrimSpace(r.RemoteAddr)); err == nil && host != "" {
		return host
	}
	if r.RemoteAddr != "" {
		return r.RemoteAddr
	}
	return "127.0.0.1"
}

// Logger mencatat request HTTP dan menangani preflight OPTIONS secara terpusat
func Logger(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		SetCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		log.Printf("[%s] %s", r.Method, r.URL.Path)
		next.ServeHTTP(w, r)
	})
}

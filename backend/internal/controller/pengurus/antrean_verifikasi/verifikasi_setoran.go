package antrean_verifikasi

import (
	"encoding/json"
	"net/http"
	"strings"

	modelpengurus "bankami/backend/internal/model/pengurus"
	serviceantrean "bankami/backend/internal/service/pengurus/antrean_verifikasi"
)

// VerifikasiSetoranController menangani HTTP request Fitur 2: Antrean Verifikasi & Keputusan Meja Timbang (FR-30..FR-35)
type VerifikasiSetoranController struct {
	service serviceantrean.VerifikasiSetoranService
}

func NewVerifikasiSetoranController(svc serviceantrean.VerifikasiSetoranService) *VerifikasiSetoranController {
	if svc == nil {
		svc = serviceantrean.NewVerifikasiSetoranService(nil)
	}
	return &VerifikasiSetoranController{service: svc}
}

func (c *VerifikasiSetoranController) HandleGetAntrean() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		queue, err := c.service.GetDaftarAntrean(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat antrean verifikasi pos"}`, http.StatusInternalServerError)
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

func (c *VerifikasiSetoranController) HandleProsesKeputusan() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}
		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Metode harus POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var payload struct {
			DepositID string                        `json:"deposit_id"`
			Decision  modelpengurus.DecisionPayload `json:"decision"`
		}
		if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
			http.Error(w, `{"error":"Payload keputusan meja timbang tidak valid"}`, http.StatusBadRequest)
			return
		}

		updated, err := c.service.ProsesKeputusanMejaTimbang(payload.DepositID, payload.Decision)
		if err != nil {
			errMsg := err.Error()
			if strings.Contains(errMsg, "konflik versi data") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusConflict)
				json.NewEncoder(w).Encode(map[string]string{
					"error": errMsg,
					"code":  "CONFLICT_VERSION",
				})
				return
			}

			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": errMsg})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"success": true,
			"message": "Keputusan meja timbang berhasil diproses dan disimpan ke ledger",
			"data":    updated,
		})
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

package setoran_manual

import (
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	modelmanual "bankami/backend/internal/model/pengurus/setoran_manual"
	servicemanual "bankami/backend/internal/service/pengurus/setoran_manual"
)

// InputManualController menangani HTTP request Fitur 3: Input Setoran Manual (FR-34, FR-82)
type InputManualController struct {
	service servicemanual.InputManualService
}

func NewInputManualController(svc servicemanual.InputManualService) *InputManualController {
	if svc == nil {
		svc = servicemanual.NewInputManualService(nil)
	}
	return &InputManualController{service: svc}
}

func (c *InputManualController) HandleInputManual() http.HandlerFunc {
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

		var req modelmanual.InputSetoranManualRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, `{"error":"Payload setoran manual tidak valid"}`, http.StatusBadRequest)
			return
		}

		if req.BankSampahID == "" {
			req.BankSampahID = "POS-RW04-MELATI"
		}
		if req.PengurusPencatatID == "" {
			req.PengurusPencatatID = "Pak Dedi"
		}
		if req.IdempotencyKey == "" {
			req.IdempotencyKey = fmt.Sprintf("MANUAL-%d", time.Now().UnixNano())
		}
		if req.JumlahPengurusAktifPos <= 0 {
			req.JumlahPengurusAktifPos = 1
		}

		resp, err := c.service.CatatSetoranManual(req)
		if err != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": err.Error()})
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"success": true,
			"message": "Setoran manual berhasil ditambahkan ke antrean verifikasi",
			"data":    resp,
		})
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

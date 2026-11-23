package koreksi_saldo

import (
	"encoding/json"
	"net/http"

	modelpengurus "bankami/backend/internal/model/pengurus"
	servicekoreksi "bankami/backend/internal/service/pengurus/koreksi_saldo"
)

// PengajuanKoreksiController menangani HTTP request Fitur 5: Pengajuan Koreksi Saldo (FR-41, FR-42)
type PengajuanKoreksiController struct {
	service servicekoreksi.PengajuanKoreksiService
}

func NewPengajuanKoreksiController(svc servicekoreksi.PengajuanKoreksiService) *PengajuanKoreksiController {
	if svc == nil {
		svc = servicekoreksi.NewPengajuanKoreksiService(nil)
	}
	return &PengajuanKoreksiController{service: svc}
}

func (c *PengajuanKoreksiController) HandleGetKoreksi() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		corrections, err := c.service.GetDaftarPengajuan(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat riwayat pengajuan koreksi saldo"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total":       len(corrections),
			"corrections": corrections,
		})
	}
}

func (c *PengajuanKoreksiController) HandleAjukanKoreksi() http.HandlerFunc {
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

		var req modelpengurus.BalanceCorrectionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, `{"error":"Payload pengajuan koreksi tidak valid"}`, http.StatusBadRequest)
			return
		}

		created, err := c.service.AjukanKoreksiBaru(req)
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
			"message": "Pengajuan koreksi saldo berhasil dibuat dan menunggu persetujuan Superadmin (FR-42)",
			"data":    created,
		})
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

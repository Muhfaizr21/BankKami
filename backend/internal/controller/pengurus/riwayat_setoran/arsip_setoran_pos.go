package riwayat_setoran

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/model/common"
	modelriwayat "bankami/backend/internal/model/pengurus/riwayat_setoran"
	serviceriwayat "bankami/backend/internal/service/pengurus/riwayat_setoran"
)

// ArsipSetoranPosController menangani HTTP request Fitur 4: Riwayat Setoran Pos (/api/v1/staff/history)
type ArsipSetoranPosController struct {
	service serviceriwayat.ArsipSetoranPosService
}

func NewArsipSetoranPosController(svc serviceriwayat.ArsipSetoranPosService) *ArsipSetoranPosController {
	if svc == nil {
		svc = serviceriwayat.NewArsipSetoranPosService(nil)
	}
	return &ArsipSetoranPosController{service: svc}
}

func (c *ArsipSetoranPosController) HandleGetRiwayat() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		statusParam := r.URL.Query().Get("status")

		var statusPtr *common.StatusSetoran
		if statusParam != "" && statusParam != "ALL" {
			st := common.StatusSetoran(statusParam)
			statusPtr = &st
		}

		filter := modelriwayat.FilterRiwayatSetoranPos{
			BankSampahID: posID,
			Status:       statusPtr,
		}

		history, err := c.service.GetDaftarRiwayat(filter)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat riwayat setoran pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total":   len(history),
			"history": history,
		})
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

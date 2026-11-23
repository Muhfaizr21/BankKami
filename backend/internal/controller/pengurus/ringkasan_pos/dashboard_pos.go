package ringkasan_pos

import (
	"encoding/json"
	"net/http"

	serviceringkasan "bankami/backend/internal/service/pengurus/ringkasan_pos"
)

// DashboardPosController menangani HTTP request Fitur 1: Ringkasan Pos Hari Ini (/api/v1/staff/dashboard)
type DashboardPosController struct {
	service serviceringkasan.DashboardPosService
}

func NewDashboardPosController(svc serviceringkasan.DashboardPosService) *DashboardPosController {
	if svc == nil {
		svc = serviceringkasan.NewDashboardPosService(nil)
	}
	return &DashboardPosController{service: svc}
}

func (c *DashboardPosController) HandleGetDashboard() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		dashboard, err := c.service.GetRingkasanOperasional(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat ringkasan operasional pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(dashboard)
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

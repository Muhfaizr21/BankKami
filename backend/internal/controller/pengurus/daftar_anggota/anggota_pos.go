package daftar_anggota

import (
	"encoding/json"
	"net/http"

	"bankami/backend/internal/middleware"
	modelanggota "bankami/backend/internal/model/pengurus/daftar_anggota"
	serviceanggota "bankami/backend/internal/service/pengurus/daftar_anggota"
)

// AnggotaPosController menangani HTTP request Fitur 6: Daftar Anggota Pos RW (/api/v1/staff/members)
type AnggotaPosController struct {
	service serviceanggota.AnggotaPosService
}

func NewAnggotaPosController(svc serviceanggota.AnggotaPosService) *AnggotaPosController {
	if svc == nil {
		svc = serviceanggota.NewAnggotaPosService(nil)
	}
	return &AnggotaPosController{service: svc}
}

func (c *AnggotaPosController) HandleGetAnggota() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		middleware.SetCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		keyword := r.URL.Query().Get("q")

		filter := modelanggota.PencarianAnggotaPosFilter{
			BankSampahID: posID,
			KataKunci:    keyword,
			HanyaAktif:   true,
		}

		members, err := c.service.GetDaftarAnggota(filter)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat daftar anggota pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"total":   len(members),
			"members": members,
		})
	}
}

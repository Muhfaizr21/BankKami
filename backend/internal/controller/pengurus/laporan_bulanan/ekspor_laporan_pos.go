package laporan_bulanan

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"time"

	modellaporan "bankami/backend/internal/model/pengurus/laporan_bulanan"
	servicelaporan "bankami/backend/internal/service/pengurus/laporan_bulanan"
)

// EksporLaporanPosController menangani HTTP request Fitur 7: Laporan Bulanan Pos (CSV / PDF - FR-80)
type EksporLaporanPosController struct {
	service servicelaporan.EksporLaporanPosService
}

func NewEksporLaporanPosController(svc servicelaporan.EksporLaporanPosService) *EksporLaporanPosController {
	if svc == nil {
		svc = servicelaporan.NewEksporLaporanPosService(nil)
	}
	return &EksporLaporanPosController{service: svc}
}

func (c *EksporLaporanPosController) HandleGetLaporan() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		params := parseReportParams(r)
		report, err := c.service.GetLaporanBulanan(params)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat laporan bulanan pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(report)
	}
}

func (c *EksporLaporanPosController) HandleExportCSV() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		params := parseReportParams(r)
		csvBytes, err := c.service.ExportCSV(params)
		if err != nil {
			http.Error(w, `{"error":"Gagal mengekspor CSV laporan bulanan"}`, http.StatusInternalServerError)
			return
		}

		filename := fmt.Sprintf("Laporan_Bulanan_Pos_RW04_%d_%d.csv", params.Bulan, params.Tahun)
		w.Header().Set("Content-Type", "text/csv; charset=utf-8")
		w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=%s", filename))
		w.WriteHeader(http.StatusOK)
		w.Write(csvBytes)
	}
}

func parseReportParams(r *http.Request) modellaporan.ParameterLaporanBulananPos {
	posID := r.URL.Query().Get("pos_id")
	if posID == "" {
		posID = "POS-RW04-MELATI"
	}
	bulan, _ := strconv.Atoi(r.URL.Query().Get("bulan"))
	tahun, _ := strconv.Atoi(r.URL.Query().Get("tahun"))
	if bulan <= 0 {
		bulan = int(time.Now().Month())
	}
	if tahun <= 0 {
		tahun = time.Now().Year()
	}
	return modellaporan.ParameterLaporanBulananPos{
		BankSampahID: posID,
		Bulan:        bulan,
		Tahun:        tahun,
		Format:       modellaporan.FormatCSV,
	}
}

func setCORSHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
}

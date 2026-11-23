package handler

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/laporan_bulanan"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	"bankami/backend/internal/model/pengurus/setoran_manual"
	"bankami/backend/internal/service"
)

// StaffHandler menangani rute HTTP operasional pos bank sampah (FR-30 s/d FR-35, FR-41, FR-80, FR-82)
type StaffHandler struct {
	staffService service.StaffService
}

func NewStaffHandler(s service.StaffService) *StaffHandler {
	return &StaffHandler{staffService: s}
}

// GetDashboard melayani endpoint GET /api/v1/staff/dashboard (Ringkasan Pos Hari Ini)
func (h *StaffHandler) GetDashboard() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		dashboard, err := h.staffService.GetDashboard(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat ringkasan pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(dashboard)
	}
}

// GetQueue melayani endpoint GET /api/v1/staff/queue (Antrean Verifikasi FR-30..35)
func (h *StaffHandler) GetQueue() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		queue, err := h.staffService.GetQueue(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat antrean pos"}`, http.StatusInternalServerError)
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

// ProcessDecision melayani endpoint POST /api/v1/staff/decision (Keputusan Meja Timbang FR-31..35, OCC)
func (h *StaffHandler) ProcessDecision() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Metode harus POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var payload struct {
			DepositID string                   `json:"deposit_id"`
			Decision  pengurus.DecisionPayload `json:"decision"`
		}
		if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
			http.Error(w, `{"error":"Payload tidak valid"}`, http.StatusBadRequest)
			return
		}

		updated, err := h.staffService.ProcessDecision(payload.DepositID, payload.Decision)
		if err != nil {
			errMsg := err.Error()
			// Tangani OCC version conflict dengan HTTP 409 Conflict sesuai arsitektur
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
			json.NewEncoder(w).Encode(map[string]string{
				"error": errMsg,
			})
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

// CreateManualDeposit melayani endpoint POST /api/v1/staff/deposits/manual (FR-34, FR-82)
func (h *StaffHandler) CreateManualDeposit() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Metode harus POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var req setoran_manual.InputSetoranManualRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, `{"error":"Format payload manual tidak valid"}`, http.StatusBadRequest)
			return
		}

		// Set default jika tidak dikirim dari front-end
		if req.BankSampahID == "" {
			req.BankSampahID = "POS-RW04-MELATI"
		}
		if req.PengurusPencatatID == "" {
			req.PengurusPencatatID = "Pak Dedi"
		}
		if req.IdempotencyKey == "" {
			req.IdempotencyKey = fmt.Sprintf("MANUAL-%d", time.Now().UnixNano())
		}
		req.JumlahPengurusAktifPos = 1 // Default single staff di pos RW pilot (FR-82)

		resp, err := h.staffService.CreateManualDeposit(req)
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

// GetHistory melayani endpoint GET /api/v1/staff/history (Riwayat Setoran Pos)
func (h *StaffHandler) GetHistory() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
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

		filter := riwayat_setoran.FilterRiwayatSetoranPos{
			BankSampahID: posID,
			Status:       statusPtr,
		}

		history, err := h.staffService.GetHistory(filter)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat riwayat pos"}`, http.StatusInternalServerError)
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

// GetCorrections melayani endpoint GET /api/v1/staff/corrections (Daftar Pengajuan Koreksi Saldo)
func (h *StaffHandler) GetCorrections() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		corrections, err := h.staffService.GetCorrections(posID)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat riwayat pengajuan koreksi"}`, http.StatusInternalServerError)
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

// CreateCorrection melayani endpoint POST /api/v1/staff/corrections (Pengajuan Koreksi Saldo Dua Orang FR-41)
func (h *StaffHandler) CreateCorrection() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		if r.Method != http.MethodPost {
			http.Error(w, `{"error":"Metode harus POST"}`, http.StatusMethodNotAllowed)
			return
		}

		var req pengurus.BalanceCorrectionRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, `{"error":"Payload pengajuan koreksi tidak valid"}`, http.StatusBadRequest)
			return
		}

		created, err := h.staffService.CreateCorrection(req)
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

// GetMembers melayani endpoint GET /api/v1/staff/members (Daftar Anggota Pos)
func (h *StaffHandler) GetMembers() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		keyword := r.URL.Query().Get("q")

		filter := daftar_anggota.PencarianAnggotaPosFilter{
			BankSampahID: posID,
			KataKunci:    keyword,
			HanyaAktif:   true,
		}

		members, err := h.staffService.GetMembers(filter)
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

// GetMonthlyReport melayani endpoint GET /api/v1/staff/reports (Pratinjau Laporan Bulanan FR-80)
func (h *StaffHandler) GetMonthlyReport() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		bulan, _ := strconv.Atoi(r.URL.Query().Get("bulan"))
		tahun, _ := strconv.Atoi(r.URL.Query().Get("tahun"))
		if bulan <= 0 {
			bulan = int(time.Now().Month())
		}
		if tahun <= 0 {
			tahun = time.Now().Year()
		}

		params := laporan_bulanan.ParameterLaporanBulananPos{
			BankSampahID: posID,
			Bulan:        bulan,
			Tahun:        tahun,
			Format:       laporan_bulanan.FormatCSV,
		}

		report, err := h.staffService.GetMonthlyReport(params)
		if err != nil {
			http.Error(w, `{"error":"Gagal memuat laporan bulanan pos"}`, http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		json.NewEncoder(w).Encode(report)
	}
}

// ExportReportCSV melayani endpoint GET /api/v1/staff/reports/export (Unduh File CSV Laporan Bulanan FR-80)
func (h *StaffHandler) ExportReportCSV() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		setCORSAndSecurityHeaders(w)
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		posID := r.URL.Query().Get("pos_id")
		bulan, _ := strconv.Atoi(r.URL.Query().Get("bulan"))
		tahun, _ := strconv.Atoi(r.URL.Query().Get("tahun"))
		if bulan <= 0 {
			bulan = int(time.Now().Month())
		}
		if tahun <= 0 {
			tahun = time.Now().Year()
		}

		params := laporan_bulanan.ParameterLaporanBulananPos{
			BankSampahID: posID,
			Bulan:        bulan,
			Tahun:        tahun,
			Format:       laporan_bulanan.FormatCSV,
		}

		csvBytes, err := h.staffService.ExportReportCSV(params)
		if err != nil {
			http.Error(w, `{"error":"Gagal menghasilkan file CSV laporan"}`, http.StatusInternalServerError)
			return
		}

		filename := fmt.Sprintf("Laporan_Bulanan_Pos_RW04_%d_%d.csv", bulan, tahun)
		w.Header().Set("Content-Type", "text/csv; charset=utf-8")
		w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=%s", filename))
		w.WriteHeader(http.StatusOK)
		w.Write(csvBytes)
	}
}

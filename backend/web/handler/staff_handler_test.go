package handler

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/service"
)

func TestStaffHandler_HTTP_Endpoints(t *testing.T) {
	svc := service.NewStaffService()
	hdl := NewStaffHandler(svc)

	// 1. GET /api/v1/staff/dashboard
	req := httptest.NewRequest(http.MethodGet, "/api/v1/staff/dashboard?pos_id=POS-RW04-MELATI", nil)
	rr := httptest.NewRecorder()
	hdl.GetDashboard()(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("GET /dashboard status code = %d, ingin 200", rr.Code)
	}
	if !strings.Contains(rr.Body.String(), "Bank Sampah Melati") {
		t.Errorf("Response dashboard tidak memuat nama bank sampah: %s", rr.Body.String())
	}

	// 2. GET /api/v1/staff/queue
	req = httptest.NewRequest(http.MethodGet, "/api/v1/staff/queue", nil)
	rr = httptest.NewRecorder()
	hdl.GetQueue()(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("GET /queue status code = %d, ingin 200", rr.Code)
	}

	// 3. POST /api/v1/staff/decision (OCC Conflict test - HTTP 409)
	payload := map[string]interface{}{
		"deposit_id": "SET-2026-014",
		"decision": pengurus.DecisionPayload{
			Action:   "KOREKSI",
			WeightKg: 3.0,
			Category: "Kertas & Kardus",
			Reason:   "Penyesuaian tara tali kardus 0.1 kg",
			Version:  99, // Mismatch version -> Expect 409 Conflict
		},
	}
	body, _ := json.Marshal(payload)
	req = httptest.NewRequest(http.MethodPost, "/api/v1/staff/decision", bytes.NewReader(body))
	rr = httptest.NewRecorder()
	hdl.ProcessDecision()(rr, req)
	if rr.Code != http.StatusConflict {
		t.Fatalf("POST /decision OCC mismatch status code = %d, ingin 409 Conflict", rr.Code)
	}

	// 4. POST /api/v1/staff/deposits/manual (FR-34 & FR-82)
	manualPayload := map[string]interface{}{
		"bank_sampah_id":       "POS-RW04-MELATI",
		"pengurus_pencatat_id": "Pak Dedi",
		"anggota_id":           "ANG-099",
		"kategori_id":          "Kertas & Kardus",
		"berat_timbangan_kg":   4.5,
		"idempotency_key":      "IDEMP-TEST-MANUAL-002",
	}
	manualBody, _ := json.Marshal(manualPayload)
	req = httptest.NewRequest(http.MethodPost, "/api/v1/staff/deposits/manual", bytes.NewReader(manualBody))
	rr = httptest.NewRecorder()
	hdl.CreateManualDeposit()(rr, req)
	if rr.Code != http.StatusCreated {
		t.Fatalf("POST /deposits/manual status code = %d, ingin 201 Created", rr.Code)
	}

	// 5. GET /api/v1/staff/reports/export (FR-80 CSV attachment)
	req = httptest.NewRequest(http.MethodGet, "/api/v1/staff/reports/export?bulan=11&tahun=2026", nil)
	rr = httptest.NewRecorder()
	hdl.ExportReportCSV()(rr, req)
	if rr.Code != http.StatusOK {
		t.Fatalf("GET /reports/export status code = %d, ingin 200", rr.Code)
	}
	if !strings.Contains(rr.Header().Get("Content-Disposition"), "attachment") {
		t.Errorf("Header Content-Disposition tidak memuat attachment: %s", rr.Header().Get("Content-Disposition"))
	}
}

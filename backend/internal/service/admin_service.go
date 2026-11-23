package service

import (
	"fmt"
	"strings"

	"bankami/backend/internal/model/superadmin"
)

// AdminService mendefinisikan operasi tata kelola sistem Superadmin (FR-70 s/d FR-75)
type AdminService interface {
	GetDashboard() (*superadmin.AdminExecutiveSummary, error)
	GetAuditLogs() ([]superadmin.AuditLogEntry, error)
	GetAIMonitoring() (*superadmin.AIMonitoringMetrics, error)
	GetSystemConfig() (*superadmin.SystemConfig, error)
	ApproveCorrection(correctionID string, approverID string, submitterID string) error
	RejectCorrection(correctionID string, approverID string, reason string) error
}

type adminServiceImpl struct{}

func NewAdminService() AdminService {
	return &adminServiceImpl{}
}

func (s *adminServiceImpl) GetDashboard() (*superadmin.AdminExecutiveSummary, error) {
	return &superadmin.AdminExecutiveSummary{
		TotalWasteBanks:     4,
		ActiveWasteBanks:    3,
		TotalUsers:          168,
		PendingCorrections:  1,
		PendingAIJobs:       0,
		AvgProcessingSec:    4.2,
		StaffCorrectionRate: 11.4,
	}, nil
}

func (s *adminServiceImpl) GetAuditLogs() ([]superadmin.AuditLogEntry, error) {
	return []superadmin.AuditLogEntry{
		{
			ID:          "AUD-0914",
			Timestamp:   "23 Nov 2026, 14:30:12 WIB",
			Actor:       "Admin Kelurahan (USR-ADM01)",
			Role:        "Superadmin",
			ActionType:  "SETUJUI_KOREKSI_SALDO",
			TargetRef:   "KOR-2026-002",
			BeforeValue: "Saldo Bu Sari: 15.1 kg",
			AfterValue:  "Saldo Bu Sari: 14.8 kg (-0.3 kg)",
			Reason:      "Disetujui berdasarkan bukti foto timbangan ulang tara kantong.",
		},
		{
			ID:          "AUD-0913",
			Timestamp:   "23 Nov 2026, 10:15:00 WIB",
			Actor:       "Pak Dedi (USR-STF01)",
			Role:        "Pengurus",
			ActionType:  "AJUKAN_KOREKSI_SALDO",
			TargetRef:   "KOR-2026-003",
			BeforeValue: "Status: Draf",
			AfterValue:  "Status: DIAJUKAN",
			Reason:      "Salah catat koma timbangan duduk jarum 2.4 kg tercatat 2.0 kg.",
		},
		{
			ID:          "AUD-0912",
			Timestamp:   "23 Nov 2026, 09:10:45 WIB",
			Actor:       "Pak Dedi (USR-STF01)",
			Role:        "Pengurus",
			ActionType:  "VERIFIKASI_TIMBANGAN_FISIK",
			TargetRef:   "SET-2026-012",
			BeforeValue: "Estimasi AI: 1.7 kg",
			AfterValue:  "Timbangan Fisik: 1.8 kg",
			Reason:      "Dikonfirmasi sesuai jarum timbangan duduk pos.",
		},
		{
			ID:          "AUD-0911",
			Timestamp:   "22 Nov 2026, 16:00:00 WIB",
			Actor:       "Admin Kelurahan (USR-ADM01)",
			Role:        "Superadmin",
			ActionType:  "UBAH_KONFIGURASI_SISTEM",
			TargetRef:   "CONFIDENCE_THRESHOLD",
			BeforeValue: "0.65",
			AfterValue:  "0.70",
			Reason:      "Peningkatan ambang kepercayaan demi akurasi pos kelurahan.",
		},
	}, nil
}

func (s *adminServiceImpl) GetAIMonitoring() (*superadmin.AIMonitoringMetrics, error) {
	return &superadmin.AIMonitoringMetrics{
		OverallAccuracy:   88.6,
		AvgWeightVariance: 0.28,
		BlockedDuplicates: 19,
		Classes: []superadmin.AIClassMetric{
			{ClassName: "Plastik PET (Bening)", Precision: 0.92, Recall: 0.94, F1Score: 0.93, Samples: 148},
			{ClassName: "Kertas & Kardus", Precision: 0.86, Recall: 0.88, F1Score: 0.87, Samples: 96},
			{ClassName: "Logam & Aluminium", Precision: 0.89, Recall: 0.85, F1Score: 0.87, Samples: 47},
			{ClassName: "Kaca & Beling", Precision: 0.84, Recall: 0.80, F1Score: 0.82, Samples: 27},
		},
		ConfusionMatrix: [][]int{
			{139, 4, 3, 2},
			{5, 84, 4, 3},
			{2, 3, 40, 2},
			{1, 2, 2, 22},
		},
		MatrixLabels: []string{"Plastik PET", "Kardus", "Logam", "Kaca"},
	}, nil
}

func (s *adminServiceImpl) GetSystemConfig() (*superadmin.SystemConfig, error) {
	return &superadmin.SystemConfig{
		ConfidenceThreshold:     0.70,
		MaxUploadSizeMB:         5,
		ClassificationTimeoutSec: 30,
		PhotoRetentionDays:      90,
		LoginLockoutMinutes:     15,
		MaxLoginAttempts:        5,
		MinReasonLength:         10,
	}, nil
}

func (s *adminServiceImpl) ApproveCorrection(correctionID string, approverID string, submitterID string) error {
	// Validasi keras: Pemisahan peran dual control (FR-42)
	if strings.EqualFold(approverID, submitterID) {
		return fmt.Errorf("pelanggaran otorisasi ganda (FR-42): penyetuju tidak boleh sama dengan pengaju koreksi")
	}
	return nil
}

func (s *adminServiceImpl) RejectCorrection(correctionID string, approverID string, reason string) error {
	if len(strings.TrimSpace(reason)) < 10 {
		return fmt.Errorf("alasan penolakan koreksi saldo wajib minimal 10 karakter")
	}
	return nil
}

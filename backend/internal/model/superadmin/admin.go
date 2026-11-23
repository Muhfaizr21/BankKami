package superadmin

// AdminExecutiveSummary merepresentasikan ringkasan kesehatan sistem (FR-70 s/d FR-75)
type AdminExecutiveSummary struct {
	TotalWasteBanks     int     `json:"total_waste_banks"`
	ActiveWasteBanks    int     `json:"active_waste_banks"`
	TotalUsers          int     `json:"total_users"`
	PendingCorrections  int     `json:"pending_corrections"`
	PendingAIJobs       int     `json:"pending_ai_jobs"`
	AvgProcessingSec    float64 `json:"avg_processing_sec"`
	StaffCorrectionRate float64 `json:"staff_correction_rate"`
}

// AuditLogEntry merepresentasikan baris jejak audit global yang permanen/append-only (FR-74)
type AuditLogEntry struct {
	ID          string `json:"id"`
	Timestamp   string `json:"timestamp"`
	Actor       string `json:"actor"`
	Role        string `json:"role"`
	ActionType  string `json:"action_type"`
	TargetRef   string `json:"target_ref"`
	BeforeValue string `json:"before_value"`
	AfterValue  string `json:"after_value"`
	Reason      string `json:"reason"`
}

// AIMonitoringMetrics merepresentasikan metrik akurasi model AI (FR-73)
type AIMonitoringMetrics struct {
	OverallAccuracy   float64            `json:"overall_accuracy"`
	AvgWeightVariance float64            `json:"avg_weight_variance_kg"`
	BlockedDuplicates int                `json:"blocked_duplicates"`
	Classes           []AIClassMetric    `json:"classes"`
	ConfusionMatrix   [][]int            `json:"confusion_matrix"`
	MatrixLabels      []string           `json:"matrix_labels"`
}

// AIClassMetric merepresentasikan metrik presisi dan recall per kelas material
type AIClassMetric struct {
	ClassName string  `json:"class_name"`
	Precision float64 `json:"precision"`
	Recall    float64 `json:"recall"`
	F1Score   float64 `json:"f1_score"`
	Samples   int     `json:"samples"`
}

// SystemConfig merepresentasikan konfigurasi operasional sistem (FR-72)
type SystemConfig struct {
	ConfidenceThreshold     float64 `json:"confidence_threshold"`
	MaxUploadSizeMB         int     `json:"max_upload_size_mb"`
	ClassificationTimeoutSec int    `json:"classification_timeout_sec"`
	PhotoRetentionDays      int     `json:"photo_retention_days"`
	LoginLockoutMinutes     int     `json:"login_lockout_minutes"`
	MaxLoginAttempts        int     `json:"max_login_attempts"`
	MinReasonLength         int     `json:"min_reason_length"`
}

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

// DatasetSourceSummary merepresentasikan ringkasan masing-masing dari 4 dataset publik + 1 dataset lokal pilot
type DatasetSourceSummary struct {
	ID             string `json:"id"`
	Name           string `json:"name"`
	SourceURL      string `json:"source_url"`
	TotalImages    int    `json:"total_images"`
	IndexedHashes  int    `json:"indexed_hashes"`
	ClassesSummary string `json:"classes_summary"`
	RoleInBankami  string `json:"role_in_bankami"`
}

// TrashNetClassDistribution merepresentasikan distribusi kelas dataset yang dipetakan ke katalog Bankami
type TrashNetClassDistribution struct {
	TrashNetClass string  `json:"trashnet_class"`
	DatasetOrigin string  `json:"dataset_origin"`
	ImageCount    int     `json:"image_count"`
	Percentage    float64 `json:"percentage"`
	BankamiCode   string  `json:"bankami_code"`
	BankamiName   string  `json:"bankami_name"`
	HandlingRule  string  `json:"handling_rule"`
}

// BlacklistHashEntry merepresentasikan baris sidik gambar dataset publik di Supabase (FR-50, FR-51)
type BlacklistHashEntry struct {
	SHA256Hash    string `json:"sha256_hash"`
	PHash         string `json:"phash"`
	DatasetSource string `json:"dataset_source"`
	OriginalLabel string `json:"original_label"`
	MappedCode    string `json:"mapped_code"`
}

// AIDatasetTestSample merepresentasikan sampel uji interaktif dengan file .jpg asli di /dataset-samples/
type AIDatasetTestSample struct {
	SampleID          string  `json:"sample_id"`
	Title             string  `json:"title"`
	FileName          string  `json:"file_name"`
	ImageURL          string  `json:"image_url"`
	SourceDataset     string  `json:"source_dataset"`
	TrashNetClass     string  `json:"trashnet_class"`
	BankamiCode       string  `json:"bankami_code"`
	BankamiCategory   string  `json:"bankami_category"`
	EstimatedWeightKg float64 `json:"estimated_weight_kg"`
	ExpectedConf      float64 `json:"expected_confidence"`
	SHA256Hash        string  `json:"sha256_hash"`
	PHash             string  `json:"phash"`
	ScenarioType      string  `json:"scenario_type"` // NORMAL, LOW_LIGHT_FR22, TRASHNET_BLOCK_FR51, DUPLICATE_PHASH_FR35
	Description       string  `json:"description"`
}

// AIMonitoringMetrics merepresentasikan metrik akurasi model AI & integrasi 4 dataset publik + lokal (FR-73, FR-51)
type AIMonitoringMetrics struct {
	DatasetName          string                      `json:"dataset_name"`
	ModelArchitecture    string                      `json:"model_architecture"`
	InputResolution      string                      `json:"input_resolution"`
	ConfidenceThreshold  float64                     `json:"confidence_threshold"`
	TrashNetTotal        int                         `json:"trashnet_total"`
	Garbage12Total       int                         `json:"garbage12_total"`
	TacoTotal            int                         `json:"taco_total"`
	DrinkingWasteTotal   int                         `json:"drinking_waste_total"`
	PilotLocalTotal      int                         `json:"pilot_local_total"`
	CombinedTotal        int                         `json:"combined_total"`
	TrainCount           int                         `json:"train_count"`
	ValCount             int                         `json:"val_count"`
	TestCount            int                         `json:"test_count"`
	VerifiedSamples      int                         `json:"verified_samples"`
	OverallAccuracy      float64                     `json:"overall_accuracy"`
	MacroPrecision       float64                     `json:"macro_precision"`
	MacroRecall          float64                     `json:"macro_recall"`
	MacroF1              float64                     `json:"macro_f1"`
	AvgWeightVariance    float64                     `json:"avg_weight_variance_kg"`
	StaffCorrectionRate  float64                     `json:"staff_correction_rate"`
	LowConfidenceCount   int                         `json:"low_confidence_count"`
	DuplicatePHashCount  int                         `json:"duplicate_phash_count"`
	BlockedDuplicates    int                         `json:"blocked_duplicates"`
	BlacklistHashTotal   int                         `json:"blacklist_hash_total"`
	DatasetSources       []DatasetSourceSummary      `json:"dataset_sources"`
	Classes              []AIClassMetric             `json:"classes"`
	ConfusionMatrix      [][]int                     `json:"confusion_matrix"`
	MatrixLabels         []string                    `json:"matrix_labels"`
	TrashNetDistribution []TrashNetClassDistribution `json:"trashnet_distribution"`
	BlacklistHashes      []BlacklistHashEntry        `json:"blacklist_hashes"`
	TestSamples          []AIDatasetTestSample       `json:"test_samples"`
}

// AIClassMetric merepresentasikan metrik presisi dan recall per kelas material
type AIClassMetric struct {
	Code             string  `json:"code"`
	AIClass          string  `json:"ai_class"`
	ClassName        string  `json:"class_name"`
	TrashNetMapping  string  `json:"trashnet_mapping"`
	DatasetImages    int     `json:"dataset_images"`
	Precision        float64 `json:"precision"`
	Recall           float64 `json:"recall"`
	F1Score          float64 `json:"f1_score"`
	AvgWeightDeltaKg float64 `json:"avg_weight_delta_kg"`
	Samples          int     `json:"samples"`
}

// AIClassifyRequest merepresentasikan payload uji klasifikasi citra (mendukung base64 image bytes asli)
type AIClassifyRequest struct {
	SampleID          string  `json:"sample_id"`
	FileName          string  `json:"file_name"`
	ImageBase64       string  `json:"image_base64"`
	CategoryHint      string  `json:"category_hint"`
	EstimatedWeightKg float64 `json:"estimated_weight_kg"`
	SHA256Hash        string  `json:"sha256_hash"`
	PHash             string  `json:"phash"`
	ActorRole         string  `json:"actor_role"`
}

// AIClassifyResponse merepresentasikan hasil inferensi piksel nyata + pemeriksaan forensik SHA-256/pHash Supabase
type AIClassifyResponse struct {
	Allowed             bool    `json:"allowed"`
	Status              string  `json:"status"`
	PriorityGroup       string  `json:"priority_group"`
	BankamiCode         string  `json:"bankami_code"`
	BankamiCategory     string  `json:"bankami_category"`
	TrashNetSourceClass string  `json:"trashnet_source_class"`
	Confidence          float64 `json:"confidence"`
	ConfidenceThreshold float64 `json:"confidence_threshold"`
	BelowThreshold      bool    `json:"below_threshold"`
	EstimatedWeightKg   float64 `json:"estimated_weight_kg"`
	WeightLabel         string  `json:"weight_label"`
	SHA256Hash          string  `json:"sha256_hash"`
	PHash               string  `json:"phash"`
	PHashDistance       int     `json:"phash_distance"`
	MeanLuminance       float64 `json:"mean_luminance"`
	ImageWidth          int     `json:"image_width"`
	ImageHeight         int     `json:"image_height"`
	PixelDecoded        bool    `json:"pixel_decoded"`
	IsTrashNetBlocked   bool    `json:"is_trashnet_blocked"`
	IsDuplicateSuspect  bool    `json:"is_duplicate_suspect"`
	MatchedDatasetRef   string  `json:"matched_dataset_ref,omitempty"`
	InferenceLatencyMs  int     `json:"inference_latency_ms"`
	ModelArchitecture   string  `json:"model_architecture"`
	Message             string  `json:"message"`
}

// SystemConfig merepresentasikan konfigurasi operasional sistem (FR-72)
type SystemConfig struct {
	ConfidenceThreshold      float64 `json:"confidence_threshold"`
	MaxUploadSizeMB          int     `json:"max_upload_size_mb"`
	ClassificationTimeoutSec int     `json:"classification_timeout_sec"`
	PhotoRetentionDays       int     `json:"photo_retention_days"`
	LoginLockoutMinutes      int     `json:"login_lockout_minutes"`
	MaxLoginAttempts         int     `json:"max_login_attempts"`
	MinReasonLength          int     `json:"min_reason_length"`
}

// CorrectionItem merepresentasikan tiket koreksi saldo untuk otorisasi Dual-Control (FR-42, FR-43)
type CorrectionItem struct {
	ID           string  `json:"id"`
	MemberCode   string  `json:"member_code"`
	MemberName   string  `json:"member_name"`
	BankSampah   string  `json:"bank_sampah"`
	MakerID      string  `json:"maker_id"`
	MakerName    string  `json:"maker_name"`
	RefCode      string  `json:"ref_code"`
	Sign         string  `json:"sign"`
	DeltaKg      string  `json:"delta_kg"`
	DeltaValue   float64 `json:"delta_value"`
	Reason       string  `json:"reason"`
	Status       string  `json:"status"`
	SubmittedAt  string  `json:"submitted_at"`
	DecidedAt    *string `json:"decided_at,omitempty"`
	DecisionNote *string `json:"decision_note,omitempty"`
}

// WasteBankItem merepresentasikan unit Bank Sampah (FR-70)
type WasteBankItem struct {
	ID          string `json:"id"`
	Code        string `json:"code"`
	Name        string `json:"name"`
	Address     string `json:"address"`
	RW          string `json:"rw"`
	Schedule    string `json:"schedule"`
	Staff       string `json:"staff"`
	Coordinator string `json:"coordinator"`
	Active      bool   `json:"active"`
}

type CreateWasteBankRequest struct {
	Name        string `json:"name"`
	Address     string `json:"address"`
	RW          string `json:"rw"`
	Schedule    string `json:"schedule"`
	Staff       string `json:"staff"`
	Coordinator string `json:"coordinator"`
	Actor       string `json:"actor"`
}

type ToggleWasteBankRequest struct {
	ID     string `json:"id"`
	Active bool   `json:"active"`
	Actor  string `json:"actor"`
}

// UserItem merepresentasikan akun pengguna untuk tata kelola Superadmin (FR-03, FR-70)
type UserItem struct {
	ID        string `json:"id"`
	Username  string `json:"username"`
	FullName  string `json:"name"`
	Role      string `json:"role"`
	Unit      string `json:"unit"`
	Status    string `json:"status"`
	IsLocked  bool   `json:"is_locked"`
	CreatedAt string `json:"created_at"`
}

type CreateUserRequest struct {
	Username  string `json:"username"`
	Password  string `json:"password"`
	FullName  string `json:"full_name"`
	Role      string `json:"role"`
	Unit      string `json:"unit"`
	WilayahRW string `json:"wilayah_rw"`
	Actor     string `json:"actor"`
}

type UnlockUserRequest struct {
	Username string `json:"username"`
	Actor    string `json:"actor"`
}

// CategoryItem merepresentasikan katalog material resmi (FR-71)
type CategoryItem struct {
	ID        string `json:"id"`
	Name      string `json:"name"`
	KodeAI    string `json:"kode_ai"`
	Deskripsi string `json:"deskripsi"`
	IsActive  bool   `json:"is_active"`
}

type CreateCategoryRequest struct {
	Name      string `json:"name"`
	KodeAI    string `json:"kode_ai"`
	Deskripsi string `json:"deskripsi"`
	Actor     string `json:"actor"`
}

type ToggleCategoryRequest struct {
	ID     string `json:"id"`
	Active bool   `json:"active"`
	Actor  string `json:"actor"`
}

type UpdateSystemConfigRequest struct {
	ConfidenceThreshold      float64 `json:"confidence_threshold"`
	MaxUploadSizeMB          int     `json:"max_upload_size_mb"`
	ClassificationTimeoutSec int     `json:"classification_timeout_sec"`
	PhotoRetentionDays       int     `json:"photo_retention_days"`
	Actor                    string  `json:"actor"`
	Reason                   string  `json:"reason"`
}

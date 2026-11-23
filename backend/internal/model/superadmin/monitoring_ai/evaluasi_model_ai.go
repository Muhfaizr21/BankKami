package monitoring_ai

import "time"

// DashboardMonitoringAI menyajikan data menu `🤖 Monitoring Kualitas AI` pada sidebar Superadmin (FR-73, PRD Bab 3 & 9)
// Catatan PRD Bab 3: "Precision, recall per kelas, tingkat koreksi pengurus dilaporkan jujur, termasuk hasil buruk"
type DashboardMonitoringAI struct {
	TotalSetoranDienvaluasi    int                        `json:"total_setoran_dievaluasi"`
	TingkatKoreksiPengurus     float64                    `json:"tingkat_koreksi_pengurus"` // Jumlah koreksi / jumlah setoran (PRD Bab 9)
	RataRataSelisihBeratKg     float64                    `json:"rata_rata_selisih_berat_kg"`
	RataRataWaktuInferensiMs   int64                      `json:"rata_rata_waktu_inferensi_ms"`
	JumlahTimeoutAtauGagal     int                        `json:"jumlah_timeout_atau_gagal"`
	MetrikPerKelas             []EvaluasiPerKelasMaterial `json:"metrik_per_kelas"` // FR-73
	ConfusionMatrix            ConfusionMatrixModel       `json:"confusion_matrix"` // FR-73
	StatistikAntiFraudDuplikat StatistikDeteksiDuplikat   `json:"statistik_anti_fraud_duplikat"`
	DievaluasiPada             time.Time                  `json:"dievaluasi_pada"`
}

// EvaluasiPerKelasMaterial menampilkan precision dan recall per kategori sampah (FR-73)
type EvaluasiPerKelasMaterial struct {
	KategoriID            string  `json:"kategori_id" db:"kategori_id"`
	NamaKategori          string  `json:"nama_kategori" db:"nama_kategori"`
	KodeKelasAI           string  `json:"kode_kelas_ai" db:"kode_ai"`
	JumlahSampelUji       int     `json:"jumlah_sampel_uji"`
	TruePositive          int     `json:"true_positive"`
	FalsePositive         int     `json:"false_positive"`
	FalseNegative         int     `json:"false_negative"`
	Precision             float64 `json:"precision"`               // TP / (TP + FP)
	Recall                float64 `json:"recall"`                  // TP / (TP + FN)
	F1Score               float64 `json:"f1_score"`
	RataRataSelisihBeratKg float64 `json:"rata_rata_selisih_berat_kg"`
}

// ConfusionMatrixModel merepresentasikan perbandingan prediksi AI vs koreksi aktual pengurus (FR-73)
type ConfusionMatrixModel struct {
	LabelKelas []string             `json:"label_kelas"`
	SelMatriks []SelConfusionMatrix `json:"sel_matriks"`
}

// SelConfusionMatrix satu sel pada matriks perbandingan prediksi vs aktual
type SelConfusionMatrix struct {
	KelasPrediksiAI    string `json:"kelas_prediksi_ai"`
	KelasAktualPengurus string `json:"kelas_aktual_pengurus"`
	JumlahSetoran      int    `json:"jumlah_setoran"`
}

// StatistikDeteksiDuplikat memantau efektivitas pengecekan hash SHA-256, pHash, dan TrashNet (PRD Bab 9 & FR-50..51)
type StatistikDeteksiDuplikat struct {
	TotalDitolakTrashNetOtomatis int `json:"total_ditolak_trashnet_otomatis"`
	TotalFlagIndikasiDuplikat    int `json:"total_flag_indikasi_duplikat"`
	TotalTerbuktiDuplikatPengurus int `json:"total_terbukti_duplikat_pengurus"`
	TotalFalsePositiveDuplikat   int `json:"total_false_positive_duplikat"`
}

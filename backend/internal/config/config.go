package config

import (
	"log"
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

// Config menyimpan konfigurasi sistem Bankami
type Config struct {
	Port                     string
	DatabaseURL              string
	AppSecret                string
	AIServiceURL             string
	PhotoStoragePath         string
	PhotoRetentionDays       int
	ConfidenceThreshold      float64
	MaxUploadSizeMB          int64
	ClassificationTimeoutSec int
}

// LoadConfig memuat konfigurasi dari .env dan environment variables
func LoadConfig() *Config {
	// Muat file .env jika ada
	if err := godotenv.Load(); err != nil {
		// Bukan error fatal jika .env tidak ada di environment container/production
		log.Println("[INFO] File .env tidak ditemukan, menggunakan environment variable sistem")
	}

	port := getEnv("PORT", "8080")
	dbURL := getEnv("DATABASE_URL", "postgresql://postgres.qytiradkyxfjoodrktgk:[YOUR-DATABASE-PASSWORD]@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres")
	secret := getEnv("APP_SECRET", "bankami-pilot-secret-key-32chars-min!!")
	aiURL := getEnv("AI_SERVICE_URL", "http://localhost:8001")
	storagePath := getEnv("PHOTO_STORAGE_PATH", "./uploads/photos")
	retentionDays := getEnvInt("PHOTO_RETENTION_DAYS", 90)
	confidenceThresh := getEnvFloat("CONFIDENCE_THRESHOLD", 0.70)
	maxUploadMB := int64(getEnvInt("MAX_UPLOAD_SIZE_MB", 5))
	timeoutSec := getEnvInt("CLASSIFICATION_TIMEOUT_SEC", 30)

	return &Config{
		Port:                     port,
		DatabaseURL:              dbURL,
		AppSecret:                secret,
		AIServiceURL:             aiURL,
		PhotoStoragePath:         storagePath,
		PhotoRetentionDays:       retentionDays,
		ConfidenceThreshold:      confidenceThresh,
		MaxUploadSizeMB:          maxUploadMB,
		ClassificationTimeoutSec: timeoutSec,
	}
}

func getEnv(key, defaultVal string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return defaultVal
}

func getEnvInt(key string, defaultVal int) int {
	if val := os.Getenv(key); val != "" {
		if intVal, err := strconv.Atoi(val); err == nil {
			return intVal
		}
	}
	return defaultVal
}

func getEnvFloat(key string, defaultVal float64) float64 {
	if val := os.Getenv(key); val != "" {
		if floatVal, err := strconv.ParseFloat(val, 64); err == nil {
			return floatVal
		}
	}
	return defaultVal
}

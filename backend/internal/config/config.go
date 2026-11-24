package config

import (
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
	// Cari file .env di lokasi saat ini, backend/, atau direktori induk
	for _, path := range []string{".env", "backend/.env", "../.env", "../../.env"} {
		if err := godotenv.Load(path); err == nil {
			break
		}
	}

	port := getEnv("PORT", "8080")
	dbURL := getEnv("DATABASE_URL", "postgresql://postgres.qytiradkyxfjoodrktgk:G7zU4hGLYUC7Y9jC@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres")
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

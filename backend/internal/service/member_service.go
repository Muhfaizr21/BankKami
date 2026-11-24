package service

import (
	"context"
	"database/sql"
	"fmt"
	"strings"
	"time"

	"bankami/backend/internal/model/anggota"
	modelpengurus "bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/superadmin"
	"bankami/backend/internal/repository"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// MemberCreateDepositInput merepresentasikan payload unggahan setoran warga yang divalidasi dengan dataset TrashNet
type MemberCreateDepositInput struct {
	MemberCode      string  `json:"member_code"`
	Category        string  `json:"category"`
	EstimatedWeight float64 `json:"estimated_weight_kg"`
	FileName        string  `json:"file_name"`
	ImageBase64     string  `json:"image_base64"`
	SHA256Hash      string  `json:"sha256_hash"`
	PHash           string  `json:"phash"`
	SampleID        string  `json:"sample_id"`
	IdempotencyKey  string  `json:"idempotency_key"`
}

// MemberService mendefinisikan kontrak operasi untuk peran Warga (Anggota)
// Terhubung langsung dengan tabel anggota, setoran, mutasi_saldo, dan blacklist_hash_publik di Supabase PostgreSQL.
type MemberService interface {
	GetDashboard(userID string) (*anggota.MemberProfile, []anggota.MemberDepositItem, []anggota.LedgerEntry, error)
	CreateDeposit(memberCode string, category string, estimatedWeight float64, idempotencyKey string) (*anggota.MemberDepositItem, error)
	CreateDepositWithDatasetValidation(input MemberCreateDepositInput) (*anggota.MemberDepositItem, *superadmin.AIClassifyResponse, error)
	GetLedger(memberCode string) ([]anggota.LedgerEntry, error)
}

type memberServiceImpl struct{}

func NewMemberService() MemberService {
	return &memberServiceImpl{}
}

func (s *memberServiceImpl) GetDashboard(userID string) (*anggota.MemberProfile, []anggota.MemberDepositItem, []anggota.LedgerEntry, error) {
	memberCode := "ANG-041"
	if strings.HasPrefix(strings.ToUpper(userID), "ANG-") {
		memberCode = strings.ToUpper(userID)
	}

	profile := &anggota.MemberProfile{
		ID:             "MEM-041",
		UserID:         "22222222-2222-4222-8222-222222222201",
		Name:           "Bu Sari",
		MemberCode:     memberCode,
		BankSampahName: "Bank Sampah Melati — Pos RW 04",
		RT:             "RT 02",
		RW:             "RW 04",
		CurrentBalance: 14.8,
		TotalDisposed:  28.4,
	}

	var deposits []anggota.MemberDepositItem
	var ledger []anggota.LedgerEntry

	if repository.DB != nil {
		ctx, cancel := context.WithTimeout(context.Background(), 6*time.Second)
		defer cancel()

		// 1. Ambil daftar setoran anggota dari Supabase
		rows, err := repository.DB.QueryContext(ctx, `
			SELECT
				s.kode_setoran,
				COALESCE(k.nama, 'Plastik PET (Bening)'),
				COALESCE(s.estimasi_berat_kg, 0),
				s.berat_aktual_kg,
				COALESCE(s.skor_kepercayaan, 0.85),
				s.status,
				s.created_at
			FROM setoran s
			JOIN anggota a ON s.anggota_id = a.id
			LEFT JOIN kategori k ON s.kategori_id = k.id
			WHERE a.kode_anggota = $1
			ORDER BY s.created_at DESC
			LIMIT 20
		`, memberCode)
		if err == nil {
			defer rows.Close()
			for rows.Next() {
				var (
					kodeSetoran string
					katNama     string
					estKg       float64
					aktKg       sql.NullFloat64
					conf        float64
					st          string
					createdAt   time.Time
				)
				if err := rows.Scan(&kodeSetoran, &katNama, &estKg, &aktKg, &conf, &st, &createdAt); err == nil {
					item := anggota.MemberDepositItem{
						ID:                kodeSetoran,
						SubmittedAt:       createdAt.In(time.Local).Format("02 Jan 2006, 15:04 WIB"),
						Category:          katNama,
						EstimatedWeightKg: estKg,
						Confidence:        conf,
						Status:            st,
						CanRetry:          st == "GAGAL_KLASIFIKASI",
					}
					if aktKg.Valid {
						item.ConfirmedWeightKg = aktKg.Float64
					}
					deposits = append(deposits, item)
				}
			}
		}

		// 2. Ambil mutasi buku tabungan (append-only ledger) dari Supabase
		ldgRows, err := repository.DB.QueryContext(ctx, `
			SELECT
				m.kode_mutasi,
				COALESCE(st.kode_setoran, ks.kode_koreksi, '-'),
				m.jenis_mutasi,
				m.delta_kg,
				COALESCE(p.nama_lengkap, 'Pak Dedi (Pengurus RW 04)'),
				m.catatan_audit,
				m.created_at
			FROM mutasi_saldo m
			JOIN anggota a ON m.anggota_id = a.id
			LEFT JOIN setoran st ON m.setoran_id = st.id
			LEFT JOIN koreksi_saldo ks ON m.koreksi_id = ks.id
			LEFT JOIN pengguna p ON m.diverifikasi_oleh = p.id
			WHERE a.kode_anggota = $1
			ORDER BY m.created_at DESC
		`, memberCode)
		if err == nil {
			defer ldgRows.Close()
			for ldgRows.Next() {
				var (
					kodeMutasi string
					refCode    string
					jenis      string
					deltaKg    float64
					verifikator string
					catatan    string
					createdAt  time.Time
				)
				if err := ldgRows.Scan(&kodeMutasi, &refCode, &jenis, &deltaKg, &verifikator, &catatan, &createdAt); err == nil {
					ledger = append(ledger, anggota.LedgerEntry{
						EntryID:    kodeMutasi,
						DepositID:  refCode,
						Timestamp:  createdAt.In(time.Local).Format("02 Jan 2006, 15:04 WIB"),
						Type:       jenis,
						DeltaKg:    deltaKg,
						VerifiedBy: verifikator,
						AuditNote:  catatan,
					})
				}
			}
		}
	}

	// Fallback bila query kosong
	if len(deposits) == 0 {
		deposits = []anggota.MemberDepositItem{
			{
				ID:                "SET-2026-014",
				SubmittedAt:       "Hari ini, 08:42 WIB",
				Category:          "Kertas & Kardus",
				EstimatedWeightKg: 3.1,
				Confidence:        0.62,
				Status:            "PERLU_PERHATIAN",
			},
			{
				ID:                "SET-2026-012",
				SubmittedAt:       "Kemarin, 08:15 WIB",
				Category:          "Plastik PET (Bening)",
				EstimatedWeightKg: 1.7,
				ConfirmedWeightKg: 1.8,
				Confidence:        0.88,
				Status:            "DIKONFIRMASI",
			},
		}
	}
	if len(ledger) == 0 {
		ledger = []anggota.LedgerEntry{
			{
				EntryID:    "LDG-2026-0091",
				DepositID:  "SET-2026-012",
				Timestamp:  "23 Nov 2026, 08:15 WIB",
				Type:       "SETORAN_TERKONFIRMASI",
				DeltaKg:    +1.8,
				VerifiedBy: "Pengurus: Pak Dedi",
				AuditNote:  "Dikonfirmasi sesuai timbangan duduk fisik di Pos RW 04.",
			},
		}
	}

	return profile, deposits, ledger, nil
}

func (s *memberServiceImpl) CreateDeposit(memberCode string, category string, estimatedWeight float64, idempotencyKey string) (*anggota.MemberDepositItem, error) {
	item, _, err := s.CreateDepositWithDatasetValidation(MemberCreateDepositInput{
		MemberCode:      memberCode,
		Category:        category,
		EstimatedWeight: estimatedWeight,
		IdempotencyKey:  idempotencyKey,
	})
	return item, err
}

func (s *memberServiceImpl) CreateDepositWithDatasetValidation(input MemberCreateDepositInput) (*anggota.MemberDepositItem, *superadmin.AIClassifyResponse, error) {
	memberCode := strings.TrimSpace(input.MemberCode)
	if memberCode == "" {
		memberCode = "ANG-041"
	}
	category := strings.TrimSpace(input.Category)
	if category == "" {
		category = "Plastik PET (Bening)"
	}
	estimatedWeight := input.EstimatedWeight
	if estimatedWeight <= 0 {
		estimatedWeight = 1.5
	}

	// 1. Jalankan pemeriksaan forensik piksel nyata (4 Dataset Publik FR-50, FR-51) & klasifikasi CNN (FR-20..24)
	aiRes, err := ClassifyAndVerifyImage(superadmin.AIClassifyRequest{
		SampleID:          input.SampleID,
		FileName:          input.FileName,
		ImageBase64:       input.ImageBase64,
		CategoryHint:      category,
		EstimatedWeightKg: estimatedWeight,
		SHA256Hash:        input.SHA256Hash,
		PHash:             input.PHash,
		ActorRole:         "anggota",
	})
	if err != nil {
		return nil, nil, err
	}
	if !aiRes.Allowed || aiRes.IsTrashNetBlocked {
		return nil, aiRes, fmt.Errorf("%s", aiRes.Message)
	}

	// Normalisasi nama kategori ke 4 katalog standar
	if strings.Contains(strings.ToLower(category), "kardus") || strings.Contains(strings.ToLower(category), "kertas") {
		category = "Kertas & Kardus"
	} else if aiRes.BankamiCategory != "" {
		category = aiRes.BankamiCategory
	}

	newID := fmt.Sprintf("SET-2026-%03d", (time.Now().Unix()%800)+100)
	idempotencyKey := strings.TrimSpace(input.IdempotencyKey)
	if idempotencyKey == "" {
		idempotencyKey = fmt.Sprintf("IDEMP-MEM-%s-%d", newID, time.Now().UnixNano())
	}

	photoName := nonEmpty(input.FileName, "setoran_kamera_warga.jpg")
	shaShort := aiRes.SHA256Hash
	if len(shaShort) > 16 {
		shaShort = shaShort[:8] + "..." + shaShort[len(shaShort)-4:]
	}

	// 2. Simpan ke Supabase PostgreSQL agar langsung terhubung lintas role (Warga -> Pengurus -> Koordinator -> Superadmin)
	if repository.DB != nil {
		ctx, cancel := context.WithTimeout(context.Background(), 6*time.Second)
		defer cancel()

		_, _ = repository.DB.ExecContext(ctx, `
			INSERT INTO setoran (
				kode_setoran, anggota_id, bank_sampah_id, kategori_id, jadwal_sesi,
				foto_path, hash_foto, phash_foto, idempotency_key, prediksi_kategori_id,
				estimasi_berat_kg, skor_kepercayaan, status, is_manual, tanpa_verifikasi_kedua,
				is_duplikat_flag, alasan_keputusan, version
			) VALUES (
				$1,
				COALESCE((SELECT id FROM anggota WHERE kode_anggota = $2 LIMIT 1), '33333333-3333-4333-8333-333333333301'),
				$3,
				COALESCE((SELECT id FROM kategori WHERE nama = $4 OR kode_ai = $5 LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
				'Sabtu Pagi (08:00 - 11:30 WIB)',
				$6, $7, $8, $9,
				COALESCE((SELECT id FROM kategori WHERE nama = $4 OR kode_ai = $5 LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
				$10, $11, $12, FALSE, FALSE,
				$13, $14, 1
			)
			ON CONFLICT (kode_setoran) DO NOTHING
		`, newID, memberCode, servicepengurus.DefaultPosBankSampahUUID,
			category, aiRes.BankamiCode, photoName, aiRes.SHA256Hash, aiRes.PHash, idempotencyKey,
			estimatedWeight, aiRes.Confidence, aiRes.Status, aiRes.IsDuplicateSuspect, aiRes.Message)
	}

	// 3. Sinkronkan ke PosStore agar antrean Pengurus langsung bertambah secara real-time sesuai prioritas (FR-22, FR-35)
	store := servicepengurus.GetDefaultStore()
	store.Mu.Lock()
	newQueueItem := modelpengurus.StaffQueueItem{
		ID:                 newID,
		MemberCode:         memberCode,
		MemberName:         "Bu Sari (RT 02)",
		SubmittedAt:        time.Now().Format("15:04 WIB"),
		Category:           category,
		EstimatedWeightKg:  estimatedWeight,
		Confidence:         aiRes.Confidence,
		Status:             aiRes.Status,
		PriorityGroup:      aiRes.PriorityGroup,
		IsDuplicateSuspect: aiRes.IsDuplicateSuspect,
		PHashDistance:      aiRes.PHashDistance,
		SHA256Short:        shaShort,
		PhotoName:          photoName,
		Version:            1,
		Notes:              aiRes.Message,
		IsManual:           false,
	}
	store.Queue = append([]modelpengurus.StaffQueueItem{newQueueItem}, store.Queue...)
	store.Mu.Unlock()

	return &anggota.MemberDepositItem{
		ID:                newID,
		SubmittedAt:       "Baru saja",
		Category:          category,
		EstimatedWeightKg: estimatedWeight,
		Confidence:        aiRes.Confidence,
		Status:            aiRes.Status,
		CanRetry:          false,
		PhotoURL:          photoName,
	}, aiRes, nil
}

func (s *memberServiceImpl) GetLedger(memberCode string) ([]anggota.LedgerEntry, error) {
	_, _, ledger, err := s.GetDashboard(memberCode)
	return ledger, err
}

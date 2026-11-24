package pengurus

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"strconv"
	"strings"
	"time"

	"bankami/backend/internal/model/common"
	modelpengurus "bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	"bankami/backend/internal/repository"
)

const (
	DefaultPosBankSampahUUID = "a1b2c3d4-e5f6-4890-abcd-ef1234567801"
	DefaultPengurusUserUUID  = "22222222-2222-4222-8222-222222222202"
)

func marshalAuditJSON(data map[string]interface{}) string {
	b, err := json.Marshal(data)
	if err != nil {
		return "{}"
	}
	return string(b)
}

// NormalizeStandardCategoryName menyeragamkan nama kategori material di seluruh role dan database
func NormalizeStandardCategoryName(raw string) string {
	s := strings.ToLower(strings.TrimSpace(raw))
	switch {
	case strings.Contains(s, "kertas") || strings.Contains(s, "kardus") || strings.Contains(s, "pap") || strings.Contains(s, "cardboard") || strings.Contains(s, "paper"):
		return "Kertas & Kardus"
	case strings.Contains(s, "kaleng") || strings.Contains(s, "logam") || strings.Contains(s, "aluminium") || strings.Contains(s, "met") || strings.Contains(s, "metal"):
		return "Kaleng Logam / Aluminium"
	case strings.Contains(s, "kaca") || strings.Contains(s, "beling") || strings.Contains(s, "gls") || strings.Contains(s, "glass"):
		return "Kaca / Botol Beling"
	case strings.Contains(s, "residu") || strings.Contains(s, "trash"):
		return "Residu / Sampah Campur"
	default:
		return "Plastik PET (Bening)"
	}
}

// SyncFromSupabase memuat data antrean, riwayat, koreksi saldo, dan anggota langsung dari tabel PostgreSQL Supabase.
// Jika database belum terkoneksi atau kosong, PosStore tetap mempertahankan seed data in-memory yang aman.
func (s *PosStore) SyncFromSupabase() {
	if repository.DB == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	s.Mu.Lock()
	defer s.Mu.Unlock()

	// 1. Muat Setoran (Antrean Aktif & Riwayat Selesai) dari Supabase
	rows, err := repository.DB.QueryContext(ctx, `
		SELECT
			s.kode_setoran,
			a.kode_anggota,
			p.nama_lengkap,
			COALESCE(p.wilayah_rw, 'RW 04'),
			COALESCE(k.nama, 'Plastik PET (Bening)'),
			COALESCE(s.estimasi_berat_kg, 0),
			COALESCE(s.skor_kepercayaan, 0.85),
			s.berat_aktual_kg,
			s.status,
			s.is_manual,
			s.tanpa_verifikasi_kedua,
			s.is_duplikat_flag,
			COALESCE(s.phash_foto, '20'),
			COALESCE(s.hash_foto, 'e3b0c442114a'),
			COALESCE(s.foto_path, 'setoran_warga.jpg'),
			COALESCE(s.alasan_keputusan, ''),
			s.version,
			s.created_at,
			s.diverifikasi_pada
		FROM setoran s
		JOIN anggota a ON s.anggota_id = a.id
		JOIN pengguna p ON a.user_id = p.id
		LEFT JOIN kategori k ON s.kategori_id = k.id
		ORDER BY s.created_at DESC
	`)
	if err == nil {
		defer rows.Close()
		var loadedQueue []modelpengurus.StaffQueueItem
		var loadedHistory []riwayat_setoran.ItemRiwayatSetoranPos

		for rows.Next() {
			var (
				kodeSetoran          string
				kodeAnggota          string
				namaAnggota          string
				wilayahRW            string
				namaKategori         string
				estimasiKg           float64
				confidence           float64
				beratAktual          sql.NullFloat64
				statusStr            string
				isManual             bool
				tanpaVerifKedua      bool
				isDuplikat           bool
				phashStr             string
				hashFoto             string
				fotoPath             string
				alasan               string
				version              int
				createdAt            time.Time
				diverifikasiPadaNull sql.NullTime
			)

			if scanErr := rows.Scan(
				&kodeSetoran, &kodeAnggota, &namaAnggota, &wilayahRW, &namaKategori,
				&estimasiKg, &confidence, &beratAktual, &statusStr,
				&isManual, &tanpaVerifKedua, &isDuplikat, &phashStr, &hashFoto,
				&fotoPath, &alasan, &version, &createdAt, &diverifikasiPadaNull,
			); scanErr != nil {
				continue
			}

			namaKategori = NormalizeStandardCategoryName(namaKategori)

			phashDist, _ := strconv.Atoi(phashStr)
			if phashDist == 0 && !isDuplikat {
				phashDist = 20
			}

			shortHash := hashFoto
			if len(shortHash) > 16 {
				shortHash = shortHash[:8] + "..." + shortHash[len(shortHash)-4:]
			}

			switch statusStr {
			case "DIUNGGAH", "DIKLASIFIKASI", "MENUNGGU_VERIFIKASI", "PERLU_PERHATIAN", "GAGAL_KLASIFIKASI":
				prioGroup := "SIAP_TIMBANG"
				if statusStr == "PERLU_PERHATIAN" || statusStr == "GAGAL_KLASIFIKASI" || confidence < 0.70 {
					prioGroup = "PERLU_PERHATIAN"
				} else if isDuplikat {
					prioGroup = "INDIKASI_DUPLIKAT"
				}

				dupRef := ""
				if isDuplikat {
					dupRef = "SET-2026-004"
				}

				loadedQueue = append(loadedQueue, modelpengurus.StaffQueueItem{
					ID:                 kodeSetoran,
					MemberCode:         kodeAnggota,
					MemberName:         namaAnggota,
					SubmittedAt:        createdAt.In(time.Local).Format("15:04 WIB"),
					Category:           namaKategori,
					EstimatedWeightKg:  estimasiKg,
					Confidence:         confidence,
					Status:             prioGroup,
					PriorityGroup:      prioGroup,
					IsDuplicateSuspect: isDuplikat,
					PHashDistance:      phashDist,
					SHA256Short:        shortHash,
					PhotoName:          fotoPath,
					DuplicateRefID:     dupRef,
					Version:            version,
					Notes:              alasan,
					IsManual:           isManual,
				})

			default:
				actualKg := estimasiKg
				if beratAktual.Valid {
					actualKg = beratAktual.Float64
				}
				diffKg := actualKg - estimasiKg
				verifTime := createdAt
				if diverifikasiPadaNull.Valid {
					verifTime = diverifikasiPadaNull.Time
				}
				alasanCopy := alasan

				loadedHistory = append(loadedHistory, riwayat_setoran.ItemRiwayatSetoranPos{
					SetoranID:            kodeSetoran,
					KodeSetoran:          kodeSetoran,
					KodeAnggota:          kodeAnggota,
					NamaAnggota:          namaAnggota,
					KategoriMaterial:     namaKategori,
					EstimasiBeratAIKg:    estimasiKg,
					BeratTimbanganKg:     FloatPtr(actualKg),
					SelisihBeratKg:       FloatPtr(diffKg),
					Status:               common.StatusSetoran(statusStr),
					IsManual:             isManual,
					TanpaVerifikasiKedua: tanpaVerifKedua,
					NamaVerifikator:      "Pak Dedi (Pengurus RW 04)",
					AlasanKeputusan:      &alasanCopy,
					WaktuSetor:           createdAt,
					WaktuVerifikasi:      &verifTime,
				})
			}
		}

		// Urutkan antrean sesuai 3 prioritas: PERLU_PERHATIAN -> INDIKASI_DUPLIKAT -> SIAP_TIMBANG
		if len(loadedQueue) > 0 || len(loadedHistory) > 0 {
			var prio1, prio2, prio3 []modelpengurus.StaffQueueItem
			for _, item := range loadedQueue {
				switch item.PriorityGroup {
				case "PERLU_PERHATIAN":
					prio1 = append(prio1, item)
				case "INDIKASI_DUPLIKAT":
					prio2 = append(prio2, item)
				default:
					prio3 = append(prio3, item)
				}
			}
			sortedQueue := append(prio1, prio2...)
			sortedQueue = append(sortedQueue, prio3...)
			s.Queue = sortedQueue
			s.History = loadedHistory
		}
	}

	// 2. Muat Tiket Koreksi Saldo dari Supabase
	corrRows, err := repository.DB.QueryContext(ctx, `
		SELECT
			ks.kode_koreksi,
			a.kode_anggota,
			p.nama_lengkap,
			COALESCE(st.kode_setoran, 'Tanpa Referensi'),
			ks.delta_kg,
			ks.alasan_pengajuan,
			ks.status,
			ks.created_at,
			ks.diputuskan_pada
		FROM koreksi_saldo ks
		JOIN anggota a ON ks.anggota_id = a.id
		JOIN pengguna p ON a.user_id = p.id
		LEFT JOIN setoran st ON ks.setoran_id = st.id
		ORDER BY ks.created_at DESC
	`)
	if err == nil {
		defer corrRows.Close()
		var loadedCorr []modelpengurus.BalanceCorrectionRequest
		for corrRows.Next() {
			var (
				kodeKoreksi string
				kodeAnggota string
				namaAnggota string
				kodeSetoran string
				deltaKg     float64
				alasan      string
				statusRaw   string
				createdAt   time.Time
				decidedAt   sql.NullTime
			)
			if scanErr := corrRows.Scan(
				&kodeKoreksi, &kodeAnggota, &namaAnggota, &kodeSetoran,
				&deltaKg, &alasan, &statusRaw, &createdAt, &decidedAt,
			); scanErr != nil {
				continue
			}

			uiStatus := "Diajukan"
			approvedBy := ""
			approvedAt := ""
			switch strings.ToUpper(statusRaw) {
			case "DISETUJUI":
				uiStatus = "Disetujui"
				approvedBy = "Superadmin: Tim Pengelola Kelurahan"
				if decidedAt.Valid {
					approvedAt = decidedAt.Time.In(time.Local).Format("02 Jan 2006 • 15:04 WIB")
				}
			case "DITOLAK":
				uiStatus = "Ditolak"
				approvedBy = "Superadmin: Tim Pengelola Kelurahan"
				if decidedAt.Valid {
					approvedAt = decidedAt.Time.In(time.Local).Format("02 Jan 2006 • 15:04 WIB")
				}
			}

			loadedCorr = append(loadedCorr, modelpengurus.BalanceCorrectionRequest{
				ID:          kodeKoreksi,
				MemberCode:  kodeAnggota,
				MemberName:  namaAnggota,
				DepositRef:  kodeSetoran,
				DeltaKg:     deltaKg,
				Reason:      alasan,
				SubmittedBy: "Pengurus: Pak Dedi",
				SubmittedAt: createdAt.In(time.Local).Format("02 Jan 2006 • 15:04 WIB"),
				Status:      uiStatus,
				ApprovedBy:  approvedBy,
				ApprovedAt:  approvedAt,
			})
		}
		if len(loadedCorr) > 0 {
			s.Corrections = loadedCorr
		}
	}

	// 3. Muat Daftar Anggota Pos RW dari Supabase menggunakan rumus saldo seragam ComputeSyncedBalance
	memRows, err := repository.DB.QueryContext(ctx, `
		SELECT
			a.id::text,
			p.id::text,
			a.kode_anggota,
			p.nama_lengkap,
			p.username,
			a.status_aktif,
			a.created_at,
			(SELECT COALESCE(SUM(m.delta_kg), 0) FROM mutasi_saldo m WHERE m.anggota_id = a.id) AS mutasi_sum,
			(SELECT COUNT(*) FROM setoran st WHERE st.anggota_id = a.id AND st.status IN ('DIKONFIRMASI', 'DIKOREKSI')) AS tx_count,
			(SELECT MAX(st.created_at) FROM setoran st WHERE st.anggota_id = a.id) AS last_tx
		FROM anggota a
		JOIN pengguna p ON a.user_id = p.id
		ORDER BY a.kode_anggota ASC
	`)
	if err == nil {
		defer memRows.Close()
		var loadedMembers []daftar_anggota.ItemAnggotaPos
		for memRows.Next() {
			var (
				anggotaUUID string
				userUUID    string
				kodeAnggota string
				namaLengkap string
				username    string
				statusAktif bool
				createdAt   time.Time
				mutasiSum   float64
				txCount     int
				lastTxNull  sql.NullTime
			)
			if scanErr := memRows.Scan(
				&anggotaUUID, &userUUID, &kodeAnggota, &namaLengkap,
				&username, &statusAktif, &createdAt, &mutasiSum, &txCount, &lastTxNull,
			); scanErr != nil {
				continue
			}

			totalSaldo := ComputeSyncedBalance(kodeAnggota, mutasiSum)
			lastTime := createdAt
			if lastTxNull.Valid {
				lastTime = lastTxNull.Time
			}

			loadedMembers = append(loadedMembers, daftar_anggota.ItemAnggotaPos{
				AnggotaID:            anggotaUUID,
				UserID:               userUUID,
				BankSampahID:         "POS-RW04-MELATI",
				KodeAnggota:          kodeAnggota,
				NamaLengkap:          namaLengkap,
				Username:             username,
				SaldoTerkonfirmasiKg: totalSaldo,
				TotalSetoranSelesai:  txCount,
				SetoranTerakhirPada:  &lastTime,
				StatusAktif:          statusAktif,
				TerdaftarPada:        createdAt,
			})
		}
		if len(loadedMembers) > 0 {
			s.Members = loadedMembers
		}
	}

	log.Printf("[SUPABASE SYNC] PosStore tersinkronisasi dari Supabase PostgreSQL (%d antrean, %d riwayat, %d koreksi, %d anggota)",
		len(s.Queue), len(s.History), len(s.Corrections), len(s.Members))
}

// PersistVerificationToSupabase menyimpan keputusan meja timbang, mutasi_saldo append-only, dan log_audit ke Supabase
func PersistVerificationToSupabase(
	depositCode string,
	status string,
	finalCategory string,
	finalWeightKg float64,
	secondaryCategory string,
	secondaryWeightKg float64,
	reason string,
	newVersion int,
) {
	if repository.DB == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	tx, err := repository.DB.BeginTx(ctx, nil)
	if err != nil {
		log.Printf("[SUPABASE] Gagal memulai transaksi verifikasi: %v", err)
		return
	}
	defer tx.Rollback()

	normalizedCat := NormalizeStandardCategoryName(finalCategory)

	var setoranUUID, anggotaUUID, bankSampahUUID string
	err = tx.QueryRowContext(ctx, `
		UPDATE setoran
		SET status = $1,
		    berat_aktual_kg = $2,
		    alasan_keputusan = $3,
		    diverifikasi_oleh = $4,
		    diverifikasi_pada = NOW(),
		    version = $5,
		    kategori_id = COALESCE((SELECT id FROM kategori WHERE LOWER(nama) = LOWER($6) OR LOWER(kode_ai) = LOWER($6) LIMIT 1), kategori_id),
		    updated_at = NOW()
		WHERE kode_setoran = $7
		RETURNING id, anggota_id, bank_sampah_id
	`, status, finalWeightKg, reason, DefaultPengurusUserUUID, newVersion, normalizedCat, depositCode).Scan(
		&setoranUUID, &anggotaUUID, &bankSampahUUID,
	)
	if err != nil {
		log.Printf("[SUPABASE] Gagal update setoran %s: %v", depositCode, err)
		return
	}

	// Jika ada pecah baris material campur (setoran_baris)
	if secondaryWeightKg > 0 && strings.TrimSpace(secondaryCategory) != "" {
		normSecCat := NormalizeStandardCategoryName(secondaryCategory)
		_, _ = tx.ExecContext(ctx, `
			INSERT INTO setoran_baris (setoran_id, kategori_id, berat_kg, catatan)
			VALUES (
				$1,
				COALESCE((SELECT id FROM kategori WHERE LOWER(nama) = LOWER($2) OR LOWER(kode_ai) = LOWER($2) LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
				$3,
				$4
			)
		`, setoranUUID, normSecCat, secondaryWeightKg, reason)
	}

	// Jika dikonfirmasi atau dikoreksi dengan berat > 0, catat ke tabel append-only mutasi_saldo
	if finalWeightKg > 0 && (status == "DIKONFIRMASI" || status == "DIKOREKSI") {
		jenisMutasi := "SETORAN_TERKONFIRMASI"
		if status == "DIKOREKSI" {
			jenisMutasi = "SETORAN_DIKOREKSI"
		}
		kodeMutasi := fmt.Sprintf("LDG-%s", strings.TrimPrefix(depositCode, "SET-"))
		_, _ = tx.ExecContext(ctx, `
			INSERT INTO mutasi_saldo (
				kode_mutasi, anggota_id, bank_sampah_id, setoran_id,
				jenis_mutasi, delta_kg, diverifikasi_oleh, catatan_audit
			) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
			ON CONFLICT (setoran_id) DO NOTHING
		`, kodeMutasi, anggotaUUID, bankSampahUUID, setoranUUID, jenisMutasi, finalWeightKg, DefaultPengurusUserUUID, reason)
	}

	// Catat ke log_audit global menggunakan json.Marshal aman
	afterJSON := marshalAuditJSON(map[string]interface{}{
		"status":          status,
		"berat_aktual_kg": finalWeightKg,
		"kategori":        normalizedCat,
	})
	_, _ = tx.ExecContext(ctx, `
		INSERT INTO log_audit (
			pelaku_id, pelaku_role, bank_sampah_id, aksi,
			entitas_target, entitas_id, nilai_sesudah, alasan, ip_address
		) VALUES (
			$1, 'pengurus', $2, 'VERIFIKASI_TIMBANGAN_FISIK',
			'setoran', $3, $4::jsonb, $5, '127.0.0.1'
		)
	`, DefaultPengurusUserUUID, bankSampahUUID, depositCode, afterJSON, reason)

	if err := tx.Commit(); err != nil {
		log.Printf("[SUPABASE] Gagal commit verifikasi %s: %v", depositCode, err)
	} else {
		log.Printf("[SUPABASE] Keputusan meja timbang %s (%s, %.1f kg) tersimpan ke Supabase", depositCode, status, finalWeightKg)
	}
}

// PersistManualDepositToSupabase menyimpan input setoran manual warga lansia ke Supabase
func PersistManualDepositToSupabase(
	kodeSetoran string,
	kodeAnggota string,
	namaKategori string,
	beratKg float64,
	jadwalSesi string,
	catatan string,
	idempotencyKey string,
	tanpaVerifikasiKedua bool,
) {
	if repository.DB == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	if strings.TrimSpace(idempotencyKey) == "" {
		idempotencyKey = fmt.Sprintf("IDEMP-%s-%d", kodeSetoran, time.Now().UnixNano())
	}

	normCat := NormalizeStandardCategoryName(namaKategori)
	cleanAnggota := strings.Fields(strings.TrimSpace(kodeAnggota))[0]

	_, err := repository.DB.ExecContext(ctx, `
		INSERT INTO setoran (
			kode_setoran, anggota_id, bank_sampah_id, kategori_id, jadwal_sesi,
			foto_path, hash_foto, phash_foto, idempotency_key, prediksi_kategori_id,
			estimasi_berat_kg, skor_kepercayaan, status, is_manual, tanpa_verifikasi_kedua,
			is_duplikat_flag, alasan_keputusan, version
		) VALUES (
			$1,
			COALESCE((SELECT id FROM anggota WHERE kode_anggota = $2 LIMIT 1), '33333333-3333-4333-8333-333333333303'),
			$3,
			COALESCE((SELECT id FROM kategori WHERE LOWER(nama) = LOWER($4) OR LOWER(kode_ai) = LOWER($4) LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
			$5,
			'tanpa_foto_hp.manual', 'MANUAL-POS-RW04', '99', $6,
			COALESCE((SELECT id FROM kategori WHERE LOWER(nama) = LOWER($4) OR LOWER(kode_ai) = LOWER($4) LIMIT 1), (SELECT id FROM kategori LIMIT 1)),
			$7, 1.0000, 'MENUNGGU_VERIFIKASI', TRUE, $8,
			FALSE, $9, 1
		)
		ON CONFLICT (kode_setoran) DO NOTHING
	`, kodeSetoran, cleanAnggota, DefaultPosBankSampahUUID, normCat, jadwalSesi,
		idempotencyKey, beratKg, tanpaVerifikasiKedua, catatan)
	if err != nil {
		log.Printf("[SUPABASE] Gagal menyimpan setoran manual %s: %v", kodeSetoran, err)
		return
	}

	afterJSON := marshalAuditJSON(map[string]interface{}{
		"berat_kg":               beratKg,
		"kategori":               normCat,
		"tanpa_verifikasi_kedua": tanpaVerifikasiKedua,
	})
	_, _ = repository.DB.ExecContext(ctx, `
		INSERT INTO log_audit (
			pelaku_id, pelaku_role, bank_sampah_id, aksi,
			entitas_target, entitas_id, nilai_sesudah, alasan, ip_address
		) VALUES (
			$1, 'pengurus', $2, 'INPUT_SETORAN_MANUAL',
			'setoran', $3, $4::jsonb, $5, '127.0.0.1'
		)
	`, DefaultPengurusUserUUID, DefaultPosBankSampahUUID, kodeSetoran, afterJSON, catatan)
	log.Printf("[SUPABASE] Setoran manual %s (%.1f kg) tersimpan ke Supabase", kodeSetoran, beratKg)
}

// PersistCorrectionToSupabase menyimpan tiket pengajuan koreksi saldo dua orang ke Supabase
func PersistCorrectionToSupabase(
	kodeKoreksi string,
	kodeAnggota string,
	kodeSetoranRef string,
	deltaKg float64,
	reason string,
) {
	if repository.DB == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	cleanCode := strings.Fields(strings.TrimSpace(kodeAnggota))[0]
	_, err := repository.DB.ExecContext(ctx, `
		INSERT INTO koreksi_saldo (
			kode_koreksi, anggota_id, bank_sampah_id, setoran_id,
			delta_kg, alasan_pengajuan, pengaju_id, status
		) VALUES (
			$1,
			COALESCE((SELECT id FROM anggota WHERE kode_anggota = $2 LIMIT 1), '33333333-3333-4333-8333-333333333301'),
			$3,
			(SELECT id FROM setoran WHERE kode_setoran = $4 LIMIT 1),
			$5, $6, $7, 'DIAJUKAN'
		)
		ON CONFLICT (kode_koreksi) DO NOTHING
	`, kodeKoreksi, cleanCode, DefaultPosBankSampahUUID, kodeSetoranRef, deltaKg, reason, DefaultPengurusUserUUID)
	if err != nil {
		log.Printf("[SUPABASE] Gagal menyimpan tiket koreksi %s: %v", kodeKoreksi, err)
		return
	}

	afterJSON := marshalAuditJSON(map[string]interface{}{
		"status":   "DIAJUKAN",
		"delta_kg": deltaKg,
	})
	_, _ = repository.DB.ExecContext(ctx, `
		INSERT INTO log_audit (
			pelaku_id, pelaku_role, bank_sampah_id, aksi,
			entitas_target, entitas_id, nilai_sesudah, alasan, ip_address
		) VALUES (
			$1, 'pengurus', $2, 'AJUKAN_KOREKSI_SALDO',
			'koreksi_saldo', $3, $4::jsonb, $5, '127.0.0.1'
		)
	`, DefaultPengurusUserUUID, DefaultPosBankSampahUUID, kodeKoreksi, afterJSON, reason)
	log.Printf("[SUPABASE] Tiket koreksi %s (%.1f kg) tersimpan ke Supabase", kodeKoreksi, deltaKg)
}

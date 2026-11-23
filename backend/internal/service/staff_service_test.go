package service

import (
	"strings"
	"testing"

	"bankami/backend/internal/model/common"
	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/laporan_bulanan"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	"bankami/backend/internal/model/pengurus/setoran_manual"
)

func TestStaffService_Dashboard(t *testing.T) {
	svc := NewStaffService()
	dash, err := svc.GetDashboard("POS-RW04-MELATI")
	if err != nil {
		t.Fatalf("GetDashboard gagal: %v", err)
	}
	if dash.MetrikAntrean.TotalMenunggu != 4 {
		t.Errorf("Ekspektasi 4 antrean menunggu, didapat %d", dash.MetrikAntrean.TotalMenunggu)
	}
	if dash.MetrikAntrean.JumlahPerluPerhatian != 1 {
		t.Errorf("Ekspektasi 1 perlu perhatian, didapat %d", dash.MetrikAntrean.JumlahPerluPerhatian)
	}
	if dash.MetrikAntrean.JumlahIndikasiDuplikat != 1 {
		t.Errorf("Ekspektasi 1 indikasi duplikat, didapat %d", dash.MetrikAntrean.JumlahIndikasiDuplikat)
	}
	if !dash.StatusLayananAI.IsAvailable {
		t.Errorf("Ekspektasi status layanan AI aktif")
	}
}

func TestStaffService_QueueAndPriorities(t *testing.T) {
	svc := NewStaffService()
	queue, err := svc.GetQueue("POS-RW04-MELATI")
	if err != nil {
		t.Fatalf("GetQueue gagal: %v", err)
	}
	if len(queue) != 4 {
		t.Fatalf("Ekspektasi panjang antrean 4, didapat %d", len(queue))
	}
	// Periksa urutan prioritas FR-30
	if queue[0].PriorityGroup != "PERLU_PERHATIAN" {
		t.Errorf("Antrean pertama harus PERLU_PERHATIAN, didapat: %s", queue[0].PriorityGroup)
	}
	if queue[1].PriorityGroup != "INDIKASI_DUPLIKAT" {
		t.Errorf("Antrean kedua harus INDIKASI_DUPLIKAT, didapat: %s", queue[1].PriorityGroup)
	}
}

func TestStaffService_ProcessDecision_ValidationRules(t *testing.T) {
	svc := NewStaffService()

	// 1. Uji FR-35: Kunci konfirmasi pada setoran indikasi duplikat
	_, err := svc.ProcessDecision("SET-2026-016", pengurus.DecisionPayload{
		Action:   "KONFIRMASI",
		WeightKg: 1.0,
		Category: "Kaleng Logam / Aluminium",
		Version:  1,
	})
	if err == nil || !strings.Contains(err.Error(), "duplikat") {
		t.Errorf("Harus menolak konfirmasi langsung pada item duplikat (FR-35), err: %v", err)
	}

	// 2. Uji FR-32: Koreksi tanpa alasan minimal 10 karakter harus ditolak
	_, err = svc.ProcessDecision("SET-2026-014", pengurus.DecisionPayload{
		Action:   "KOREKSI",
		WeightKg: 2.5,
		Category: "Kertas & Kardus",
		Reason:   "pendek", // < 10 karakter
		Version:  1,
	})
	if err == nil || !strings.Contains(err.Error(), "minimal 10 karakter") {
		t.Errorf("Harus menolak koreksi dengan alasan < 10 karakter (FR-32), err: %v", err)
	}

	// 3. Uji OCC: Version mismatch harus ditolak
	_, err = svc.ProcessDecision("SET-2026-014", pengurus.DecisionPayload{
		Action:   "KOREKSI",
		WeightKg: 2.5,
		Category: "Kertas & Kardus",
		Reason:   "Kardus lembap terkena gerimis teras",
		Version:  99, // mismatch
	})
	if err == nil || !strings.Contains(err.Error(), "konflik versi data") {
		t.Errorf("Harus menolak keputusan dengan version mismatch (OCC), err: %v", err)
	}

	// 4. Sukses keputusan Koreksi dengan alasan valid
	updated, err := svc.ProcessDecision("SET-2026-014", pengurus.DecisionPayload{
		Action:   "KOREKSI",
		WeightKg: 2.8,
		Category: "Kertas & Kardus",
		Reason:   "Pengurangan tara tali rafia dan kardus lembap 0.3 kg",
		Version:  1,
	})
	if err != nil {
		t.Fatalf("Keputusan koreksi valid gagal: %v", err)
	}
	if updated.Status != string(common.StatusDikoreksi) {
		t.Errorf("Ekspektasi status DIKOREKSI, didapat: %s", updated.Status)
	}
	if updated.EstimatedWeightKg != 2.8 {
		t.Errorf("Ekspektasi berat terkoreksi 2.8, didapat: %f", updated.EstimatedWeightKg)
	}
}

func TestStaffService_CreateManualDeposit_FR34_FR82(t *testing.T) {
	svc := NewStaffService()

	req := setoran_manual.InputSetoranManualRequest{
		BankSampahID:           "POS-RW04-MELATI",
		PengurusPencatatID:     "Pak Dedi",
		AnggotaID:              "ANG-099",
		KategoriID:             "Kertas & Kardus",
		BeratTimbanganKg:       3.5,
		IdempotencyKey:         "IDEMP-MANUAL-TEST-001",
		JumlahPengurusAktifPos: 1, // 1 pengurus -> FR-82 aktif
	}

	res, err := svc.CreateManualDeposit(req)
	if err != nil {
		t.Fatalf("CreateManualDeposit gagal: %v", err)
	}
	if !res.IsManual {
		t.Errorf("Ekspektasi is_manual=true")
	}
	if !res.TanpaVerifikasiKedua {
		t.Errorf("Ekspektasi tanpa_verifikasi_kedua=true sesuai FR-82")
	}

	// Pastikan masuk ke antrean
	queue, _ := svc.GetQueue("POS-RW04-MELATI")
	var found bool
	for _, q := range queue {
		if q.ID == res.SetoranID {
			found = true
			if !q.IsManual {
				t.Errorf("Item antrean harus bertanda is_manual=true")
			}
			break
		}
	}
	if !found {
		t.Errorf("Setoran manual tidak ditemukan di antrean aktif")
	}
}

func TestStaffService_Corrections_FR41_FR42(t *testing.T) {
	svc := NewStaffService()

	// 1. Alasan kurang dari 10 karakter harus ditolak
	_, err := svc.CreateCorrection(pengurus.BalanceCorrectionRequest{
		MemberCode: "ANG-041",
		DeltaKg:    +0.5,
		Reason:     "salah",
	})
	if err == nil {
		t.Errorf("Pengajuan koreksi alasan pendek harus ditolak")
	}

	// 2. Pengajuan valid
	created, err := svc.CreateCorrection(pengurus.BalanceCorrectionRequest{
		MemberCode: "ANG-041",
		MemberName: "Bu Sari",
		DepositRef: "SET-2026-012",
		DeltaKg:    -0.2,
		Reason:     "Koreksi selisih timbangan duduk akibat tara kantong kresek",
	})
	if err != nil {
		t.Fatalf("CreateCorrection valid gagal: %v", err)
	}
	if created.Status != "Diajukan" {
		t.Errorf("Status awal harus Diajukan (menunggu Superadmin FR-42), didapat: %s", created.Status)
	}
}

func TestStaffService_MembersAndReports_FR80(t *testing.T) {
	svc := NewStaffService()

	// Test Members
	members, err := svc.GetMembers(daftar_anggota.PencarianAnggotaPosFilter{})
	if err != nil {
		t.Fatalf("GetMembers gagal: %v", err)
	}
	if len(members) < 4 {
		t.Errorf("Ekspektasi minimal 4 anggota, didapat: %d", len(members))
	}

	// Test History
	history, err := svc.GetHistory(riwayat_setoran.FilterRiwayatSetoranPos{})
	if err != nil {
		t.Fatalf("GetHistory gagal: %v", err)
	}
	if len(history) < 2 {
		t.Errorf("Ekspektasi minimal 2 riwayat, didapat: %d", len(history))
	}

	// Test Monthly Report & CSV Export
	csvBytes, err := svc.ExportReportCSV(laporan_bulanan.ParameterLaporanBulananPos{
		BankSampahID: "POS-RW04-MELATI",
		Bulan:        11,
		Tahun:        2026,
		Format:       laporan_bulanan.FormatCSV,
	})
	if err != nil {
		t.Fatalf("ExportReportCSV gagal: %v", err)
	}
	csvStr := string(csvBytes)
	if !strings.Contains(csvStr, "BANKAMI LAPORAN BULANAN POS BANK SAMPAH") {
		t.Errorf("CSV tidak memuat header resmi: %s", csvStr)
	}
	if !strings.Contains(csvStr, "Kode_Mutasi") {
		t.Errorf("CSV tidak memuat kolom Kode_Mutasi")
	}
}

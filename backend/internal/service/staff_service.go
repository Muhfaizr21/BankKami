package service

import (
	"bankami/backend/internal/model/pengurus"
	"bankami/backend/internal/model/pengurus/daftar_anggota"
	"bankami/backend/internal/model/pengurus/laporan_bulanan"
	"bankami/backend/internal/model/pengurus/ringkasan_pos"
	"bankami/backend/internal/model/pengurus/riwayat_setoran"
	"bankami/backend/internal/model/pengurus/setoran_manual"
	servicepengurus "bankami/backend/internal/service/pengurus"
	svcantrean "bankami/backend/internal/service/pengurus/antrean_verifikasi"
	svcanggota "bankami/backend/internal/service/pengurus/daftar_anggota"
	svckoreksi "bankami/backend/internal/service/pengurus/koreksi_saldo"
	svclaporan "bankami/backend/internal/service/pengurus/laporan_bulanan"
	svcringkasan "bankami/backend/internal/service/pengurus/ringkasan_pos"
	svcriwayat "bankami/backend/internal/service/pengurus/riwayat_setoran"
	svcmanual "bankami/backend/internal/service/pengurus/setoran_manual"
)

// StaffService adalah facade kontrak bisnis Role Pengurus yang mendelegasikan operasi ke 7 sub-service fitur
// Menerapkan SOLID: Single Responsibility, Interface Segregation, & Dependency Inversion.
type StaffService interface {
	GetDashboard(posID string) (*ringkasan_pos.RingkasanOperasionalPos, error)
	GetQueue(posID string) ([]pengurus.StaffQueueItem, error)
	ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error)
	CreateManualDeposit(req setoran_manual.InputSetoranManualRequest) (*setoran_manual.SetoranManualResponse, error)
	GetHistory(filter riwayat_setoran.FilterRiwayatSetoranPos) ([]riwayat_setoran.ItemRiwayatSetoranPos, error)
	GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error)
	CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error)
	GetMembers(filter daftar_anggota.PencarianAnggotaPosFilter) ([]daftar_anggota.ItemAnggotaPos, error)
	GetMonthlyReport(params laporan_bulanan.ParameterLaporanBulananPos) (*laporan_bulanan.LaporanBulananPosData, error)
	ExportReportCSV(params laporan_bulanan.ParameterLaporanBulananPos) ([]byte, error)
}

type staffServiceFacade struct {
	ringkasanSvc svcringkasan.DashboardPosService
	antreanSvc   svcantrean.VerifikasiSetoranService
	manualSvc    svcmanual.InputManualService
	riwayatSvc   svcriwayat.ArsipSetoranPosService
	koreksiSvc   svckoreksi.PengajuanKoreksiService
	anggotaSvc   svcanggota.AnggotaPosService
	laporanSvc   svclaporan.EksporLaporanPosService
}

// NewStaffService menginisialisasi StaffService dengan PosStore mandiri yang terhubung ke seluruh 7 sub-fitur
func NewStaffService() StaffService {
	return NewStaffServiceWithStore(servicepengurus.NewPosStore())
}

// NewStaffServiceWithStore menginisialisasi StaffService menggunakan shared PosStore tertentu
func NewStaffServiceWithStore(store *servicepengurus.PosStore) StaffService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &staffServiceFacade{
		ringkasanSvc: svcringkasan.NewDashboardPosService(store),
		antreanSvc:   svcantrean.NewVerifikasiSetoranService(store),
		manualSvc:    svcmanual.NewInputManualService(store),
		riwayatSvc:   svcriwayat.NewArsipSetoranPosService(store),
		koreksiSvc:   svckoreksi.NewPengajuanKoreksiService(store),
		anggotaSvc:   svcanggota.NewAnggotaPosService(store),
		laporanSvc:   svclaporan.NewEksporLaporanPosService(store),
	}
}

func (f *staffServiceFacade) GetDashboard(posID string) (*ringkasan_pos.RingkasanOperasionalPos, error) {
	return f.ringkasanSvc.GetRingkasanOperasional(posID)
}

func (f *staffServiceFacade) GetQueue(posID string) ([]pengurus.StaffQueueItem, error) {
	return f.antreanSvc.GetDaftarAntrean(posID)
}

func (f *staffServiceFacade) ProcessDecision(depositID string, payload pengurus.DecisionPayload) (*pengurus.StaffQueueItem, error) {
	return f.antreanSvc.ProsesKeputusanMejaTimbang(depositID, payload)
}

func (f *staffServiceFacade) CreateManualDeposit(req setoran_manual.InputSetoranManualRequest) (*setoran_manual.SetoranManualResponse, error) {
	return f.manualSvc.CatatSetoranManual(req)
}

func (f *staffServiceFacade) GetHistory(filter riwayat_setoran.FilterRiwayatSetoranPos) ([]riwayat_setoran.ItemRiwayatSetoranPos, error) {
	return f.riwayatSvc.GetDaftarRiwayat(filter)
}

func (f *staffServiceFacade) GetCorrections(posID string) ([]pengurus.BalanceCorrectionRequest, error) {
	return f.koreksiSvc.GetDaftarPengajuan(posID)
}

func (f *staffServiceFacade) CreateCorrection(req pengurus.BalanceCorrectionRequest) (*pengurus.BalanceCorrectionRequest, error) {
	return f.koreksiSvc.AjukanKoreksiBaru(req)
}

func (f *staffServiceFacade) GetMembers(filter daftar_anggota.PencarianAnggotaPosFilter) ([]daftar_anggota.ItemAnggotaPos, error) {
	return f.anggotaSvc.GetDaftarAnggota(filter)
}

func (f *staffServiceFacade) GetMonthlyReport(params laporan_bulanan.ParameterLaporanBulananPos) (*laporan_bulanan.LaporanBulananPosData, error) {
	return f.laporanSvc.GetLaporanBulanan(params)
}

func (f *staffServiceFacade) ExportReportCSV(params laporan_bulanan.ParameterLaporanBulananPos) ([]byte, error) {
	return f.laporanSvc.ExportCSV(params)
}

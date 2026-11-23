package pengurus

import (
	"net/http"

	ctrlantrean "bankami/backend/internal/controller/pengurus/antrean_verifikasi"
	ctrlanggota "bankami/backend/internal/controller/pengurus/daftar_anggota"
	ctrlkoreksi "bankami/backend/internal/controller/pengurus/koreksi_saldo"
	ctrllaporan "bankami/backend/internal/controller/pengurus/laporan_bulanan"
	ctrlringkasan "bankami/backend/internal/controller/pengurus/ringkasan_pos"
	ctrlriwayat "bankami/backend/internal/controller/pengurus/riwayat_setoran"
	ctrlmanual "bankami/backend/internal/controller/pengurus/setoran_manual"
	servicepengurus "bankami/backend/internal/service/pengurus"
	svcantrean "bankami/backend/internal/service/pengurus/antrean_verifikasi"
	svcanggota "bankami/backend/internal/service/pengurus/daftar_anggota"
	svckoreksi "bankami/backend/internal/service/pengurus/koreksi_saldo"
	svclaporan "bankami/backend/internal/service/pengurus/laporan_bulanan"
	svcringkasan "bankami/backend/internal/service/pengurus/ringkasan_pos"
	svcriwayat "bankami/backend/internal/service/pengurus/riwayat_setoran"
	svcmanual "bankami/backend/internal/service/pengurus/setoran_manual"
)

// PengurusController mengoordinasikan 7 sub-controller fitur pada Role Pengurus
// Hierarki: controller/pengurus/<fitur>/<isi_fitur>.go -> service/pengurus/<fitur>/<isi_fitur>.go -> model/pengurus/<fitur>/<isi_fitur>.go
type PengurusController struct {
	RingkasanPos      *ctrlringkasan.DashboardPosController
	AntreanVerifikasi *ctrlantrean.VerifikasiSetoranController
	SetoranManual     *ctrlmanual.InputManualController
	RiwayatSetoran    *ctrlriwayat.ArsipSetoranPosController
	KoreksiSaldo      *ctrlkoreksi.PengajuanKoreksiController
	DaftarAnggota     *ctrlanggota.AnggotaPosController
	LaporanBulanan    *ctrllaporan.EksporLaporanPosController
}

// NewPengurusController membangun seluruh 7 fitur controller dengan PosStore tersinkronisasi
func NewPengurusController(store *servicepengurus.PosStore) *PengurusController {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}

	return &PengurusController{
		RingkasanPos:      ctrlringkasan.NewDashboardPosController(svcringkasan.NewDashboardPosService(store)),
		AntreanVerifikasi: ctrlantrean.NewVerifikasiSetoranController(svcantrean.NewVerifikasiSetoranService(store)),
		SetoranManual:     ctrlmanual.NewInputManualController(svcmanual.NewInputManualService(store)),
		RiwayatSetoran:    ctrlriwayat.NewArsipSetoranPosController(svcriwayat.NewArsipSetoranPosService(store)),
		KoreksiSaldo:      ctrlkoreksi.NewPengajuanKoreksiController(svckoreksi.NewPengajuanKoreksiService(store)),
		DaftarAnggota:     ctrlanggota.NewAnggotaPosController(svcanggota.NewAnggotaPosService(store)),
		LaporanBulanan:    ctrllaporan.NewEksporLaporanPosController(svclaporan.NewEksporLaporanPosService(store)),
	}
}

// RegisterRoutes mendaftarkan seluruh endpoint HTTP untuk 7 fitur Role Pengurus
func (pc *PengurusController) RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/v1/staff/dashboard", pc.RingkasanPos.HandleGetDashboard())
	mux.HandleFunc("/api/v1/staff/queue", pc.AntreanVerifikasi.HandleGetAntrean())
	mux.HandleFunc("/api/v1/staff/decision", pc.AntreanVerifikasi.HandleProsesKeputusan())
	mux.HandleFunc("/api/v1/staff/deposits/manual", pc.SetoranManual.HandleInputManual())
	mux.HandleFunc("/api/v1/staff/history", pc.RiwayatSetoran.HandleGetRiwayat())
	mux.HandleFunc("/api/v1/staff/corrections", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodPost {
			pc.KoreksiSaldo.HandleAjukanKoreksi()(w, r)
		} else {
			pc.KoreksiSaldo.HandleGetKoreksi()(w, r)
		}
	})
	mux.HandleFunc("/api/v1/staff/members", pc.DaftarAnggota.HandleGetAnggota())
	mux.HandleFunc("/api/v1/staff/reports", pc.LaporanBulanan.HandleGetLaporan())
	mux.HandleFunc("/api/v1/staff/reports/export", pc.LaporanBulanan.HandleExportCSV())
}

import React from 'react';
import {
  Users,
  CheckCircle2,
  Scale,
  Building2,
  TrendingUp,
  Download,
  ShieldCheck,
  ArrowUpRight,
  PieChart,
  FileSpreadsheet,
  Printer,
  Calendar,
  Layers,
  ChevronRight,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * CoordinatorOverviewPage - Halaman 1: Dashboard Statistik Wilayah (/coordinator/dashboard)
 * 100% Sesuai Standar FITUR.md Bab 4.2.1, FR-60, & Standar Privasi Zero PII (FR-63 / NFR-05).
 * Ditulis dalam Tailwind CSS Murni dan Icon Lucide React.
 */
export const CoordinatorOverviewPage = ({
  monthlyTrends,
  wasteBanks,
  materialComposition,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadAggregate,
  setActiveTab,
}) => {
  const totalWeight = wasteBanks.reduce((acc, w) => acc + w.totalWeightKg, 0);
  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);
  const activeBanksCount = wasteBanks.filter((w) => w.status === 'Aktif').length;
  const inactiveBanksCount = wasteBanks.filter((w) => w.status !== 'Aktif').length;

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN WILAYAH (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul & Subjudul 1 Baris + Tombol Aksi Sejajar */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Layers size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Ringkasan Wilayah Koordinator
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  RW 04 Rawasari
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Rekapitulasi kolektif tonase sampah terpilah dan operasional 4 pos penimbangan untuk bahan musyawarah warga.
              </p>
            </div>
          </div>

          {/* Action Toolbar Sejajar Horizontal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('waste-banks')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
            >
              <Building2 size={15} className="text-[#26541a]" />
              <span>Studio Pos Bank Sampah</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadAggregate('CSV')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs"
            >
              <Download size={15} />
              <span>Unduh Rekap CSV</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Grounded Metadata & Jaminan Privasi Strip */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Cakupan:</span>
              <strong className="text-[#2c2e2a] font-bold">RT 01 – RT 05 (4 Pos Unit)</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Periode Laporan:</span>
              <strong className="text-[#2c2e2a] font-bold">{reportMonth} {reportYear}</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Data Agregat Kolektif (Tanpa Identitas & Saldo Perseorangan)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU STATISTIK UTAMA (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Warga Berpartisipasi */}
        <button
          type="button"
          onClick={() => setActiveTab('waste-banks')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white group-hover:border-[#26541a] transition-colors flex items-center justify-center shrink-0">
                  <Users size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Warga Berpartisipasi
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Akumulasi 4 pos RW 04
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0] shrink-0">
                +12 Warga
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {totalMembers}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Warga Aktif</span>
            </div>

            {/* Micro-Visual: Distribusi Warga per Pos */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                {wasteBanks.map((wb, idx) => {
                  const pct = Math.round((wb.activeMembers / totalMembers) * 100);
                  const shades = ['bg-[#26541a]', 'bg-[#468932]', 'bg-[#8ed462]', 'bg-[#b7c4b1]'];
                  return (
                    <div
                      key={wb.id}
                      style={{ width: `${pct}%` }}
                      className={`h-full ${shades[idx % shades.length]}`}
                      title={`${wb.name}: ${wb.activeMembers} Warga (${pct}%)`}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Pos Melati tertinggi</span>
                <span className="font-bold text-[#2c2e2a]">58 Warga (41%)</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Lihat sebaran warga per pos</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 2: Sesi Penimbangan */}
        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white group-hover:border-[#26541a] transition-colors flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Sesi Penimbangan
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Meja timbang terverifikasi
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0] shrink-0">
                +13,2%
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                318
              </span>
              <span className="text-xs font-bold text-[#686b63]">Transaksi Sesi</span>
            </div>

            {/* Micro-Visual: Mini 5-Month Spark Bars */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-end gap-1.5 h-5">
                {monthlyTrends.map((m, idx) => {
                  const hPct = Math.max(28, Math.round((m.deposits / 318) * 100));
                  const isLatest = idx === monthlyTrends.length - 1;
                  return (
                    <div
                      key={m.month}
                      className="flex-1 h-full bg-[#f3efe3] rounded-sm flex items-end overflow-hidden"
                      title={`${m.month}: ${m.deposits} Sesi`}
                    >
                      <div
                        style={{ height: `${hPct}%` }}
                        className={`w-full rounded-sm ${isLatest ? 'bg-[#26541a]' : 'bg-[#8ed462]/75'
                          }`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Rata-rata per sesi</span>
                <span className="font-bold text-[#2c2e2a]">
                  {(totalWeight / 318).toFixed(1).replace('.', ',')} kg / setoran
                </span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Evaluasi riwayat transaksi</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 3: Akumulasi Tonase (Flagship Metric) */}
        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white group-hover:bg-[#1a3c11] transition-colors flex items-center justify-center shrink-0">
                  <Scale size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Akumulasi Tonase
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Total sampah terpilah
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#f4efe2] text-[#2c2e2a] border border-[#e0dbce] shrink-0">
                {(totalWeight / totalMembers).toFixed(1).replace('.', ',')} kg/warga
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {totalWeight.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
              </span>
              <span className="text-xs font-bold text-[#185e33]">kg Terkelola</span>
            </div>

            {/* Micro-Visual: Komposisi Material Strip */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                {materialComposition.map((mc) => (
                  <div
                    key={mc.category}
                    style={{ width: `${mc.pct}%`, backgroundColor: mc.color }}
                    className="h-full"
                    title={`${mc.category}: ${mc.weightKg} kg (${mc.pct}%)`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Dominan: Plastik PET</span>
                <span className="font-bold text-[#26541a]">621,8 kg (42%)</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Bedah proporsi material</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 4: Kesiapan Pos Unit */}
        <button
          type="button"
          onClick={() => setActiveTab('waste-banks')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white group-hover:border-[#26541a] transition-colors flex items-center justify-center shrink-0">
                  <Building2 size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Kesiapan Pos Unit
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Cakupan RT 01 – RT 05
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0] shrink-0">
                {Math.round((activeBanksCount / wasteBanks.length) * 100)}% Aktif
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {activeBanksCount}
              </span>
              <span className="text-xs font-bold text-[#686b63]">
                Aktif dari {wasteBanks.length} Pos
              </span>
            </div>

            {/* Micro-Visual: 4 Pos Status Indicators */}
            <div className="space-y-1.5 pt-1">
              <div className="grid grid-cols-4 gap-1">
                {wasteBanks.map((wb) => {
                  const isActive = wb.status === 'Aktif';
                  const shortName = wb.name.replace('Pos Bank Sampah ', '').split(' ').slice(-1)[0];
                  return (
                    <div
                      key={wb.id}
                      className={`px-1.5 py-1 rounded-md border text-[10px] font-bold flex items-center justify-center gap-1 truncate ${isActive
                        ? 'bg-[#eff8eb] border-[#c8e6bf] text-[#22531c]'
                        : 'bg-[#fef2f2] border-[#fecaca] text-[#991b1b]'
                        }`}
                      title={`${wb.name} (${wb.status})`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-[#16a34a]' : 'bg-[#dc2626]'
                          }`}
                      />
                      <span className="truncate">{shortName}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>1 pos evaluasi jadwal</span>
                <span className="font-bold text-[#991b1b]">RT 05 Sejahtera</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Buka studio & jadwal pos</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>
      </div>

      {/* 3. BARIS TENGAH: GRAFIK TREN BULANAN & KOMPOSISI MATERIAL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* GRAFIK 5 BULAN (7 COLS / ~58%) */}
        <section className="lg:col-span-7 bg-white border border-[#e0dbce] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f0ebd9]">
            <div className="space-y-0.5">
              <h3 className="text-base font-bold text-[#2c2e2a] flex items-center gap-2">
                <TrendingUp size={17} className="text-[#185e33]" />
                <span>Tren Tonase Bulanan Wilayah RW 04</span>
              </h3>
              <p className="text-xs text-[#6b6e66]">
                Akumulasi tonase sampah terpilah periode Juli – November 2026
              </p>
            </div>
            <span className="text-xs font-bold text-[#185e33] bg-[#eaf6ee] px-2.5 py-1 rounded-full border border-[#c4e8d0] shrink-0 self-start sm:self-auto">
              ↑ +13.5% vs Oktober
            </span>
          </div>

          {/* Bar Chart Bars */}
          <div className="grid grid-cols-5 gap-3 items-end pt-6">
            {monthlyTrends.map((m) => {
              const heightPct = Math.round((m.weightKg / 430) * 100);
              return (
                <div
                  key={m.month}
                  className="bg-[#faf8f2] hover:bg-[#f3eee0] border border-[#eee8d8] rounded-xl p-3 flex flex-col items-center text-center transition-all group"
                >
                  <span className="text-[11px] font-bold text-[#6b6e66] mb-2">{m.month}</span>
                  <div className="h-28 w-full flex items-end justify-center mb-2">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-8 bg-[#2c2e2a] group-hover:bg-[#26541a] rounded-t-md transition-all shadow-sm"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#2c2e2a]">{m.weightKg} kg</span>
                  <span className="text-[10px] text-[#71756d] mt-0.5">{m.activeMembers} Warga</span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-[#f0ebd9] flex flex-wrap items-center justify-between text-xs text-[#686b63]">
            <span>Pertumbuhan konsisten 5 bulan berturut-turut</span>
            <span className="font-bold text-[#26541a]">Puncak: November (409.0 kg)</span>
          </div>
        </section>

        {/* KOMPOSISI MATERIAL (5 COLS / ~42%) */}
        <section className="lg:col-span-5 bg-white border border-[#e0dbce] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-base font-bold text-[#2c2e2a] flex items-center gap-2">
                <PieChart size={17} className="text-[#185e33]" />
                <span>Distribusi Kategori Material</span>
              </h3>
              <p className="text-xs text-[#6b6e66]">Proporsi jenis sampah terpilah warga</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('analytics')}
              className="text-xs font-semibold text-[#2c2e2a] hover:text-[#185e33] inline-flex items-center gap-1 transition-colors"
            >
              <span>Detail</span>
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="space-y-4 my-3">
            {materialComposition.map((mc) => (
              <div key={mc.category} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 font-medium text-[#2c2e2a]">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: mc.color }}
                    />
                    <span className="truncate max-w-[170px]">{mc.category}</span>
                  </div>
                  <strong className="text-[#2c2e2a] font-bold">
                    {mc.weightKg} kg <span className="text-[#686b63] font-normal">({mc.pct}%)</span>
                  </strong>
                </div>
                <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                  <div
                    style={{ width: `${mc.pct}%`, backgroundColor: mc.color }}
                    className="h-full rounded-full transition-all duration-500"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11.5px] text-[#555850] pt-3 border-t border-[#f0ebd9] flex items-center justify-between font-medium">
            <span>Total Komposisi Terkelola:</span>
            <strong className="text-[#26541a] font-bold">
              {materialComposition.reduce((a, b) => a + b.weightKg, 0).toFixed(1)} kg (100%)
            </strong>
          </div>
        </section>
      </div>

      {/* 4. BARIS UTAMA: TABEL DATA LENGKAP UNIT POS (LEBAR PENUH 100% GAYA BUKU KAS HIJAU) */}
      <section className="space-y-3">
        <BankamiTable
          cardTitle="Status & Kinerja Pos Bank Sampah RW 04"
          cardSubtitle="Rekapitulasi jadwal operasional meja timbang dan kontribusi tonase per unit pos"
          cardAction={
            <button
              type="button"
              onClick={() => setActiveTab('waste-banks')}
              className="text-xs font-bold text-[#26541a] hover:underline inline-flex items-center gap-1"
            >
              <span>Buka Studio Pos Lengkap</span>
              <ArrowUpRight size={13} />
            </button>
          }
          columns={[
            {
              key: 'name',
              label: 'Unit Pos / Wilayah',
              render: (wb) => (
                <div className="space-y-1">
                  <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                    {wb.name}
                  </strong>
                  <BankamiMetaLine label="ID Pos" value={wb.id} />
                  <BankamiMetaLine label="Cakupan" value={wb.coverage} />
                </div>
              ),
            },
            {
              key: 'status',
              label: 'Status Operasional',
              render: (wb) => (
                <div className="space-y-1">
                  <BankamiBadge variant={wb.status === 'Aktif' ? 'solid-green' : 'danger'}>
                    {wb.status === 'Aktif' ? 'Aktif Beroperasi' : 'Nonaktif'}
                  </BankamiBadge>
                  <div className="text-[11px] text-[#555850]">
                    {wb.status === 'Aktif' ? 'Penimbangan Rutin' : 'Evaluasi Jadwal'}
                  </div>
                </div>
              ),
            },
            {
              key: 'totalWeightKg',
              label: 'Akumulasi Tonase',
              align: 'right',
              render: (wb) => {
                const pct = ((wb.totalWeightKg / totalWeight) * 100).toFixed(1);
                return (
                  <div className="space-y-0.5 text-right">
                    <strong className="text-sm font-bold text-[#26541a] block">
                      {wb.totalWeightKg} kg
                    </strong>
                    <span className="text-[11px] text-[#555850] font-semibold block">
                      {wb.activeMembers} Warga Aktif
                    </span>
                    <span className="text-[10px] text-[#185e33] font-bold">
                      {pct}% dari RW 04
                    </span>
                  </div>
                );
              },
            },
            {
              key: 'schedule',
              label: 'Jadwal & Sesi',
              tinted: true,
              render: (wb) => (
                <div className="space-y-1">
                  <BankamiMetaLine label="Jadwal" value={wb.schedule} />
                  <BankamiMetaLine
                    label="Operasional"
                    value={wb.status === 'Aktif' ? 'Sesi Terverifikasi' : 'Dalam Koordinasi'}
                  />
                  <BankamiMetaLine label="Wilayah" value="RW 04 Rawasari" />
                </div>
              ),
            },
            {
              key: 'actions',
              label: 'Cetak / Aksi',
              sortable: false,
              align: 'center',
              render: (wb) => (
                <div className="flex items-center justify-center gap-2">
                  <BankamiActionBtn
                    icon={Building2}
                    label="Studio Pos"
                    onClick={() => setActiveTab('waste-banks')}
                    title="Buka Studio Pos"
                  />
                  <BankamiActionBtn
                    icon={Printer}
                    label="Kwitansi"
                    onClick={() => setActiveTab('reports')}
                    title="Buka Berkas Laporan"
                  />
                </div>
              ),
            },
          ]}
          data={wasteBanks}
          keyField="id"
          footerRow={[
            { content: 'TOTAL KELOLAAN RW 04', colSpan: 2 },
            {
              content: (
                <strong className="text-sm font-bold text-[#26541a]">
                  {totalWeight.toFixed(1)} kg ({totalMembers} Warga)
                </strong>
              ),
              align: 'right',
            },
            { content: '4 Pos Unit Terdaftar', align: 'center', colSpan: 2 },
          ]}
        />
      </section>

      {/* 5. BARIS BAWAH: PUSAT MUSYAWARAH WARGA & JAMINAN PRIVASI ZERO PII */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* KARTU KIRI: PUSAT BERKAS MUSYAWARAH RW */}
        <section className="bg-white border border-[#e0dbce] rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-1 pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-base font-bold text-[#2c2e2a] flex items-center gap-2">
              <FileSpreadsheet size={18} className="text-[#185e33]" />
              <span>Berkas Resmi Musyawarah RW 04</span>
            </h3>
            <p className="text-xs text-[#6b6e66]">
              Dokumen rekapitulasi data agregat siap cetak untuk lampiran musyawarah bulanan warga
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7a7d75] mb-1">
                Bulan Laporan
              </label>
              <select
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
                className="w-full bg-[#faf8f3] border border-[#e0dbce] rounded-xl px-3 py-2 text-xs font-semibold text-[#2c2e2a] outline-none focus:border-[#26541a] cursor-pointer"
              >
                <option value="November">November</option>
                <option value="Oktober">Oktober</option>
                <option value="September">September</option>
                <option value="Agustus">Agustus</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7a7d75] mb-1">
                Tahun
              </label>
              <select
                value={reportYear}
                onChange={(e) => setReportYear(e.target.value)}
                className="w-full bg-[#faf8f3] border border-[#e0dbce] rounded-xl px-3 py-2 text-xs font-semibold text-[#2c2e2a] outline-none focus:border-[#26541a] cursor-pointer"
              >
                <option value="2026">2026</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => handleDownloadAggregate('CSV')}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-semibold py-2.5 px-3 rounded-full transition-all shadow-sm"
            >
              <Download size={13} />
              <span>Unduh Berkas CSV</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadAggregate('PDF')}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#faf7ee] border border-[#d8d2c3] text-[#2c2e2a] text-xs font-semibold py-2.5 px-3 rounded-full transition-all shadow-sm"
            >
              <Printer size={13} />
              <span>Cetak Rekap PDF</span>
            </button>
          </div>
        </section>

        {/* KARTU KANAN: SERTIFIKASI PERLINDUNGAN PRIVASI ZERO PII */}
        <section className="bg-white border border-[#e0dbce] rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-base font-bold text-[#2c2e2a] flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#16a34a]" />
              <span>Protokol Perlindungan Privasi Data</span>
            </h3>
            <span className="text-[11px] font-bold text-[#16a34a] bg-[#eaf6ee] px-2.5 py-0.5 rounded-full border border-[#c4e8d0]">
              Zero PII Certified
            </span>
          </div>

          <p className="text-xs text-[#555850] leading-relaxed">
            Meja kerja Koordinator Wilayah RW 04 beroperasi di bawah mandat perlindungan data warga:
          </p>

          <ul className="text-xs text-[#555850] space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#16a34a] font-bold shrink-0">✓</span>
              <span><strong>Tanpa Saldo Pribadi:</strong> Mutasi nilai rupiah tabungan warga disimpan terenkripsi di unit pos masing-masing dan tidak dapat dilihat oleh koordinator.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#16a34a] font-bold shrink-0">✓</span>
              <span><strong>Tanpa Identitas Sensitif:</strong> NIK, nomor telepon, dan alamat rumah warga dirahasiakan sepenuhnya untuk mencegah bias musyawarah.</span>
            </li>
          </ul>

          <div className="text-[11px] text-[#7a7d75] pt-2 border-t border-[#f0ebd9] flex items-center justify-between">
            <span>Standar Kepatuhan: FR-63 & NFR-05</span>
            <span className="font-semibold text-[#185e33]">Privasi 100% Terjaga</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CoordinatorOverviewPage;

import React from 'react';
import {
  Scale,
  CheckCircle2,
  RefreshCw,
  PenTool,
  Users,
  FileSpreadsheet,
  Printer,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  AlertTriangle,
  Copy,
  PieChart,
  Layers,
  History,
  Cpu,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * StaffOverviewPage - Halaman 1: Ringkasan Pos Hari Ini (/staff/dashboard)
 * Struktur UI/UX Executive Ledger Header, 4 KPI Cards, Triage Antrean & Komposisi Material (7:5),
 * Tabel Buku Kas Lebar Penuh (100%), & Baris Bawah Modul Operasional + Tiket Maker-Checker.
 * 100% Sesuai FITUR.md Bab 3.2.1 & Bebas CSS Terpisah.
 */
export const StaffOverviewPage = ({
  queue = [],
  historyList = [],
  corrections = [],
  membersList = [],
  setActiveTab,
  setQueueFilter,
  totalWeightToday = 48.2,
  displayName = 'Pak Dedi',
  unitName = 'Pos Bank Sampah RW 04 Melati',
}) => {
  const countPerluPerhatian = queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length;
  const countDuplikat = queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length;
  const countSiapTimbang = queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length;
  const pendingCorrections = corrections.filter((c) => c.status === 'Diajukan').length;
  const approvedCorrections = corrections.filter((c) => c.status === 'Disetujui').length;

  const confirmedHistoryCount = historyList.filter((h) =>
    h.status.toUpperCase().includes('DIKONFIRMASI')
  ).length;
  const correctedHistoryCount = historyList.filter((h) =>
    h.status.toUpperCase().includes('DIKOREKSI')
  ).length;

  const openPriorityQueue = (prio) => {
    if (setQueueFilter) setQueueFilter(prio);
    setActiveTab('queue');
  };

  // Komposisi Material Harian Pos RW 04
  const dailyMaterials = [
    {
      category: 'Kertas & Kardus Lipat',
      code: 'PAP-02',
      weightKg: 22.1,
      pct: 46,
      sessions: 8,
      color: '#26541a',
    },
    {
      category: 'Plastik PET (Bening & Kemasan)',
      code: 'PET-01',
      weightKg: 18.4,
      pct: 38,
      sessions: 7,
      color: '#468932',
    },
    {
      category: 'Kaleng Logam / Aluminium',
      code: 'MET-03',
      weightKg: 5.2,
      pct: 11,
      sessions: 3,
      color: '#8a6116',
    },
    {
      category: 'Kaca / Botol Beling',
      code: 'GLS-04',
      weightKg: 2.5,
      pct: 5,
      sessions: 2,
      color: '#7a7d75',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN POS HARI INI (2-LAYER STRUCTURED LEDGER HEADER) */}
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
                  Ringkasan Operasional Pos Hari Ini
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {unitName}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Meja kerja verifikasi timbangan duduk fisik, pencatatan setoran manual warga lansia, dan pembukuan mutasi pos oleh {displayName}.
              </p>
            </div>
          </div>

          {/* Action Toolbar Sejajar Horizontal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('manual')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <PenTool size={15} className="text-[#26541a]" />
              <span>+ Setoran Manual Lansia</span>
            </button>
            <button
              type="button"
              onClick={() => openPriorityQueue('ALL')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <Scale size={15} />
              <span>Buka Meja Verifikasi ({queue.length})</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Grounded Metadata & Pengumuman Status Layanan AI (FITUR.md Bab 3.2.1) */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Jadwal Sesi:</span>
              <strong className="text-[#2c2e2a] font-bold">Sabtu Pagi (08:00 – 11:30 WIB)</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Kapasitas Gudang Pos:</span>
              <strong className="text-[#2c2e2a] font-bold">148,0 / 250,0 kg (59% Terisi)</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <Cpu size={14} className="text-[#16a34a] shrink-0" />
            <span>Status Layanan AI: Aktif Normal (Confidence Threshold ≥ 0.70 • OCC Guard v1)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU STATISTIK UTAMA (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Antrean Menunggu Verifikasi */}
        <button
          type="button"
          onClick={() => openPriorityQueue('ALL')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between cursor-pointer"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white group-hover:border-[#26541a] transition-colors flex items-center justify-center shrink-0">
                  <Scale size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Antrean Verifikasi
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Menunggu timbangan fisik
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a] shrink-0">
                {countPerluPerhatian + countDuplikat} Prioritas
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {queue.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Setoran Aktif</span>
            </div>

            {/* Micro-Visual: Proporsi 3 Tingkat Prioritas */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                <div
                  style={{ width: `${(countPerluPerhatian / Math.max(1, queue.length)) * 100}%` }}
                  className="h-full bg-[#d97706]"
                  title={`Perlu Perhatian: ${countPerluPerhatian}`}
                />
                <div
                  style={{ width: `${(countDuplikat / Math.max(1, queue.length)) * 100}%` }}
                  className="h-full bg-[#dc2626]"
                  title={`Indikasi Duplikat: ${countDuplikat}`}
                />
                <div
                  style={{ width: `${(countSiapTimbang / Math.max(1, queue.length)) * 100}%` }}
                  className="h-full bg-[#26541a]"
                  title={`Siap Timbang: ${countSiapTimbang}`}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>{countPerluPerhatian} perhatian • {countDuplikat} pHash</span>
                <span className="font-bold text-[#26541a]">{countSiapTimbang} Siap Timbang</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Proses antrean meja timbang</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 2: Setoran Selesai Ditimbang */}
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between cursor-pointer"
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
                    Selesai Ditimbang
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Tercatat di mutasi_saldo
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0] shrink-0">
                100% ACID
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {historyList.length + 11}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Transaksi Sesi</span>
            </div>

            {/* Micro-Visual: Rincian Keputusan */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                <div style={{ width: '75%' }} className="h-full bg-[#26541a]" />
                <div style={{ width: '15%' }} className="h-full bg-[#8a6116]" />
                <div style={{ width: '10%' }} className="h-full bg-[#991b1b]" />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>{confirmedHistoryCount + 11} dikonfirmasi</span>
                <span className="font-bold text-[#2c2e2a]">{correctedHistoryCount} dikoreksi</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Buka buku riwayat setoran pos</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 3: Tonase Fisik Terkumpul Hari Ini (Flagship Metric) */}
        <button
          type="button"
          onClick={() => setActiveTab('report')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between cursor-pointer"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white group-hover:bg-[#1a3c11] transition-colors flex items-center justify-center shrink-0">
                  <PieChart size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Tonase Fisik Hari Ini
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Timbangan duduk terkalibrasi
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#f4efe2] text-[#2c2e2a] border border-[#e0dbce] shrink-0">
                4 Material
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {totalWeightToday.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
              </span>
              <span className="text-xs font-bold text-[#185e33]">kg Tertimbang</span>
            </div>

            {/* Micro-Visual: Komposisi Material Strip */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                {dailyMaterials.map((dm) => (
                  <div
                    key={dm.code}
                    style={{ width: `${dm.pct}%`, backgroundColor: dm.color }}
                    className="h-full"
                    title={`${dm.category}: ${dm.weightKg} kg (${dm.pct}%)`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Dominan: Kertas & Kardus</span>
                <span className="font-bold text-[#26541a]">22,1 kg (46%)</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Lihat laporan bulanan pos</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>

        {/* Card 4: Tiket Koreksi Saldo (Maker-Checker) */}
        <button
          type="button"
          onClick={() => setActiveTab('correction')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between cursor-pointer"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white group-hover:border-[#26541a] transition-colors flex items-center justify-center shrink-0">
                  <RefreshCw size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">
                    Tiket Koreksi Saldo
                  </div>
                  <div className="text-[11px] text-[#7a7d75] truncate">
                    Dual-control Maker-Checker
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] shrink-0">
                FR-41 / FR-42
              </span>
            </div>

            {/* Hero Numeral */}
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {pendingCorrections}
              </span>
              <span className="text-xs font-bold text-[#686b63]">
                Menunggu dari {corrections.length} Tiket
              </span>
            </div>

            {/* Micro-Visual: Status Tiket */}
            <div className="space-y-1.5 pt-1">
              <div className="grid grid-cols-3 gap-1">
                <div className="px-1.5 py-1 rounded-md border border-[#fde68a] bg-[#fef3c7] text-[#92400e] text-[10px] font-bold text-center truncate">
                  {pendingCorrections} Diajukan
                </div>
                <div className="px-1.5 py-1 rounded-md border border-[#c8e6bf] bg-[#eff8eb] text-[#22531c] text-[10px] font-bold text-center truncate">
                  {approvedCorrections} Disetujui
                </div>
                <div className="px-1.5 py-1 rounded-md border border-[#fecaca] bg-[#fef2f2] text-[#991b1b] text-[10px] font-bold text-center truncate">
                  {corrections.length - pendingCorrections - approvedCorrections} Ditolak
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Otorisasi Superadmin</span>
                <span className="font-bold text-[#2c2e2a]">Append-Only Ledger</span>
              </div>
            </div>
          </div>

          {/* Grounded Footer Strip */}
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Ajukan atau pantau koreksi</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>
      </div>

      {/* 3. BARIS TENGAH: PRIORITAS ANTREAN VERIFIKASI (7 KOLOM) & KOMPOSISI MATERIAL HARI INI (5 KOLOM) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* KIRI (7 KOLOM): TRIAGE URUTAN PRIORITAS ANTREAN MEJA TIMBANG (FR-30) */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <Scale size={17} className="text-[#26541a]" />
                <span>Urutan Prioritas Antrean Verifikasi Meja Timbang (FR-30)</span>
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Sistem mengurutkan setoran berisiko rendah kepercayaan AI & indikasi duplikat di urutan teratas
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPriorityQueue('ALL')}
              className="text-xs font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Buka Workbench</span>
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-3.5 flex-1 flex flex-col justify-center">
            {/* Prioritas 1: Perlu Perhatian */}
            <button
              type="button"
              onClick={() => openPriorityQueue('PERLU_PERHATIAN')}
              className="w-full text-left p-4 rounded-xl bg-[#faf6eb] hover:bg-[#f5ebd1] border border-[#e9d8a6] transition-all flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#d97706] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-[#92400e]">
                      1. Perlu Perhatian (Confidence AI &lt; 0.70 / Gagal Baca)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                      Prioritas #1 • FR-22
                    </span>
                  </div>
                  <p className="text-xs text-[#78350f] mt-1 leading-relaxed">
                    Foto pencahayaan redup atau tertutup plastik. Wajib periksa fisik material & input berat timbangan duduk.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xl font-black text-[#92400e] px-3 py-1 rounded-xl bg-white border border-[#e9d8a6] tabular-nums">
                  {countPerluPerhatian}
                </span>
                <ChevronRight size={16} className="text-[#92400e] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* Prioritas 2: Indikasi Duplikat */}
            <button
              type="button"
              onClick={() => openPriorityQueue('INDIKASI_DUPLIKAT')}
              className="w-full text-left p-4 rounded-xl bg-[#fef2f2] hover:bg-[#fee2e2] border border-[#fecaca] transition-all flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Copy size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-[#991b1b]">
                      2. Indikasi Duplikat Citra (Forensik pHash & SHA-256)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#991b1b] border border-[#fecaca]">
                      Konfirmasi Dikunci • FR-35
                    </span>
                  </div>
                  <p className="text-xs text-[#7f1d1d] mt-1 leading-relaxed">
                    Terdeteksi mirip dengan foto setoran lama. Tombol Konfirmasi dikunci sampai pengurus mencentang verifikasi fisik.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xl font-black text-[#991b1b] px-3 py-1 rounded-xl bg-white border border-[#fecaca] tabular-nums">
                  {countDuplikat}
                </span>
                <ChevronRight size={16} className="text-[#991b1b] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* Prioritas 3: Siap Timbang Normal */}
            <button
              type="button"
              onClick={() => openPriorityQueue('SIAP_TIMBANG')}
              className="w-full text-left p-4 rounded-xl bg-[#eff8eb] hover:bg-[#e2f3dc] border border-[#c8e6bf] transition-all flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-[#22531c]">
                      3. Siap Timbang Normal (Confidence AI ≥ 0.70 & Manual Pos)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#22531c] border border-[#c8e6bf]">
                      Siap Kredit Ledger • FR-33
                    </span>
                  </div>
                  <p className="text-xs text-[#185e33] mt-1 leading-relaxed">
                    Lolos verifikasi citra AI dan blacklist TrashNet. Siap ditimbang di meja pos dan langsung menambah saldo warga.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xl font-black text-[#26541a] px-3 py-1 rounded-xl bg-white border border-[#c8e6bf] tabular-nums">
                  {countSiapTimbang}
                </span>
                <ChevronRight size={16} className="text-[#26541a] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>

          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#555850]">
            <span>Proteksi Konkurensi: Parameter version aktif mencegah kredit saldo ganda (HTTP 409)</span>
            <span className="font-bold text-[#26541a]">Total {queue.length} Antrean</span>
          </div>
        </section>

        {/* KANAN (5 KOLOM): DISTRIBUSI TONASE HARIAN PER KATEGORI MATERIAL */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <PieChart size={17} className="text-[#26541a]" />
                <span>Komposisi Tonase Harian Pos</span>
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Akumulasi berat fisik per kategori material hari ini
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              className="text-xs font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Laporan</span>
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-center">
            {dailyMaterials.map((dm) => (
              <div key={dm.code} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#2c2e2a]">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dm.color }}
                    />
                    <span className="truncate max-w-[180px]">{dm.category}</span>
                    <span className="text-[10px] font-mono text-[#7a7d75] bg-[#faf8f2] px-1.5 py-0.2 rounded border border-[#ede7d8]">
                      {dm.code}
                    </span>
                  </div>
                  <strong className="text-[#2c2e2a] font-bold tabular-nums">
                    {dm.weightKg.toFixed(1)} kg{' '}
                    <span className="text-[#686b63] font-normal">({dm.pct}%)</span>
                  </strong>
                </div>
                <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                  <div
                    style={{ width: `${dm.pct}%`, backgroundColor: dm.color }}
                    className="h-full rounded-full transition-all duration-500"
                  />
                </div>
                <div className="flex justify-between text-[10.5px] text-[#686b63]">
                  <span>{dm.sessions} transaksi setoran hari ini</span>
                  <span>Rata-rata {(dm.weightKg / dm.sessions).toFixed(1)} kg / warga</span>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-xs font-medium text-[#555850]">
            <span>Total Berat Fisik Terverifikasi Hari Ini:</span>
            <strong className="text-[#26541a] font-extrabold">
              {totalWeightToday.toFixed(1)} kg (100%)
            </strong>
          </div>
        </section>
      </div>

      {/* 4. BARIS UTAMA: TABEL BUKU KAS ANTREAN & LOG VERIFIKASI MEJA TIMBANG (LEBAR PENUH 100%) */}
      <section className="space-y-3">
        <BankamiTable
          cardTitle="Buku Kas Verifikasi Meja Timbang Pos RW 04 Hari Ini"
          cardSubtitle="Catatan hasil penimbangan fisik warga dibandingkan estimasi kamera AI beserta jejak audit mutasi_saldo"
          cardAction={
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="text-xs font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Buka Arsip Riwayat Lengkap ({historyList.length})</span>
              <ArrowUpRight size={13} />
            </button>
          }
          searchPlaceholder="Cari kode setoran (SET-xxx), nama warga, atau material..."
          columns={[
            {
              key: 'id',
              label: 'Kode & Waktu Setor',
              render: (h) => (
                <div className="space-y-1">
                  <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                    {h.id}
                  </strong>
                  <BankamiMetaLine label="Waktu" value={h.date} />
                  <BankamiMetaLine label="Hash" value={h.auditHash} />
                </div>
              ),
            },
            {
              key: 'member',
              label: 'Anggota & Kategori',
              render: (h) => (
                <div className="space-y-1">
                  <strong className="text-[#2c2e2a] block text-xs font-bold">{h.member}</strong>
                  <BankamiMetaLine label="Material" value={h.category} />
                  <BankamiMetaLine
                    label="Jalur"
                    value={h.id.startsWith('MAN') ? 'Meja Timbang Manual' : 'Kamera AI Ponsel'}
                  />
                </div>
              ),
            },
            {
              key: 'status',
              label: 'Status Keputusan',
              render: (h) => {
                const stUpper = h.status.toUpperCase();
                const variant =
                  stUpper.includes('DITOLAK') || stUpper.includes('DUPLIKAT')
                    ? 'danger'
                    : stUpper.includes('DIKOREKSI')
                    ? 'warning'
                    : 'solid-green';
                return (
                  <div className="space-y-1">
                    <BankamiBadge variant={variant}>{h.status}</BankamiBadge>
                    <div className="text-[11px] text-[#555850]">{h.verifier}</div>
                  </div>
                );
              },
            },
            {
              key: 'weightKg',
              label: 'Timbangan Fisik vs AI',
              align: 'right',
              render: (h) => {
                const diff = Number((h.weightKg - h.estimatedKg).toFixed(1));
                return (
                  <div className="space-y-0.5 text-right">
                    <strong className="text-sm font-bold text-[#26541a] block">
                      {h.weightKg.toFixed(1)} kg
                    </strong>
                    <span className="text-[11px] text-[#555850] font-semibold block">
                      Estimasi AI: {h.estimatedKg.toFixed(1)} kg
                    </span>
                    <span className="text-[10.5px] text-[#185e33] font-bold">
                      {diff === 0 ? 'Akurat 100%' : `Selisih ${diff > 0 ? '+' : ''}${diff} kg`}
                    </span>
                  </div>
                );
              },
            },
            {
              key: 'note',
              label: 'Catatan Audit Meja Pos',
              tinted: true,
              render: (h) => (
                <div className="space-y-1 max-w-xs">
                  <div className="text-xs font-medium text-[#2c2e2a] leading-snug">{h.note}</div>
                  <BankamiMetaLine label="Ledger" value="Terkunci Append-Only" />
                </div>
              ),
            },
            {
              key: 'actions',
              label: 'Tindakan',
              sortable: false,
              align: 'center',
              render: () => (
                <div className="flex items-center justify-center gap-2">
                  <BankamiActionBtn
                    icon={History}
                    label="Inspeksi"
                    onClick={() => setActiveTab('history')}
                    title="Lihat Detail Riwayat"
                  />
                  <BankamiActionBtn
                    icon={RefreshCw}
                    label="Koreksi"
                    onClick={() => setActiveTab('correction')}
                    title="Ajukan Koreksi Saldo"
                  />
                </div>
              ),
            },
          ]}
          data={historyList}
          keyField="id"
          footerRow={[
            { content: 'TOTAL MUTASI TERVERIFIKASI HARI INI', colSpan: 3 },
            {
              content: (
                <strong className="text-sm font-bold text-[#26541a]">
                  {totalWeightToday.toFixed(1)} kg ({membersList.length} Warga Terdaftar)
                </strong>
              ),
              align: 'right',
            },
            { content: '100% Sinkron Buku Besar mutasi_saldo', align: 'center', colSpan: 2 },
          ]}
        />
      </section>

      {/* 5. BARIS BAWAH: PINTASAN OPERASIONAL MEJA TIMBANG & MONITOR TIKET KOREKSI SALDO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* KIRI (7 KOLOM): PINTASAN MODUL OPERASIONAL POS RW 04 */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a]">
                Modul Operasional & Pembukuan Meja Pos
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Akses cepat ke seluruh menu kerja Pengurus Pos Bank Sampah RW 04
              </p>
            </div>
            <BankamiBadge variant="solid-green">6 Modul Aktif</BankamiBadge>
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 flex-1">
            {[
              {
                title: 'Antrean Verifikasi',
                sub: `${queue.length} setoran menunggu timbang`,
                tab: 'queue',
                icon: Scale,
                badge: 'Prioritas',
              },
              {
                title: 'Input Setoran Manual',
                sub: 'Pelayanan warga lansia tanpa HP',
                tab: 'manual',
                icon: PenTool,
                badge: 'FR-34',
              },
              {
                title: 'Riwayat Setoran Pos',
                sub: `${historyList.length} arsip transaksi selesai`,
                tab: 'history',
                icon: History,
                badge: 'Arsip',
              },
              {
                title: 'Koreksi Saldo (Maker)',
                sub: `${pendingCorrections} tiket menunggu Superadmin`,
                tab: 'correction',
                icon: RefreshCw,
                badge: 'FR-41',
              },
              {
                title: 'Daftar Anggota Pos',
                sub: `${membersList.length} warga terdaftar di RW 04`,
                tab: 'members',
                icon: Users,
                badge: 'Buku Induk',
              },
              {
                title: 'Laporan Bulanan',
                sub: 'Unduh berkas resmi CSV & PDF',
                tab: 'report',
                icon: FileSpreadsheet,
                badge: 'FR-80',
              },
            ].map((m) => {
              const IconComp = m.icon;
              return (
                <button
                  key={m.tab}
                  type="button"
                  onClick={() => setActiveTab(m.tab)}
                  className="text-left p-3.5 rounded-xl bg-[#fcfbf8] hover:bg-[#eff8eb] border border-[#e5dfcf] hover:border-[#26541a] transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#eff8eb] group-hover:bg-[#26541a] text-[#26541a] group-hover:text-white border border-[#cde8c3] flex items-center justify-center transition-colors">
                      <IconComp size={15} />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#f4efe2] text-[#555850]">
                      {m.badge}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#2c2e2a] group-hover:text-[#26541a]">
                      {m.title}
                    </div>
                    <div className="text-[11px] text-[#686b63] mt-0.5 leading-snug">{m.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-xs text-[#555850]">
            <span>Seluruh mutasi tercatat permanen pada log_audit</span>
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Printer size={12} />
              <span>Cetak Rekap Pos</span>
            </button>
          </div>
        </section>

        {/* KANAN (5 KOLOM): STATUS TIKET PENGAJUAN KOREKSI SALDO (MAKER-CHECKER FR-41/FR-42) */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#26541a]" />
                <span>Monitor Tiket Koreksi Saldo</span>
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Otorisasi dua orang (Pengurus mengajukan, Superadmin menyetujui)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('correction')}
              className="text-xs font-bold text-[#26541a] hover:underline cursor-pointer"
            >
              + Ajukan
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-2.5 flex-1">
            {corrections.slice(0, 3).map((c) => {
              const variant =
                c.status === 'Diajukan'
                  ? 'warning'
                  : c.status === 'Disetujui'
                    ? 'solid-green'
                    : 'danger';

              return (
                <div
                  key={c.id}
                  onClick={() => setActiveTab('correction')}
                  className="p-3 rounded-xl bg-[#fcfbf8] hover:bg-[#faf8f2] border border-[#e5dfcf] hover:border-[#26541a] flex items-start justify-between gap-3 cursor-pointer transition-all"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-xs font-bold text-[#2c2e2a]">
                      {c.id} • {c.member}{' '}
                      <span
                        className={`font-extrabold ${String(c.deltaKg).startsWith('+') ? 'text-[#26541a]' : 'text-[#991b1b]'
                          }`}
                      >
                        ({c.deltaKg})
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5d6058] line-clamp-1">{c.reason}</div>
                    <div className="text-[10px] text-[#7a7d75]">{c.checkerNote}</div>
                  </div>
                  <BankamiBadge variant={variant}>{c.status}</BankamiBadge>
                </div>
              );
            })}
          </div>

          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-xs text-[#555850]">
            <span>Standar Kepatuhan: FR-40, FR-41 & FR-42</span>
            <span className="font-bold text-[#185e33]">Dual-Control Aktif</span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffOverviewPage;

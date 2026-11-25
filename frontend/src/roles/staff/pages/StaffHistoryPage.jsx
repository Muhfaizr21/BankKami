import React from 'react';
import {
  History,
  Download,
  ShieldCheck,
  CheckCircle2,
  Edit3,
  XCircle,
  ChevronRight,
  Hash,
  RefreshCw,
} from 'lucide-react';
import { EnterpriseDropdown } from '../components/StaffVisuals';
import {
  BankamiTable,
  BankamiBadge,
} from '../../../components/common/BankamiTable';

const HISTORY_CATEGORY_OPTIONS = [
  {
    value: 'ALL',
    label: 'Semua Kategori Material',
    dotColor: '#26541a',
    badge: '4 Kategori',
  },
  {
    value: 'Plastik PET (Bening)',
    label: 'Plastik PET (Bening)',
    code: 'PET-01',
    codeBg: '#eff8eb',
    codeColor: '#26541a',
  },
  {
    value: 'Kertas & Kardus',
    label: 'Kertas & Kardus',
    code: 'PAP-02',
    codeBg: '#f4f9f0',
    codeColor: '#185e33',
  },
  {
    value: 'Kaleng Logam / Aluminium',
    label: 'Kaleng Logam / Aluminium',
    code: 'MET-03',
    codeBg: '#faf6eb',
    codeColor: '#8a6116',
  },
  {
    value: 'Kaca / Botol Beling',
    label: 'Kaca / Botol Beling',
    code: 'GLS-04',
    codeBg: '#faf8f2',
    codeColor: '#555850',
  },
];

/**
 * StaffHistoryPage - Halaman 4: Riwayat Setoran Pos (/staff/deposits/history)
 * 100% Satu Tabel Terpadu (Single Unified Table Card):
 * Seluruh data riwayat, catatan petugas, hash audit ledger, dan tombol aksi koreksi
 * digabung menyatu di dalam satu tabel buku kas lebar penuh (tanpa panel terpisah).
 */
export const StaffHistoryPage = ({
  historyList = [],
  filteredHistory = [],
  historyStatusFilter = 'ALL',
  setHistoryStatusFilter,
  historyCategoryFilter = 'ALL',
  setHistoryCategoryFilter,
  handleDownloadReport,
  setCorrMember,
  setCorrRef,
  setActiveTab,
}) => {
  const totalConfirmed = historyList.filter((h) =>
    h.status?.toUpperCase().includes('DIKONFIRMASI')
  ).length;
  const totalCorrected = historyList.filter((h) =>
    h.status?.toUpperCase().includes('DIKOREKSI')
  ).length;
  const totalRejected = historyList.filter((h) =>
    h.status?.toUpperCase().includes('DITOLAK')
  ).length;
  const totalDuplicate = historyList.filter((h) =>
    h.status?.toUpperCase().includes('DUPLIKAT')
  ).length;
  const totalRejectedAndDuplicate = totalRejected + totalDuplicate;

  const totalWeightApproved = historyList.reduce(
    (acc, h) => acc + (parseFloat(h.weightKg) || 0),
    0
  );

  const getStatusBadgeVariant = (status) => {
    const stUpper = (status || '').toUpperCase();
    if (stUpper.includes('DITOLAK') || stUpper.includes('DUPLIKAT')) return 'danger';
    if (stUpper.includes('DIKOREKSI')) return 'warning';
    return 'solid-green';
  };

  const handleApplyCorrection = (item) => {
    if (setCorrMember) setCorrMember(item.member);
    if (setCorrRef) setCorrRef(item.id);
    if (setActiveTab) setActiveTab('correction');
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER RIWAYAT SETORAN POS (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <History size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Riwayat & Arsip Setoran Pos
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Pos RW 04 Melati
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Buku kas arsip resmi seluruh setoran warga yang telah selesai diproses di meja timbang pos lengkap dengan log audit ACID.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleDownloadReport && handleDownloadReport('CSV')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <Download size={14} />
              <span>Unduh CSV Riwayat</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Metadata & Jaminan Immutabilitas */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Total Terverifikasi:</span>
              <strong className="text-[#26541a] font-bold">
                +{totalWeightApproved.toFixed(1)} kg ({historyList.length} Transaksi Selesai)
              </strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Buku Kas:</span>
              <strong className="text-[#2c2e2a] font-bold">Sesi Aktif November 2026</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Ledger Bersifat Immutable (Koreksi Hanya Melalui Dual-Control FR-40)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN RIWAYAT POS (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Selesai Diproses */}
        <button
          type="button"
          onClick={() => setHistoryStatusFilter('ALL')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${
            historyStatusFilter === 'ALL'
              ? 'border-[#26541a] ring-1 ring-[#26541a]'
              : 'border-[#ded8c8] hover:border-[#26541a]'
          }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                  <History size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Total Diproses</div>
                  <div className="text-[11px] text-[#7a7d75]">Buku Kas Pos RW 04</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                +{totalWeightApproved.toFixed(1)} kg
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {historyList.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Transaksi Selesai</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Semua transaksi pos</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>

        {/* Card 2: Dikonfirmasi & Manual */}
        <button
          type="button"
          onClick={() => setHistoryStatusFilter('DIKONFIRMASI')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${
            historyStatusFilter === 'DIKONFIRMASI'
              ? 'border-[#26541a] ring-1 ring-[#26541a]'
              : 'border-[#ded8c8] hover:border-[#26541a]'
          }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Dikonfirmasi</div>
                  <div className="text-[11px] text-[#7a7d75]">Sesuai timbangan fisik</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0]">
                Bersih
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {totalConfirmed}
              </span>
              <span className="text-xs font-bold text-[#185e33]">Setoran Masuk</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter setoran disetujui</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>

        {/* Card 3: Dikoreksi Pengurus */}
        <button
          type="button"
          onClick={() => setHistoryStatusFilter('DIKOREKSI')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${
            historyStatusFilter === 'DIKOREKSI'
              ? 'border-[#d97706] ring-1 ring-[#d97706]'
              : 'border-[#ded8c8] hover:border-[#d97706]'
          }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#d97706] flex items-center justify-center shrink-0">
                  <Edit3 size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Dikoreksi Pos</div>
                  <div className="text-[11px] text-[#7a7d75]">Dengan alasan tertulis</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                Koreksi
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#92400e] tabular-nums leading-none">
                {totalCorrected}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Penyesuaian Fisik</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter setoran dikoreksi</span>
            <ChevronRight size={13} className="text-[#92400e]" />
          </div>
        </button>

        {/* Card 4: Ditolak & Duplikat */}
        <button
          type="button"
          onClick={() => setHistoryStatusFilter('DITOLAK')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${
            historyStatusFilter === 'DITOLAK' || historyStatusFilter === 'DUPLIKAT'
              ? 'border-[#dc2626] ring-1 ring-[#dc2626]'
              : 'border-[#ded8c8] hover:border-[#dc2626]'
          }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] flex items-center justify-center shrink-0">
                  <XCircle size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Ditolak & Duplikat</div>
                  <div className="text-[11px] text-[#7a7d75]">0 kg (Saldo aman)</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]">
                0 kg
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#991b1b] tabular-nums leading-none">
                {totalRejectedAndDuplicate}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Setoran Batal</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter ditolak / duplikat</span>
            <ChevronRight size={13} className="text-[#991b1b]" />
          </div>
        </button>
      </div>

      {/* 3. FILTER BAR STATUS & KATEGORI MATERIAL TERPADU */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl px-5 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[#80827f] mr-1">Filter Status:</span>
          {[
            { id: 'ALL', label: 'Semua Status', count: historyList.length },
            { id: 'DIKONFIRMASI', label: 'Dikonfirmasi', count: totalConfirmed },
            { id: 'DIKOREKSI', label: 'Dikoreksi', count: totalCorrected },
            { id: 'DITOLAK', label: 'Ditolak', count: totalRejected },
            { id: 'DUPLIKAT', label: 'Duplikat', count: totalDuplicate },
          ].map((f) => {
            const isSel = historyStatusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryStatusFilter(f.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isSel
                    ? 'bg-[#26541a] border-[#26541a] text-white shadow-2xs'
                    : 'bg-[#faf8f2] border-[#ded8c8] text-[#555850] hover:bg-[#f0ebd9] hover:text-[#2c2e2a]'
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded text-[10px] ${
                    isSel ? 'bg-white/20 text-white' : 'bg-[#e8e2d2] text-[#555850]'
                  }`}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-auto min-w-[220px]">
          <EnterpriseDropdown
            value={historyCategoryFilter}
            onChange={setHistoryCategoryFilter}
            options={HISTORY_CATEGORY_OPTIONS}
            headerLabel="Filter Kategori Material"
            compact={true}
            alignRight={true}
          />
        </div>
      </section>

      {/* 4. TABEL BUKU KAS RIWAYAT 100% TERPADU (SATU KARTU UTUH TANPA TERPISAH) */}
      <BankamiTable
        cardTitle="Buku Kas Arsip Setoran Pos RW 04 Melati"
        cardSubtitle="Seluruh data transaksi, verifikator, catatan keputusan, dan log audit ledger tersaji lengkap dalam satu tabel buku kas."
        searchPlaceholder="Cari kode setoran, nama warga, atau status..."
        columns={[
          {
            key: 'id',
            label: 'Kode & Waktu Verifikasi',
            render: (h) => (
              <div className="space-y-0.5">
                <strong className="text-[#26541a] block font-mono font-extrabold text-xs sm:text-[13px]">
                  {h.id}
                </strong>
                <span className="text-[11px] text-[#686b63] block">{h.date}</span>
              </div>
            ),
          },
          {
            key: 'member',
            label: 'Warga Penyetor & Verifikator',
            render: (h) => (
              <div className="space-y-0.5">
                <strong className="text-[#2c2e2a] block font-bold text-xs sm:text-[13px]">
                  {h.member}
                </strong>
                <span className="text-[11px] text-[#7a7d75] block">
                  {h.verifier || 'Pak Dedi (Pengurus RW 04)'}
                </span>
              </div>
            ),
          },
          {
            key: 'category',
            label: 'Kategori Material',
            tinted: true,
            render: (h) => (
              <span className="font-bold text-xs sm:text-[13px] text-[#2c2e2a] block">
                {h.category}
              </span>
            ),
          },
          {
            key: 'weightKg',
            label: 'Timbangan Fisik vs AI',
            align: 'right',
            render: (h) => (
              <div className="space-y-0.5 text-right">
                <strong className="font-black text-[#26541a] text-sm tabular-nums block">
                  {h.weightKg > 0 ? `+${h.weightKg} kg` : '0 kg'}
                </strong>
                <span className="text-[10.5px] text-[#7a7d75] block">
                  Awal AI: {h.estimatedKg} kg
                </span>
              </div>
            ),
          },
          {
            key: 'status',
            label: 'Status Transaksi',
            render: (h) => (
              <div className="space-y-0.5">
                <BankamiBadge variant={getStatusBadgeVariant(h.status)}>
                  {h.status}
                </BankamiBadge>
                <div className="text-[10.5px] text-[#7a7d75] font-semibold">
                  {h.weightKg > 0 ? `+${h.weightKg} kg ke saldo` : '0 kg (Saldo aman)'}
                </div>
              </div>
            ),
          },
          {
            key: 'note',
            label: 'Catatan & Hash Audit',
            tinted: true,
            render: (h) => (
              <div className="space-y-1 max-w-sm">
                <p className="text-xs text-[#2c2e2a] leading-snug line-clamp-2">
                  {h.note || 'Disetujui sesuai hasil timbangan duduk fisik.'}
                </p>
                <div className="text-[10.5px] font-mono text-[#7a7d75] flex items-center gap-1">
                  <Hash size={11} className="text-[#80827f] shrink-0" />
                  <span className="truncate">{h.auditHash}</span>
                </div>
              </div>
            ),
          },
          {
            key: 'actions',
            label: 'Aksi Koreksi',
            align: 'center',
            sortable: false,
            render: (h) => (
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => handleApplyCorrection(h)}
                  title="Ajukan Koreksi Saldo Dual-Control (FR-40)"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#faf8f2] hover:bg-[#eff8eb] border border-[#ded8c8] hover:border-[#26541a] text-[#26541a] text-xs font-bold transition-all cursor-pointer shadow-2xs whitespace-nowrap"
                >
                  <RefreshCw size={12} />
                  <span>Koreksi (FR-40)</span>
                </button>
              </div>
            ),
          },
        ]}
        data={filteredHistory}
        keyField="id"
        footerRow={[
          { content: 'TOTAL MUTASI RIWAYAT TERARSIP POS RW 04', colSpan: 3 },
          {
            content: (
              <strong className="text-sm font-bold text-[#26541a]">
                +{totalWeightApproved.toFixed(1)} kg
              </strong>
            ),
            align: 'right',
          },
          {
            content: `${totalConfirmed} Dikonfirmasi • ${totalCorrected} Dikoreksi • ${totalRejectedAndDuplicate} Batal`,
            align: 'center',
            colSpan: 3,
          },
        ]}
      />
    </div>
  );
};

export default StaffHistoryPage;

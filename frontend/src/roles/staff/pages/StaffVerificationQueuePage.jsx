import React, { useState } from 'react';
import {
  Scale,
  AlertTriangle,
  Copy,
  CheckCircle2,
  LayoutGrid,
  Table as TableIcon,
  PenTool,
  ShieldCheck,
  ChevronRight,
  Lock,
  XCircle,
  Edit3,
  History,
  Clock,
  User,
} from 'lucide-react';
import {
  EnterpriseDropdown,
  EnterpriseToggleSwitch,
  WasteIllustrationSvg,
} from '../components/StaffVisuals';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

const MATERIAL_OPTIONS = [
  {
    value: 'Plastik PET (Bening)',
    label: 'Plastik PET (Bening)',
    sublabel: 'Botol minuman transparan bersih tanpa tutup',
    code: 'PET-01',
    codeBg: '#eff8eb',
    codeColor: '#26541a',
    badge: 'Kategori 1',
  },
  {
    value: 'Kertas & Kardus',
    label: 'Kertas & Kardus',
    sublabel: 'Kardus lipat kering, koran, & kertas HVS',
    code: 'PAP-02',
    codeBg: '#f4f9f0',
    codeColor: '#185e33',
    badge: 'Kategori 2',
  },
  {
    value: 'Kaleng Logam / Aluminium',
    label: 'Kaleng Logam / Aluminium',
    sublabel: 'Kaleng minuman soda, susu, & wadah logam',
    code: 'MET-03',
    codeBg: '#faf6eb',
    codeColor: '#8a6116',
    badge: 'Kategori 3',
  },
  {
    value: 'Kaca / Botol Beling',
    label: 'Kaca / Botol Beling',
    sublabel: 'Botol kaca sirup/kecap utuh & toples beling',
    code: 'GLS-04',
    codeBg: '#faf8f2',
    codeColor: '#555850',
    badge: 'Kategori 4',
  },
];

const QUICK_REASON_TEMPLATES = [
  {
    tag: 'Tara Kemasan',
    text: 'Selisih tara kantong dan ikatan tali rafia 0.3 kg.',
  },
  {
    tag: 'Koreksi Lembap',
    text: 'Sebagian kardus lembap sehingga berat fisik dikoreksi.',
  },
  {
    tag: 'Tolak Residu',
    text: 'Sampah basah dan tercampur residu dapur (ditolak).',
  },
];

/**
 * StaffVerificationQueuePage - Halaman 2: Antrean Verifikasi (/staff/queue)
 * Konsep Redesain Executive Ledger:
 * 1. 2-Layer Structured Ledger Header dengan Filter Prioritas & OCC Guard.
 * 2. 4 Kartu Ringkasan Prioritas Interaktif.
 * 3. Baris Tiket Antrean Horizontal (Clean Queue Strip).
 * 4. Dual-Page Spread Workbench (Buku Kas Hijau):
 *    - Halaman Kiri: Bukti Foto Warga, Deteksi AI, & Forensik pHash (Spesifikasi Terstruktur).
 *    - Halaman Kanan: Terminal Timbangan Duduk Pos, Kategori Terverifikasi, Catatan, & Eksekusi Saldo.
 * Bebas dari penomoran kaku "Tahap 1, 2, 3" dan kotak berlapis ganda.
 */
export const StaffVerificationQueuePage = ({
  queue = [],
  filteredQueue = [],
  queueFilter,
  setQueueFilter,
  setSelectedQueueId,
  activeItem,
  physicalWeight,
  setPhysicalWeight,
  physicalCategory,
  setPhysicalCategory,
  splitMixedMaterial,
  setSplitMixedMaterial,
  secondaryCategory,
  setSecondaryCategory,
  secondaryWeight,
  setSecondaryWeight,
  reasonText,
  setReasonText,
  physicalInspected,
  setPhysicalInspected,
  errorMsg,
  setErrorMsg,
  handleDecision,
  setActiveTab,
}) => {
  const [viewMode, setViewMode] = useState('studio'); // 'studio' | 'table'

  const countPerluPerhatian = queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length;
  const countDuplikat = queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length;
  const countSiapTimbang = queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length;
  const totalEstimatedKg = queue.reduce((acc, q) => acc + (q.estimatedWeightKg || 0), 0);

  const currentKgNum = parseFloat(physicalWeight) || (activeItem ? activeItem.estimatedWeightKg : 0);
  const extraKgNum = splitMixedMaterial ? parseFloat(secondaryWeight) || 0 : 0;
  const totalCreditKg = parseFloat((currentKgNum + extraKgNum).toFixed(1));
  const diffFromAI = activeItem
    ? parseFloat((currentKgNum - activeItem.estimatedWeightKg).toFixed(1))
    : 0;
  const isConfirmLocked = activeItem?.isDuplicate && !physicalInspected;
  const reasonLen = reasonText.trim().length;
  const confPct = activeItem ? Math.round((activeItem.confidence || 0) * 100) : 0;

  const selectQueueItem = (item) => {
    setSelectedQueueId(item.id);
    setPhysicalWeight(String(item.estimatedWeightKg));
    setPhysicalCategory(item.category);
    if (setPhysicalInspected) setPhysicalInspected(false);
    setErrorMsg('');
  };

  const getPriorityBadgeVariant = (group) => {
    if (group === 'INDIKASI_DUPLIKAT') return 'danger';
    if (group === 'PERLU_PERHATIAN') return 'warning';
    return 'solid-green';
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER ANTREAN VERIFIKASI (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Scale size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Antrean Verifikasi Meja Timbang
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {queue.length} Antrean Aktif
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pemeriksaan bukti foto warga, forensik duplikat pHash, dan penetapan berat timbangan duduk fisik (FR-30 s/d FR-35).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex bg-[#f4efe2] p-1 rounded-xl border border-[#ded8c8]">
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'studio'
                    ? 'bg-[#26541a] text-white shadow-xs'
                    : 'text-[#5d6058] hover:text-[#2c2e2a]'
                }`}
              >
                <LayoutGrid size={13} />
                <span>Meja Timbang</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#26541a] text-white shadow-xs'
                    : 'text-[#5d6058] hover:text-[#2c2e2a]'
                }`}
              >
                <TableIcon size={13} />
                <span>Tabel Buku Kas</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('manual')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              <PenTool size={14} className="text-[#26541a]" />
              <span>+ Setoran Manual</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Filter Urutan Prioritas Terintegrasi & Info OCC Guard */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#80827f] font-medium mr-1">Filter Prioritas:</span>
            {[
              { id: 'ALL', label: 'Semua Antrean', count: queue.length, dot: null },
              {
                id: 'PERLU_PERHATIAN',
                label: '1. Perlu Perhatian (<0.70)',
                count: countPerluPerhatian,
                dot: 'bg-[#d97706]',
              },
              {
                id: 'INDIKASI_DUPLIKAT',
                label: '2. Indikasi Duplikat (pHash)',
                count: countDuplikat,
                dot: 'bg-[#dc2626]',
              },
              {
                id: 'SIAP_TIMBANG',
                label: '3. Siap Timbang (≥0.70)',
                count: countSiapTimbang,
                dot: 'bg-[#16a34a]',
              },
            ].map((tab) => {
              const isSelected = queueFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setQueueFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#2c2e2a] border-[#26541a] shadow-2xs'
                      : 'bg-transparent text-[#686b63] border-transparent hover:bg-[#ede7d8]/60 hover:text-[#2c2e2a]'
                  }`}
                >
                  {tab.dot && <span className={`w-1.5 h-1.5 rounded-full ${tab.dot}`} />}
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] ${
                      isSelected ? 'bg-[#eff8eb] text-[#26541a]' : 'bg-[#e8e2d2] text-[#555850]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>OCC Guard Aktif: Parameter version mencegah kredit ganda (HTTP 409)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN PRIORITAS ANTREAN (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setQueueFilter('ALL')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${queueFilter === 'ALL'
            ? 'border-[#26541a] ring-1 ring-[#26541a]'
            : 'border-[#ded8c8] hover:border-[#26541a]'
            }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                  <Scale size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Total Antrean Pos</div>
                  <div className="text-[11px] text-[#7a7d75]">Urutan prioritas risiko</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                ~{totalEstimatedKg.toFixed(1)} kg
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {queue.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Setoran Menunggu</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Tampilkan seluruh antrean</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setQueueFilter('PERLU_PERHATIAN')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${queueFilter === 'PERLU_PERHATIAN'
            ? 'border-[#d97706] ring-1 ring-[#d97706]'
            : 'border-[#ded8c8] hover:border-[#d97706]'
            }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#d97706] flex items-center justify-center shrink-0">
                  <AlertTriangle size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">1. Perlu Perhatian</div>
                  <div className="text-[11px] text-[#7a7d75]">Skor AI &lt; 0.70 / Redup</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                Prioritas #1
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#92400e] tabular-nums leading-none">
                {countPerluPerhatian}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Cek Kondisi Fisik</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter setoran perlu perhatian</span>
            <ChevronRight size={13} className="text-[#92400e]" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setQueueFilter('INDIKASI_DUPLIKAT')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${queueFilter === 'INDIKASI_DUPLIKAT'
            ? 'border-[#dc2626] ring-1 ring-[#dc2626]'
            : 'border-[#ded8c8] hover:border-[#dc2626]'
            }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] flex items-center justify-center shrink-0">
                  <Copy size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">2. Indikasi Duplikat</div>
                  <div className="text-[11px] text-[#7a7d75]">Forensik pHash / SHA</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]">
                FR-35 Dikunci
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#991b1b] tabular-nums leading-none">
                {countDuplikat}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Wajib Cek Fisik</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter foto berulang</span>
            <ChevronRight size={13} className="text-[#991b1b]" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setQueueFilter('SIAP_TIMBANG')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${queueFilter === 'SIAP_TIMBANG'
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
                  <div className="text-xs font-bold text-[#2c2e2a]">3. Siap Timbang</div>
                  <div className="text-[11px] text-[#7a7d75]">Confidence AI ≥ 0.70</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0]">
                Lolos Citra
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {countSiapTimbang}
              </span>
              <span className="text-xs font-bold text-[#185e33]">Siap Konfirmasi</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter setoran siap timbang</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>
      </div>

      {/* Alert Error Validasi */}
      {errorMsg && (
        <div
          role="alert"
          className="bg-[#fef2f2] border border-[#fca5a5] text-[#991b1b] px-5 py-3 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={16} className="text-[#dc2626] shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg('')}
            className="font-extrabold text-[#991b1b] hover:text-black px-1.5 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 3. WORKSPACE UTAMA: MEJA TIMBANG (DUAL-PAGE SPREAD) ATAU TABEL BUKU KAS */}
      {filteredQueue.length === 0 ? (
        <section className="bg-white border border-[#ded8c8] rounded-2xl p-10 text-center space-y-3 shadow-sm">
          <div className="text-base font-extrabold text-[#2c2e2a]">
            Antrean Verifikasi pada Kategori Ini Kosong
          </div>
          <div className="text-xs text-[#5d6058]">
            Seluruh setoran warga pada prioritas ini telah selesai ditimbang dan dicatat ke mutasi_saldo.
          </div>
          <div>
            <button
              type="button"
              onClick={() => setQueueFilter('ALL')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Tampilkan Semua Antrean ({queue.length})
            </button>
          </div>
        </section>
      ) : viewMode === 'studio' ? (
        <div className="space-y-4">
          {/* A. TIKET ANTREAN HORIZONTAL (CLEAN QUEUE STRIP) */}
          <div className="bg-white border border-[#ded8c8] rounded-2xl p-3 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 shrink-0 px-2 text-xs font-bold text-[#2c2e2a]">
              <span className="w-2 h-2 rounded-full bg-[#26541a]" />
              <span>Pilih Antrean ({filteredQueue.length}):</span>
            </div>

            <div className="flex-1 flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {filteredQueue.map((item) => {
                const isSelected = item.id === activeItem?.id;
                const dotColor =
                  item.priorityGroup === 'INDIKASI_DUPLIKAT'
                    ? 'bg-[#dc2626]'
                    : item.priorityGroup === 'PERLU_PERHATIAN'
                      ? 'bg-[#d97706]'
                      : 'bg-[#16a34a]';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectQueueItem(item)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-[#eff8eb] border-[#26541a] text-[#26541a] shadow-2xs ring-1 ring-[#26541a]'
                        : 'bg-[#faf8f2] hover:bg-white border-[#ded8c8] text-[#555850]'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                    <span className="text-xs font-mono font-extrabold">{item.id}</span>
                    <span className="text-xs font-bold text-[#2c2e2a] truncate max-w-[110px]">
                      {item.memberName.split(' ')[0]}
                    </span>
                    <span className="text-[11px] font-bold tabular-nums text-[#686b63]">
                      {item.estimatedWeightKg} kg
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. LEMBAR MEJA TIMBANG (DUAL-PAGE SPREAD - 2 KOLOM TERSTRUKTUR DIBAGI DIVIDER) */}
          {activeItem && (
            <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
              {/* Header Lembar Pemeriksaan */}
              <div className="px-6 py-4 bg-[#faf8f2] border-b border-[#ded8c8] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-[#26541a] text-white text-xs font-mono font-bold tracking-wide">
                    {activeItem.id}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-extrabold text-[#2c2e2a]">
                        Pemeriksaan Meja Timbang: {activeItem.memberName}
                      </h3>
                      <BankamiBadge variant={getPriorityBadgeVariant(activeItem.priorityGroup)}>
                        {activeItem.priorityLabel}
                      </BankamiBadge>
                    </div>
                    <div className="text-xs text-[#686b63] mt-0.5 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <User size={12} className="text-[#26541a]" />
                        Kode Warga: <strong className="text-[#2c2e2a]">{activeItem.memberCode}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} className="text-[#26541a]" />
                        Waktu: <strong className="text-[#2c2e2a]">{activeItem.submittedAt}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-white border border-[#ded8c8] text-[#555850]">
                    OCC Lock: v{activeItem.version}
                  </span>
                </div>
              </div>

              {/* Body Dual-Page Spread: Kiri (Bukti & AI) | Kanan (Timbangan & Saldo) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#ede7d8]">
                {/* HALAMAN KIRI: BUKTI SETORAN & DIAGNOSA AI */}
                <div className="p-6 space-y-4 bg-white">
                  <div className="flex items-center justify-between pb-2 border-b border-[#ede7d8]">
                    <div>
                      <h4 className="text-xs font-bold text-[#26541a] uppercase tracking-wider">
                        Bukti Setoran & Hasil Citra AI
                      </h4>
                      <p className="text-[11px] text-[#686b63]">Citra kiriman warga & diagnosis model TrashNet-FT</p>
                    </div>
                    <span className="text-[10.5px] font-mono text-[#686b63] bg-[#faf8f2] px-2 py-0.5 rounded border border-[#ded8c8]">
                      {activeItem.photoName || 'setoran.jpg'}
                    </span>
                  </div>

                  {/* Frame Visualisasi Bukti Foto */}
                  <div className="bg-[#faf8f2] border border-[#ded8c8] rounded-xl p-4 flex flex-col items-center justify-center relative min-h-[148px]">
                    <WasteIllustrationSvg category={activeItem.category} isManual={activeItem.isManual} />
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-white border border-[#ded8c8] text-[#26541a]">
                        {activeItem.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold border ${
                          confPct < 70
                            ? 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]'
                            : 'bg-[#eff8eb] text-[#22531c] border-[#c8e6bf]'
                        }`}
                      >
                        Akurasi AI: {confPct}%
                      </span>
                    </div>
                  </div>

                  {/* Banner Peringatan / Kunci Duplikat */}
                  {activeItem.confidence < 0.7 && !activeItem.isDuplicate && (
                    <div className="p-3.5 rounded-xl bg-[#fffbeb] border border-[#fde68a] text-xs space-y-1">
                      <div className="font-extrabold text-[#92400e] flex items-center gap-1.5">
                        <AlertTriangle size={14} className="shrink-0" />
                        <span>Peringatan Akurasi Rendah (62% &lt; Ambang 70%)</span>
                      </div>
                      <p className="text-[11.5px] text-[#78350f] leading-relaxed">
                        {activeItem.warningDetail}
                      </p>
                    </div>
                  )}

                  {activeItem.isDuplicate && (
                    <div className="p-3.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-xs space-y-2.5">
                      <div className="font-extrabold text-[#991b1b] flex items-center gap-1.5">
                        <Lock size={14} className="shrink-0" />
                        <span>Indikasi Duplikat (pHash Jarak 2)</span>
                      </div>
                      <p className="text-[11.5px] text-[#7f1d1d] leading-relaxed">
                        {activeItem.warningDetail}
                      </p>
                      <EnterpriseToggleSwitch
                        checked={Boolean(physicalInspected)}
                        onChange={(val) => setPhysicalInspected && setPhysicalInspected(val)}
                        title="Pemeriksaan Fisik Meja Timbang Selesai"
                        subtitle="Buka kunci tombol konfirmasi setelah memastikan fisik barang benar-benar baru"
                        badgeText={physicalInspected ? '✓ Kunci Terbuka' : '🔒 Terkunci'}
                        variant="danger"
                      />
                    </div>
                  )}

                  {/* Spesifikasi Teknis Forensik (Buku Kas Spec Table) */}
                  <div className="space-y-1.5">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                      Spesifikasi Deteksi & Forensik Citra
                    </div>
                    <div className="rounded-xl border border-[#ded8c8] overflow-hidden divide-y divide-[#ede7d8] text-xs">
                      <div className="flex items-center justify-between px-3.5 py-2 bg-white">
                        <span className="text-[#686b63]">Prediksi Model CNN</span>
                        <strong className="text-[#26541a]">{activeItem.category} (TrashNet-FT)</strong>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 bg-[#faf8f2]">
                        <span className="text-[#686b63]">Estimasi Berat Awal AI</span>
                        <strong className="text-[#2c2e2a] tabular-nums">{activeItem.estimatedWeightKg} kg</strong>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 bg-white">
                        <span className="text-[#686b63]">Analisis Perceptual Hash</span>
                        <strong className={activeItem.isDuplicate ? 'text-[#dc2626]' : 'text-[#185e33]'}>
                          {activeItem.pHashDistance}
                        </strong>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 bg-[#faf8f2]">
                        <span className="text-[#686b63]">Sidik Kriptografi SHA-256</span>
                        <span className="font-mono text-[11px] text-[#555850]">
                          {activeItem.sha256 ? activeItem.sha256.slice(0, 18) : 'e3b0c44298fc...114a'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HALAMAN KANAN: PENIMBANGAN FISIK & KEPUTUSAN POS */}
                <div className="p-6 space-y-4 bg-white">
                  <div className="flex items-center justify-between pb-2 border-b border-[#ede7d8]">
                    <div>
                      <h4 className="text-xs font-bold text-[#26541a] uppercase tracking-wider">
                        Hasil Timbangan Duduk & Keputusan Pos
                      </h4>
                      <p className="text-[11px] text-[#686b63]">Penetapan timbangan fisik & pencatatan saldo tabungan</p>
                    </div>
                    <span className="text-xs font-bold text-[#2c2e2a]">
                      Kredit: <strong className="text-[#26541a]">+{totalCreditKg} kg</strong>
                    </span>
                  </div>

                  {/* Terminal Timbangan Digital Hero Box */}
                  <div className="p-4 rounded-xl bg-[#faf8f2] border border-[#ded8c8] space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#686b63]">
                        Berat Timbangan Duduk Fisik
                      </span>
                      <span className={`text-[11px] font-bold ${diffFromAI === 0 ? 'text-[#22531c]' : 'text-[#8a6116]'}`}>
                        {diffFromAI === 0
                          ? '✓ Sesuai Estimasi AI'
                          : `Selisih ${diffFromAI > 0 ? '+' : ''}${diffFromAI} kg vs AI`}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setPhysicalWeight((w) =>
                            Math.max(0.1, parseFloat((parseFloat(w || 1) - 0.1).toFixed(1))).toString()
                          )
                        }
                        title="Kurangi 0.1 kg"
                        className="w-11 h-11 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-xl font-black flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
                      >
                        −
                      </button>
                      <div className="relative flex-1">
                        <input
                          type="number"
                          step="0.1"
                          min="0.1"
                          value={physicalWeight}
                          onChange={(e) => setPhysicalWeight(e.target.value)}
                          className="w-full h-11 pr-12 pl-4 rounded-xl border-2 border-[#26541a] bg-white text-[#26541a] text-2xl font-black text-center tabular-nums outline-none shadow-2xs"
                        />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10.5px] font-black text-[#26541a] bg-[#eff8eb] px-2 py-0.5 rounded uppercase pointer-events-none">
                          KG
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPhysicalWeight((w) =>
                            parseFloat((parseFloat(w || 1) + 0.1).toFixed(1)).toString()
                          )
                        }
                        title="Tambah 0.1 kg"
                        className="w-11 h-11 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-xl font-black flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Kategori Material Aktual */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2c2e2a]">
                      Kategori Material Terverifikasi
                    </label>
                    <EnterpriseDropdown
                      value={physicalCategory}
                      onChange={setPhysicalCategory}
                      options={MATERIAL_OPTIONS}
                      headerLabel="Katalog Pos RW 04"
                    />

                    {/* Compact Toggle Pemecahan Material */}
                    <div className="pt-0.5">
                      <button
                        type="button"
                        onClick={() => setSplitMixedMaterial(!splitMixedMaterial)}
                        className="text-xs font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>
                          {splitMixedMaterial
                            ? '✕ Batalkan Pemecahan Material Campur'
                            : '+ Pecah Material Campuran (Multi-Baris)'}
                        </span>
                      </button>
                    </div>

                    {splitMixedMaterial && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-[#faf8f2] border border-[#ded8c8] mt-1.5">
                        <div>
                          <label className="block text-[11px] font-bold text-[#2c2e2a] mb-1">
                            Material Tambahan:
                          </label>
                          <EnterpriseDropdown
                            value={secondaryCategory}
                            onChange={setSecondaryCategory}
                            options={MATERIAL_OPTIONS}
                            compact
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#2c2e2a] mb-1">
                            Berat Tambahan (kg):
                          </label>
                          <input
                            type="number"
                            step="0.1"
                            value={secondaryWeight}
                            onChange={(e) => setSecondaryWeight(e.target.value)}
                            className="w-full h-9 px-3 rounded-xl border border-[#ded8c8] bg-white text-xs font-bold text-center tabular-nums outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Catatan / Alasan Keputusan */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#2c2e2a]">Catatan Petugas (Wajib jika Koreksi / Tolak)</span>
                      <span
                        className={`text-[10.5px] font-bold px-2 py-0.2 rounded ${
                          reasonLen >= 10
                            ? 'bg-[#eff8eb] text-[#22531c]'
                            : 'bg-[#fef3c7] text-[#92400e]'
                        }`}
                      >
                        {reasonLen}/10 karakter
                      </span>
                    </div>

                    <textarea
                      rows={2}
                      value={reasonText}
                      onChange={(e) => setReasonText(e.target.value)}
                      placeholder="Tulis alasan koreksi berat/kategori atau alasan penolakan..."
                      className="w-full p-2.5 rounded-xl border border-[#ded8c8] bg-white focus:border-[#26541a] text-xs font-semibold text-[#2c2e2a] outline-none"
                    />

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {QUICK_REASON_TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.tag}
                          type="button"
                          onClick={() => setReasonText(tpl.text)}
                          className="px-2.5 py-1 rounded-lg border border-[#ded8c8] bg-[#faf8f2] hover:bg-[#eff8eb] text-[11px] font-semibold text-[#2c2e2a] transition-colors cursor-pointer"
                        >
                          + {tpl.tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tombol Keputusan Meja Timbang */}
                  <div className="pt-2 border-t border-[#ede7d8] space-y-2.5">
                    <button
                      type="button"
                      disabled={isConfirmLocked}
                      onClick={() => handleDecision('KONFIRMASI')}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      {isConfirmLocked ? <Lock size={15} /> : <CheckCircle2 size={16} />}
                      <span>
                        {isConfirmLocked
                          ? 'Konfirmasi Terkunci (Selesaikan Cek Fisik Duplikat)'
                          : `Konfirmasi & Setujui Setoran (+${totalCreditKg} kg)`}
                      </span>
                    </button>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDecision('KOREKSI')}
                        className="py-2.5 px-2 rounded-xl bg-[#eff8eb] hover:bg-[#e1f3da] border border-[#c8e6bf] text-[#22531c] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Edit3 size={13} />
                        <span>Koreksi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecision('TOLAK')}
                        className="py-2.5 px-2 rounded-xl bg-[#fef2f2] hover:bg-[#fee2e2] border border-[#fecaca] text-[#991b1b] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <XCircle size={13} />
                        <span>Tolak</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecision('DUPLIKAT')}
                        className="py-2.5 px-2 rounded-xl bg-[#faf6eb] hover:bg-[#f5ebd1] border border-[#e9d8a6] text-[#92400e] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Copy size={13} />
                        <span>Duplikat</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grounded Footer Workbench */}
              <div className="px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#555850]">
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck size={15} className="text-[#16a34a] shrink-0" />
                  <span>
                    <strong>Jaminan Ledger ACID:</strong> Setiap keputusan menulis mutasi append-only & mencatat log_audit.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('history')}
                  className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <History size={13} />
                  <span>Lihat Riwayat Verifikasi</span>
                </button>
              </div>
            </section>
          )}
        </div>
      ) : (
        /* VIEW 2: TABEL BUKU KAS ANTREAN VERIFIKASI (LEBAR PENUH 100%) */
        <BankamiTable
          cardTitle="Buku Kas Antrean Verifikasi Meja Timbang Pos RW 04"
          cardSubtitle="Daftar lengkap setoran warga yang menunggu pemeriksaan fisik diurutkan berdasarkan prioritas risiko"
          selectedKey={activeItem?.id}
          onRowClick={(item) => selectQueueItem(item)}
          columns={[
            {
              key: 'id',
              label: 'Kode & Waktu Unggah',
              render: (q) => (
                <div className="space-y-1">
                  <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                    {q.id}
                  </strong>
                  <BankamiMetaLine label="Waktu" value={q.submittedAt} />
                  <BankamiMetaLine label="OCC" value={`Version v${q.version}`} />
                </div>
              ),
            },
            {
              key: 'memberName',
              label: 'Anggota Penyetor',
              render: (q) => (
                <div className="space-y-1">
                  <strong className="text-[#2c2e2a] block text-xs font-bold">
                    {q.memberName}
                  </strong>
                  <BankamiMetaLine label="Kode Warga" value={q.memberCode} />
                  <BankamiMetaLine
                    label="Kanal"
                    value={q.isManual ? 'Meja Timbang Manual' : 'Kamera AI Ponsel'}
                  />
                </div>
              ),
            },
            {
              key: 'priorityLabel',
              label: 'Tingkat Prioritas',
              render: (q) => (
                <div className="space-y-1">
                  <BankamiBadge variant={getPriorityBadgeVariant(q.priorityGroup)}>
                    {q.priorityLabel}
                  </BankamiBadge>
                  <div className="text-[11px] text-[#555850]">{q.pHashDistance}</div>
                </div>
              ),
            },
            {
              key: 'estimatedWeightKg',
              label: 'Prediksi AI & Berat',
              align: 'right',
              render: (q) => {
                const conf = Math.round((q.confidence || 0) * 100);
                return (
                  <div className="space-y-0.5 text-right">
                    <strong className="text-sm font-bold text-[#26541a] block">
                      {q.estimatedWeightKg.toFixed(1)} kg
                    </strong>
                    <span className="text-[11px] text-[#2c2e2a] font-semibold block">
                      {q.category}
                    </span>
                    <span
                      className={`text-[10.5px] font-bold ${
                        conf < 70 ? 'text-[#92400e]' : 'text-[#185e33]'
                      }`}
                    >
                      Confidence: {conf}%
                    </span>
                  </div>
                );
              },
            },
            {
              key: 'warningDetail',
              label: 'Forensik & Catatan AI',
              tinted: true,
              render: (q) => (
                <div className="space-y-1 max-w-xs">
                  <div className="text-xs text-[#2c2e2a] leading-snug">{q.warningDetail}</div>
                  <BankamiMetaLine label="Berkas" value={q.photoName} />
                </div>
              ),
            },
            {
              key: 'actions',
              label: 'Verifikasi',
              sortable: false,
              align: 'center',
              render: (q) => (
                <div className="flex items-center justify-center gap-2">
                  <BankamiActionBtn
                    icon={Scale}
                    label="Timbang"
                    onClick={() => {
                      selectQueueItem(q);
                      setViewMode('studio');
                    }}
                    title="Buka di Meja Timbang"
                  />
                </div>
              ),
            },
          ]}
          data={filteredQueue}
          keyField="id"
          footerRow={[
            { content: 'TOTAL ANTREAN MENUNGGU VERIFIKASI', colSpan: 3 },
            {
              content: (
                <strong className="text-sm font-bold text-[#26541a]">
                  ~{totalEstimatedKg.toFixed(1)} kg ({filteredQueue.length} Setoran)
                </strong>
              ),
              align: 'right',
            },
            {
              content: `${countPerluPerhatian} Perhatian • ${countDuplikat} Duplikat • ${countSiapTimbang} Normal`,
              align: 'center',
              colSpan: 2,
            },
          ]}
        />
      )}
    </div>
  );
};

export default StaffVerificationQueuePage;

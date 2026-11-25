import React, { useState } from 'react';
import {
  RefreshCw,
  ShieldCheck,
  History,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  ChevronRight,
  ArrowRight,
  User,
  Scale,
  FileText,
  Lock,
  PlusCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { EnterpriseDropdown } from '../components/StaffVisuals';
import {
  BankamiTable,
  BankamiBadge,
} from '../../../components/common/BankamiTable';

const CORRECTION_REASON_TEMPLATES = [
  {
    tag: 'Salah Ketik Desimal',
    text: 'Salah ketik angka desimal jarum timbangan duduk setelah setoran terkonfirmasi.',
  },
  {
    tag: 'Potongan Tara Karung',
    text: 'Penyesuaian potongan tara karung goni basah saat penimbangan fisik.',
  },
  {
    tag: 'Rekonsiliasi Buku Pos',
    text: 'Koreksi selisih pencatatan buku timbang fisik dengan mutasi saldo warga.',
  },
];

const PRESET_DELTAS = ['0.1', '0.2', '0.3', '0.5', '1.0'];

/**
 * StaffBalanceCorrectionPage - Halaman 5: Pengajuan Koreksi Saldo (/staff/balance-corrections)
 * Standar Desain Executive Ledger & Buku Kas Hijau:
 * Mengubah konsep side-by-side yang bertumpuk sempit menjadi Layout Terstruktur Vertikal yang Luas:
 * 1. 2-Layer Structured Ledger Header dengan Stepper Maker-Checker (FR-40 s/d FR-42).
 * 2. 4 Kartu KPI Ringkasan Tiket Koreksi Pos.
 * 3. Formulir Pengajuan Tiket Lebar Penuh (2-Kolom Horizontal Lega yang Dapat Ditutup/Buka).
 * 4. Tabel Monitor Tiket Koreksi Saldo 100% Full-Width (Bebas Sempit & Bebas Scrollbar).
 */
export const StaffBalanceCorrectionPage = ({
  corrMember,
  setCorrMember,
  corrRef,
  setCorrRef,
  corrSign,
  setCorrSign,
  corrVal,
  setCorrVal,
  corrReason,
  setCorrReason,
  correctionFilter = 'ALL',
  setCorrectionFilter,
  filteredCorrections = [],
  corrections = [],
  membersList = [],
  historyList = [],
  errorMsg,
  setErrorMsg,
  handleCorrectionSubmit,
  setActiveTab,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(true);

  const allCorrections = corrections.length > 0 ? corrections : filteredCorrections;

  const countDiajukan = allCorrections.filter((c) => c.status === 'Diajukan').length;
  const countDisetujui = allCorrections.filter((c) => c.status === 'Disetujui').length;
  const countDitolak = allCorrections.filter((c) => c.status === 'Ditolak').length;

  const selectedMemberObj =
    membersList.find((m) => corrMember?.includes(m.code)) ||
    membersList[0] || { balanceKg: 14.8, name: 'Bu Sari' };

  const currentBalance = selectedMemberObj.balanceKg || 0;
  const deltaAmount = parseFloat(corrVal) || 0;
  const signedDelta = corrSign === '-' ? -deltaAmount : deltaAmount;
  const projectedBalance = Math.max(0, parseFloat((currentBalance + signedDelta).toFixed(1)));
  const reasonLen = (corrReason || '').trim().length;

  const memberDropdownOptions = membersList.map((m) => {
    const initials = m.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return {
      value: `${m.code} (${m.name})`,
      label: `${m.code} — ${m.name}`,
      sublabel: `${m.rt} • ${m.totalDeposits || 0}x Setoran Terverifikasi`,
      badge: `Saldo: ${m.balanceKg} kg`,
      badgeBg: '#eff8eb',
      badgeColor: '#22531c',
      avatarText: initials,
      avatarBg: m.status?.includes('Manual') ? '#2c2e2a' : '#26541a',
    };
  });

  const depositRefOptions = [
    {
      value: '',
      label: 'Tanpa Referensi Khusus (Penyesuaian Umum)',
      sublabel: 'Gunakan jika koreksi tidak terikat pada satu setoran spesifik',
      code: 'GEN',
      codeBg: '#faf8f2',
      codeColor: '#555850',
    },
    ...historyList.map((h) => ({
      value: h.id,
      label: `${h.id} — ${h.category}`,
      sublabel: `${h.member} • ${h.date}`,
      code: h.id.split('-')[0] || 'SET',
      codeBg: '#eff8eb',
      codeColor: '#26541a',
      badge: `${h.weightKg} kg`,
      badgeBg: '#faf8f2',
      badgeColor: '#2c2e2a',
    })),
  ];

  const getTicketBadgeVariant = (status) => {
    if (status === 'Disetujui') return 'solid-green';
    if (status === 'Ditolak') return 'danger';
    return 'warning';
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER PENGAJUAN KOREKSI SALDO (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <RefreshCw size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Pengajuan & Monitor Koreksi Saldo
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                  Dual-Control Maker-Checker (FR-40)
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Mekanisme perbaikan salah catat berat secara append-only. Pengurus mengajukan tiket (Maker) untuk diotorisasi oleh Superadmin (Checker).
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsFormOpen(!isFormOpen)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isFormOpen
                  ? 'bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3]'
                  : 'bg-[#26541a] hover:bg-[#1a3c11] text-white shadow-xs'
              }`}
            >
              {isFormOpen ? <ChevronUp size={14} /> : <PlusCircle size={14} />}
              <span>{isFormOpen ? 'Sembunyikan Formulir' : '+ Ajukan Koreksi Baru'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('history')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#faf8f2] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <History size={14} className="text-[#26541a]" />
              <span>Riwayat Setoran</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Stepper Alur Dual-Control Maker-Checker */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="inline-flex items-center gap-1.5 font-bold text-[#26541a]">
              <span className="w-4 h-4 rounded-full bg-[#26541a] text-white text-[10px] flex items-center justify-center font-extrabold">
                1
              </span>
              <span>Pengurus Mengajukan (Maker)</span>
            </div>
            <ArrowRight size={12} className="text-[#a09c8f]" />
            <div className="inline-flex items-center gap-1.5 font-semibold text-[#8a6116]">
              <span className="w-4 h-4 rounded-full bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] text-[10px] flex items-center justify-center font-extrabold">
                2
              </span>
              <span>Otorisasi Superadmin (Checker)</span>
            </div>
            <ArrowRight size={12} className="text-[#a09c8f]" />
            <div className="inline-flex items-center gap-1.5 font-semibold text-[#555850]">
              <span className="w-4 h-4 rounded-full bg-white text-[#555850] border border-[#ded8c8] text-[10px] flex items-center justify-center font-extrabold">
                3
              </span>
              <span>Mutasi Baru ACID (Append-Only)</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Aturan Segregasi Tugas: Pengurus dilarang menyetujui tiketnya sendiri</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN TIKET KOREKSI POS (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Tiket Diajukan */}
        <button
          type="button"
          onClick={() => setCorrectionFilter('ALL')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${correctionFilter === 'ALL'
            ? 'border-[#26541a] ring-1 ring-[#26541a]'
            : 'border-[#ded8c8] hover:border-[#26541a]'
            }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                  <RefreshCw size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Total Tiket Koreksi</div>
                  <div className="text-[11px] text-[#7a7d75]">Akumulasi pengajuan pos</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                Pos RW 04
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {allCorrections.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Tiket Terdaftar</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Semua status tiket</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>

        {/* Card 2: Menunggu Persetujuan Superadmin */}
        <button
          type="button"
          onClick={() => setCorrectionFilter('DIAJUKAN')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${correctionFilter === 'DIAJUKAN'
            ? 'border-[#d97706] ring-1 ring-[#d97706]'
            : 'border-[#ded8c8] hover:border-[#d97706]'
            }`}
        >
          <div className="p-5 pb-4 w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#d97706] flex items-center justify-center shrink-0">
                  <Clock size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Menunggu Otorisasi</div>
                  <div className="text-[11px] text-[#7a7d75]">Review Superadmin</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                Pending
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#92400e] tabular-nums leading-none">
                {countDiajukan}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Menunggu Checker</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter tiket diajukan</span>
            <ChevronRight size={13} className="text-[#92400e]" />
          </div>
        </button>

        {/* Card 3: Disetujui Superadmin */}
        <button
          type="button"
          onClick={() => setCorrectionFilter('DISETUJUI')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${correctionFilter === 'DISETUJUI'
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
                  <div className="text-xs font-bold text-[#2c2e2a]">Disetujui Superadmin</div>
                  <div className="text-[11px] text-[#7a7d75]">Tercatat di mutasi_saldo</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0]">
                Disetujui
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {countDisetujui}
              </span>
              <span className="text-xs font-bold text-[#185e33]">Saldo Terkoreksi</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter tiket disetujui</span>
            <ChevronRight size={13} className="text-[#26541a]" />
          </div>
        </button>

        {/* Card 4: Ditolak Superadmin */}
        <button
          type="button"
          onClick={() => setCorrectionFilter('DITOLAK')}
          className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col justify-between cursor-pointer ${correctionFilter === 'DITOLAK'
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
                  <div className="text-xs font-bold text-[#2c2e2a]">Ditolak Superadmin</div>
                  <div className="text-[11px] text-[#7a7d75]">Dibatalkan & tersimpan log</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fee2e2] text-[#991b1b] border border-[#fecaca]">
                Ditolak
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#991b1b] tabular-nums leading-none">
                {countDitolak}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Pengajuan Ditolak</span>
            </div>
          </div>
          <div className="w-full px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
            <span>Filter tiket ditolak</span>
            <ChevronRight size={13} className="text-[#991b1b]" />
          </div>
        </button>
      </div>

      {/* Alert Error Pengajuan */}
      {errorMsg && (
        <div
          role="alert"
          className="bg-[#fef2f2] border border-[#fca5a5] text-[#991b1b] px-5 py-3.5 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={16} className="text-[#dc2626] shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg && setErrorMsg('')}
            className="font-extrabold text-[#991b1b] hover:text-black px-1.5 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 3. FORMULIR PENGAJUAN TIKET LEBAR PENUH (LUAS & TIDAK BERTUMPUK DI SISI) */}
      {isFormOpen && (
        <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm animate-in fade-in duration-200">
          <div className="p-4 sm:px-6 sm:py-3.5 bg-[#faf8f2] border-b border-[#ded8c8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#26541a]" />
              <h3 className="text-xs sm:text-sm font-extrabold text-[#2c2e2a] uppercase tracking-wider">
                Formulir Pengajuan Tiket Koreksi Saldo (Maker)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="text-xs font-semibold text-[#686b63] hover:text-[#2c2e2a] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Sembunyikan</span>
              <ChevronUp size={14} />
            </button>
          </div>

          <form onSubmit={handleCorrectionSubmit} className="p-5 sm:p-6 space-y-5">
            {/* Grid 2-Kolom yang Luas & Nyaman */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* Kolom Kiri: Warga, Referensi, & Alasan */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2c2e2a]">
                    1. Warga Penyetor Terdampak
                  </label>
                  <EnterpriseDropdown
                    value={corrMember}
                    onChange={setCorrMember}
                    options={memberDropdownOptions}
                    searchable={true}
                    searchPlaceholder="Cari nama warga atau kode ANG..."
                    headerLabel="Buku Induk Anggota Pos RW 04"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2c2e2a]">
                    2. Referensi Transaksi Setoran Terkait
                  </label>
                  <EnterpriseDropdown
                    value={corrRef}
                    onChange={setCorrRef}
                    options={depositRefOptions}
                    searchable={true}
                    searchPlaceholder="Pilih kode setoran..."
                    headerLabel="Pilih Transaksi Setoran"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2c2e2a]">
                    <span>3. Alasan Tertulis Wajib (Minimal 10 Karakter)</span>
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
                    rows={3}
                    value={corrReason}
                    onChange={(e) => setCorrReason(e.target.value)}
                    placeholder="Jelaskan bukti dan penyebab salah catat berat setelah setoran terkonfirmasi..."
                    className="w-full p-3 rounded-xl border border-[#ded8c8] bg-[#faf8f2] focus:bg-white focus:border-[#26541a] text-xs font-semibold text-[#2c2e2a] outline-none transition-colors"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    {CORRECTION_REASON_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.tag}
                        type="button"
                        onClick={() => setCorrReason(tpl.text)}
                        className="px-2.5 py-1 rounded-lg border border-[#ded8c8] bg-[#faf8f2] hover:bg-[#eff8eb] text-[10.5px] font-semibold text-[#2c2e2a] transition-colors cursor-pointer"
                      >
                        + {tpl.tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Arah, Nominal, Pratinjau Dampak Saldo, & Submit */}
              <div className="space-y-4 bg-[#faf8f2] p-5 rounded-xl border border-[#ded8c8]">
                {/* Arah Penyesuaian Saldo */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2c2e2a]">
                    4. Arah Penyesuaian Saldo
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setCorrSign('+')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        corrSign === '+'
                          ? 'bg-[#eff8eb] border-[#26541a] text-[#22531c] ring-1 ring-[#26541a]'
                          : 'bg-white border-[#ded8c8] text-[#555850] hover:bg-[#faf8f2]'
                      }`}
                    >
                      <span>+ Tambah Saldo (Kredit)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCorrSign('-')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        corrSign === '-'
                          ? 'bg-[#fef2f2] border-[#dc2626] text-[#991b1b] ring-1 ring-[#dc2626]'
                          : 'bg-white border-[#ded8c8] text-[#555850] hover:bg-[#faf8f2]'
                      }`}
                    >
                      <span>− Kurangi Saldo (Debet)</span>
                    </button>
                  </div>
                </div>

                {/* Nominal Selisih Berat */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2c2e2a]">
                    5. Nominal Selisih Berat (kg)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCorrVal((v) =>
                          Math.max(0.1, parseFloat((parseFloat(v || 0.2) - 0.1).toFixed(1))).toString()
                        )
                      }
                      title="Kurangi 0.1 kg"
                      className="w-10 h-10 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-lg font-black flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      −
                    </button>
                    <div className="relative flex-1">
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        value={corrVal}
                        onChange={(e) => setCorrVal(e.target.value)}
                        className="w-full h-10 pr-10 pl-3 rounded-xl border-2 border-[#26541a] bg-white text-[#26541a] text-lg font-black text-center tabular-nums outline-none"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10.5px] font-black text-[#26541a] bg-[#eff8eb] px-1.5 py-0.5 rounded uppercase pointer-events-none">
                        KG
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setCorrVal((v) =>
                          parseFloat((parseFloat(v || 0.2) + 0.1).toFixed(1)).toString()
                        )
                      }
                      title="Tambah 0.1 kg"
                      className="w-10 h-10 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-lg font-black flex items-center justify-center transition-all cursor-pointer shrink-0"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    {PRESET_DELTAS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCorrVal(preset)}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                          parseFloat(corrVal) === parseFloat(preset)
                            ? 'bg-[#26541a] text-white border-[#26541a]'
                            : 'bg-white border-[#ded8c8] text-[#555850] hover:bg-[#faf8f2]'
                        }`}
                      >
                        {preset} kg
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pratinjau Dampak Saldo Warga */}
                <div className="p-3.5 rounded-xl bg-white border border-[#ded8c8] space-y-2 text-xs">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                    Pratinjau Dampak Saldo Warga
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-[#faf8f2] p-2 rounded-lg border border-[#ede7d8]">
                      <div className="text-[10px] text-[#7a7d75]">Saldo Saat Ini</div>
                      <strong className="text-xs text-[#2c2e2a] tabular-nums block mt-0.5">
                        {currentBalance.toFixed(1)} kg
                      </strong>
                    </div>
                    <div className="bg-[#faf8f2] p-2 rounded-lg border border-[#ede7d8]">
                      <div className="text-[10px] text-[#7a7d75]">Delta Koreksi</div>
                      <strong
                        className={`text-xs tabular-nums block mt-0.5 ${
                          corrSign === '+' ? 'text-[#185e33]' : 'text-[#dc2626]'
                        }`}
                      >
                        {corrSign}{deltaAmount.toFixed(1)} kg
                      </strong>
                    </div>
                    <div className="bg-[#faf8f2] p-2 rounded-lg border border-[#ede7d8]">
                      <div className="text-[10px] text-[#7a7d75]">Estimasi Baru</div>
                      <strong className="text-xs text-[#26541a] tabular-nums block mt-0.5">
                        {projectedBalance.toFixed(1)} kg
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                  >
                    <RefreshCw size={14} />
                    <span>Kirim Tiket Pengajuan ke Superadmin (Maker) →</span>
                  </button>
                  <div className="text-[11px] text-[#7a7d75] text-center mt-2">
                    Tiket masuk ke antrean review Superadmin. Pengurus dilarang menyetujui tiket sendiri (FR-41).
                  </div>
                </div>
              </div>
            </div>
          </form>
        </section>
      )}

      {/* 4. TABEL MONITOR TIKET KOREKSI SALDO (100% LEBAR PENUH) */}
      <BankamiTable
        cardTitle="Buku Monitor Tiket Koreksi Pos RW 04"
        cardSubtitle="Daftar lengkap seluruh tiket pengajuan koreksi saldo yang diajukan oleh pengurus pos untuk diotorisasi oleh Superadmin."
        searchPlaceholder="Cari ID tiket, nama warga, atau alasan..."
        columns={[
          {
            key: 'id',
            label: 'Tiket & Waktu Pengajuan',
            render: (c) => (
              <div className="space-y-0.5">
                <strong className="text-[#26541a] block font-mono font-extrabold text-xs sm:text-[13px]">
                  {c.id}
                </strong>
                <span className="text-[11px] text-[#686b63] block">{c.submittedAt}</span>
              </div>
            ),
          },
          {
            key: 'member',
            label: 'Warga Penyetor & Referensi',
            render: (c) => (
              <div className="space-y-0.5">
                <strong className="text-[#2c2e2a] block font-bold text-xs sm:text-[13px]">
                  {c.member}
                </strong>
                <span className="text-[11px] text-[#7a7d75] block">
                  Ref: {c.depositRef || 'Penyesuaian Umum'}
                </span>
              </div>
            ),
          },
          {
            key: 'deltaKg',
            label: 'Delta Koreksi',
            align: 'right',
            render: (c) => (
              <strong
                className={`font-black text-sm tabular-nums block ${
                  String(c.deltaKg).startsWith('+') ? 'text-[#185e33]' : 'text-[#dc2626]'
                }`}
              >
                {c.deltaKg}
              </strong>
            ),
          },
          {
            key: 'reason',
            label: 'Alasan Tertulis Pengurus',
            tinted: true,
            render: (c) => (
              <div className="space-y-1 max-w-md">
                <p className="text-xs text-[#2c2e2a] leading-snug italic">
                  "{c.reason}"
                </p>
                {c.checkerNote && (
                  <div className="text-[10.5px] text-[#7a7d75] flex items-center gap-1 font-semibold">
                    <span>Checker Superadmin: {c.checkerNote}</span>
                  </div>
                )}
              </div>
            ),
          },
          {
            key: 'status',
            label: 'Status Otorisasi',
            align: 'center',
            render: (c) => (
              <div className="space-y-0.5">
                <BankamiBadge variant={getTicketBadgeVariant(c.status)}>
                  {c.status}
                </BankamiBadge>
                <div className="text-[10px] text-[#7a7d75]">
                  {c.status === 'Disetujui' ? 'Saldo Berubah' : c.status === 'Diajukan' ? 'Review Admin' : 'Dibatalkan'}
                </div>
              </div>
            ),
          },
        ]}
        data={filteredCorrections}
        keyField="id"
        footerRow={[
          { content: 'TOTAL TIKET KOREKSI SALDO POS RW 04', colSpan: 2 },
          {
            content: (
              <strong className="text-sm font-bold text-[#26541a]">
                {filteredCorrections.length} Tiket
              </strong>
            ),
            align: 'right',
          },
          {
            content: `${countDiajukan} Menunggu Otorisasi • ${countDisetujui} Disetujui • ${countDitolak} Ditolak`,
            align: 'center',
            colSpan: 2,
          },
        ]}
      />
    </div>
  );
};

export default StaffBalanceCorrectionPage;

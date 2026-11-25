import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Users,
  Scale,
  Clock,
  MapPin,
  ShieldCheck,
  LayoutGrid,
  Table as TableIcon,
  ChevronRight,
  Printer,
  FileSpreadsheet,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * CoordinatorWasteBanksPage - Halaman 2: Daftar & Status Bank Sampah (/coordinator/waste-banks)
 * Struktur UI/UX Clean Master-Detail Ledger & Tabel Buku Kas Hijau.
 * 100% Sesuai FITUR.md Bab 4.2.2 (FR-61) & Batasan Privasi Zero PII (FR-63 / NFR-05).
 */
export const CoordinatorWasteBanksPage = ({
  wasteBanks,
  searchQuery = '',
  setActiveTab,
}) => {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedBankId, setSelectedBankId] = useState(wasteBanks[0]?.id || 'BS-RW04-01');
  const [viewMode, setViewMode] = useState('studio'); // 'studio' | 'table'

  const filteredBanks = wasteBanks.filter((wb) => {
    const matchSearch =
      wb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wb.coverage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wb.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (statusFilter === 'ALL') return true;
    return wb.status.toUpperCase() === statusFilter;
  });

  const activeBank =
    filteredBanks.find((wb) => wb.id === selectedBankId) ||
    filteredBanks[0] ||
    wasteBanks.find((wb) => wb.id === selectedBankId) ||
    wasteBanks[0];

  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);
  const totalWeight = wasteBanks.reduce((acc, w) => acc + w.totalWeightKg, 0);
  const activeCount = wasteBanks.filter((w) => w.status === 'Aktif').length;
  const inactiveCount = wasteBanks.filter((w) => w.status !== 'Aktif').length;
  const avgPerMemberRW = totalMembers > 0 ? totalWeight / totalMembers : 0;

  return (
    <div className="space-y-6">
      {/* 1. HEADER PENGAWASAN POS (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul 1 Baris + Switcher Tampilan */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Building2 size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Daftar & Status Unit Pos Bank Sampah
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {wasteBanks.length} Unit Pos RW 04
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pemantauan jadwal penimbangan, cakupan wilayah RT, dan kontribusi tonase tiap pos bank sampah.
              </p>
            </div>
          </div>

          {/* Action & View Mode Switcher Sejajar Horizontal */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex bg-[#f4efe2] p-1 rounded-xl border border-[#ded8c8]">
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'studio'
                  ? 'bg-[#26541a] text-white shadow-xs'
                  : 'text-[#5d6058] hover:text-[#2c2e2a]'
                  }`}
              >
                <LayoutGrid size={13} />
                <span>Studio Pos</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'table'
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
              onClick={() => setActiveTab('reports')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2 rounded-xl transition-all"
            >
              <FileSpreadsheet size={14} className="text-[#26541a]" />
              <span>Rekap Laporan</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Filter Status Terintegrasi & Ringkasan Agregat */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#80827f] font-medium mr-1">Filter Status:</span>
            {[
              { id: 'ALL', label: 'Semua Pos', count: wasteBanks.length, dot: null },
              { id: 'AKTIF', label: 'Aktif Beroperasi', count: activeCount, dot: 'bg-[#16a34a]' },
              { id: 'NONAKTIF', label: 'Evaluasi Jadwal', count: inactiveCount, dot: 'bg-[#dc2626]' },
            ].map((tab) => {
              const isSelected = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all border ${isSelected
                    ? 'bg-white text-[#2c2e2a] border-[#26541a] shadow-2xs'
                    : 'bg-transparent text-[#686b63] border-transparent hover:bg-[#ede7d8]/60 hover:text-[#2c2e2a]'
                    }`}
                >
                  {tab.dot && <span className={`w-1.5 h-1.5 rounded-full ${tab.dot}`} />}
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] ${isSelected ? 'bg-[#eff8eb] text-[#26541a]' : 'bg-[#e8e2d2] text-[#555850]'
                      }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Summary Totals Inline */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#555850]">
            <span>
              Partisipasi: <strong className="text-[#2c2e2a] font-bold">{totalMembers} Warga</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span>
              Total Tonase:{' '}
              <strong className="text-[#26541a] font-bold">
                {totalWeight.toLocaleString('id-ID', { minimumFractionDigits: 1 })} kg
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* 2. WORKSPACE UTAMA: STUDIO MASTER-DETAIL ATAU TABEL BUKU KAS */}
      {viewMode === 'studio' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* PANEL KIRI: DIREKTORI UNIT POS TERPADU (4 KOLOM) */}
          <section className="lg:col-span-4 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              {/* Header Direktori */}
              <div className="px-5 py-3.5 bg-[#26541a] text-white flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide">
                  Direktori Pos RW 04 ({filteredBanks.length})
                </span>
                <span className="text-[11px] text-white/80 font-medium">
                  Pilih unit pos
                </span>
              </div>

              {/* Daftar Baris Pos (Divided List, Bebas Kotak Ganda) */}
              {filteredBanks.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#7a7d75] space-y-2">
                  <div>Tidak ada unit pos yang sesuai dengan filter.</div>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('ALL')}
                    className="text-[#26541a] font-bold hover:underline"
                  >
                    Tampilkan semua pos
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#ede7d8]">
                  {filteredBanks.map((wb) => {
                    const isSelected = wb.id === activeBank?.id;
                    const isActive = wb.status === 'Aktif';
                    const sharePct = Math.round((wb.totalWeightKg / totalWeight) * 100);

                    return (
                      <button
                        key={wb.id}
                        type="button"
                        onClick={() => setSelectedBankId(wb.id)}
                        className={`w-full text-left p-4 transition-all relative flex flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#26541a] ${isSelected
                          ? 'bg-[#f4f9f0]'
                          : 'bg-white hover:bg-[#faf8f2]'
                          }`}
                      >
                        {/* Indikator Garis Kiri Saat Aktif */}
                        {isSelected && (
                          <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#26541a]" />
                        )}

                        {/* Baris 1: Nama Pos & Tonase */}
                        <div className="flex items-start justify-between gap-2 pl-1">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${isActive ? 'bg-[#16a34a]' : 'bg-[#dc2626]'
                                  }`}
                              />
                              <h3
                                className={`text-xs sm:text-[13px] font-bold truncate ${isSelected ? 'text-[#26541a]' : 'text-[#2c2e2a]'
                                  }`}
                              >
                                {wb.name}
                              </h3>
                            </div>
                            <div className="text-[11px] text-[#6b6e66] mt-0.5 pl-4">
                              ID: <span className="font-mono">{wb.id}</span> • {wb.coverage}
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <strong className="text-xs sm:text-[13px] font-extrabold text-[#26541a] tabular-nums block">
                              {wb.totalWeightKg} kg
                            </strong>
                            <span className="text-[10.5px] font-semibold text-[#686b63]">
                              {wb.activeMembers} Warga
                            </span>
                          </div>
                        </div>

                        {/* Baris 2: Inline Progress Kontribusi & Jadwal */}
                        <div className="pl-5 space-y-1.5">
                          <div className="w-full h-1.5 bg-[#e9e3d3] rounded-full overflow-hidden">
                            <div
                              style={{ width: `${sharePct}%` }}
                              className={`h-full rounded-full transition-all ${isActive
                                ? isSelected
                                  ? 'bg-[#26541a]'
                                  : 'bg-[#5a9a3b]'
                                : 'bg-[#b91c1c]/60'
                                }`}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[10.5px] text-[#686b63]">
                            <span className="truncate max-w-[180px]">{wb.schedule}</span>
                            <span className="font-bold text-[#2c2e2a] shrink-0">
                              {sharePct}% RW
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Direktori Kiri */}
            <div className="px-5 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
              <span>Cakupan: RT 01 s/d RT 05</span>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1"
              >
                <span>Buka Tabel Penuh</span>
                <ChevronRight size={12} />
              </button>
            </div>
          </section>

          {/* PANEL KANAN: LEMBAR INSPEKSI OPERASIONAL POS (8 KOLOM) */}
          <div className="lg:col-span-8 flex">
            {activeBank ? (
              <section className="w-full bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                {/* 1. Header Pos Terpilih */}
                <div className="p-5 sm:px-6 sm:py-5 bg-[#faf8f2] border-b border-[#ede7d8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${activeBank.status === 'Aktif'
                        ? 'bg-[#eff8eb] border-[#c8e6bf] text-[#26541a]'
                        : 'bg-[#fef2f2] border-[#fecaca] text-[#991b1b]'
                        }`}
                    >
                      <Building2 size={21} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#2c2e2a]">
                          {activeBank.name}
                        </h3>
                        <BankamiBadge
                          variant={activeBank.status === 'Aktif' ? 'solid-green' : 'danger'}
                        >
                          {activeBank.status === 'Aktif' ? 'Aktif Beroperasi' : 'Nonaktif'}
                        </BankamiBadge>
                      </div>
                      <div className="text-xs text-[#686b66] mt-0.5 flex flex-wrap items-center gap-2">
                        <span>
                          Kode Unit: <strong className="font-mono text-[#2c2e2a]">{activeBank.id}</strong>
                        </span>
                        <span className="text-[#d0cbbe]">•</span>
                        <span>
                          Wilayah: <strong className="text-[#2c2e2a]">{activeBank.coverage}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                    <BankamiActionBtn
                      icon={Printer}
                      label="Rekap Pos"
                      onClick={() => setActiveTab('reports')}
                      title="Buka Rekapitulasi Pos"
                    />
                  </div>
                </div>

                {/* 2. Isi Utama Lembar Inspeksi */}
                <div className="p-5 sm:p-6 space-y-6 flex-1">
                  {/* A. 3 Kartu Metrik Performa Pos (Dengan Konteks & Progress) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Metrik 1: Tonase Pos */}
                    <div className="p-4 rounded-xl border border-[#e5dfcf] bg-[#fcfbf8] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#555850]">Akumulasi Tonase</span>
                        <Scale size={14} className="text-[#26541a]" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[#26541a] tabular-nums">
                          {activeBank.totalWeightKg}
                        </span>
                        <span className="text-xs font-bold text-[#185e33]">kg</span>
                      </div>
                      <div className="space-y-1 pt-0.5">
                        <div className="w-full h-1.5 bg-[#ebe5d5] rounded-full overflow-hidden">
                          <div
                            style={{
                              width: `${Math.round((activeBank.totalWeightKg / totalWeight) * 100)}%`,
                            }}
                            className="h-full bg-[#26541a] rounded-full"
                          />
                        </div>
                        <span className="text-[11px] text-[#686b63] block">
                          <strong className="text-[#2c2e2a]">
                            {((activeBank.totalWeightKg / totalWeight) * 100).toFixed(1)}%
                          </strong>{' '}
                          dari total RW 04
                        </span>
                      </div>
                    </div>

                    {/* Metrik 2: Warga Aktif Pos */}
                    <div className="p-4 rounded-xl border border-[#e5dfcf] bg-[#fcfbf8] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#555850]">Warga Berpartisipasi</span>
                        <Users size={14} className="text-[#26541a]" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[#2c2e2a] tabular-nums">
                          {activeBank.activeMembers}
                        </span>
                        <span className="text-xs font-bold text-[#686b63]">Warga</span>
                      </div>
                      <div className="space-y-1 pt-0.5">
                        <div className="w-full h-1.5 bg-[#ebe5d5] rounded-full overflow-hidden">
                          <div
                            style={{
                              width: `${Math.round((activeBank.activeMembers / totalMembers) * 100)}%`,
                            }}
                            className="h-full bg-[#5a9a3b] rounded-full"
                          />
                        </div>
                        <span className="text-[11px] text-[#686b63] block">
                          <strong className="text-[#2c2e2a]">
                            {((activeBank.activeMembers / totalMembers) * 100).toFixed(1)}%
                          </strong>{' '}
                          partisipasi warga RW
                        </span>
                      </div>
                    </div>

                    {/* Metrik 3: Rata-rata per Warga */}
                    <div className="p-4 rounded-xl border border-[#e5dfcf] bg-[#fcfbf8] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#555850]">Rata-rata Setoran</span>
                        <CheckCircle2 size={14} className="text-[#26541a]" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[#2c2e2a] tabular-nums">
                          {(activeBank.totalWeightKg / activeBank.activeMembers)
                            .toFixed(1)
                            .replace('.', ',')}
                        </span>
                        <span className="text-xs font-bold text-[#686b63]">kg / warga</span>
                      </div>
                      <div className="pt-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                          Rata-rata RW: {avgPerMemberRW.toFixed(1).replace('.', ',')} kg/warga
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* B. Rincian Operasional & Logistik Pos (Ledger Grid 2x2) */}
                  <div className="border border-[#e2ddd0] rounded-xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#faf8f2] border-b border-[#e2ddd0] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2c2e2a]">
                        Rincian Jadwal & Operasional Meja Timbang
                      </span>
                      <span className="text-[11px] text-[#686b63]">
                        Data Terverifikasi Pengurus
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#e2ddd0]">
                      {/* Kolom Kiri */}
                      <div className="divide-y divide-[#e2ddd0]">
                        <div className="p-3.5 flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-[#eff8eb] text-[#26541a] shrink-0">
                            <Clock size={15} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] text-[#7a7d75] font-medium">
                              Jadwal Sesi Penimbangan
                            </div>
                            <div className="text-xs font-bold text-[#2c2e2a] mt-0.5">
                              {activeBank.schedule}
                            </div>
                          </div>
                        </div>

                        <div className="p-3.5 flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-[#eff8eb] text-[#26541a] shrink-0">
                            <MapPin size={15} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] text-[#7a7d75] font-medium">
                              Cakupan Rukun Tetangga (RT)
                            </div>
                            <div className="text-xs font-bold text-[#2c2e2a] mt-0.5">
                              Wilayah {activeBank.coverage} (RW 04 Rawasari)
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Kolom Kanan */}
                      <div className="divide-y divide-[#e2ddd0]">
                        <div className="p-3.5 flex items-start gap-3">
                          <div
                            className={`p-2 rounded-lg shrink-0 ${activeBank.status === 'Aktif'
                              ? 'bg-[#eff8eb] text-[#26541a]'
                              : 'bg-[#fef2f2] text-[#991b1b]'
                              }`}
                          >
                            {activeBank.status === 'Aktif' ? (
                              <CheckCircle2 size={15} />
                            ) : (
                              <AlertCircle size={15} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] text-[#7a7d75] font-medium">
                              Status Layanan Warga
                            </div>
                            <div
                              className={`text-xs font-bold mt-0.5 ${activeBank.status === 'Aktif' ? 'text-[#185e33]' : 'text-[#991b1b]'
                                }`}
                            >
                              {activeBank.status === 'Aktif'
                                ? 'Menerima Setoran & Verifikasi Rutin'
                                : 'Penyesuaian Jadwal Pengurus Baru'}
                            </div>
                          </div>
                        </div>

                        <div className="p-3.5 flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-[#eff8eb] text-[#26541a] shrink-0">
                            <Scale size={15} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] text-[#7a7d75] font-medium">
                              Instrumen Meja Timbang
                            </div>
                            <div className="text-xs font-bold text-[#2c2e2a] mt-0.5">
                              Timbangan Fisik Terkalibrasi & Buku Kas Digital
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Grounded Footer Privasi Zero PII */}
                <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#555850]">
                  <div className="inline-flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#16a34a] shrink-0" />
                    <span>
                      <strong>Batasan Privasi Warga:</strong> Rincian saldo tabungan dan identitas rumah warga di pos ini disembunyikan.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('analytics')}
                    className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Analisis Material</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
              </section>
            ) : null}
          </div>
        </div>
      ) : (
        /* VIEW 2: TABEL DATA LENGKAP (FULL WIDTH 100% - GAYA BUKU KAS HIJAU) */
        <BankamiTable
          cardTitle="Buku Induk Unit Pos Bank Sampah RW 04"
          cardSubtitle="Daftar lengkap unit pos beserta jadwal operasional dan akumulasi tonase terverifikasi"
          columns={[
            {
              key: 'name',
              label: 'Unit Pos / Wilayah',
              render: (wb) => (
                <div className="space-y-1">
                  <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                    {wb.name}
                  </strong>
                  <BankamiMetaLine label="No. Unit" value={wb.id} />
                  <BankamiMetaLine label="Cakupan" value={wb.coverage} />
                </div>
              ),
            },
            {
              key: 'status',
              label: 'Status / Jenis',
              render: (wb) => (
                <div className="space-y-1.5">
                  <BankamiBadge variant={wb.status === 'Aktif' ? 'solid-green' : 'danger'}>
                    {wb.status === 'Aktif' ? 'Aktif' : 'Nonaktif'}
                  </BankamiBadge>
                  <div className="text-[11px] text-[#555850]">
                    {wb.status === 'Aktif' ? 'Sesi Rutin Berjalan' : 'Evaluasi Pengurus'}
                  </div>
                </div>
              ),
            },
            {
              key: 'totalWeightKg',
              label: 'Total Tonase',
              align: 'right',
              render: (wb) => {
                const pct = ((wb.totalWeightKg / totalWeight) * 100).toFixed(1);
                return (
                  <div className="space-y-0.5 text-right">
                    <strong className="text-sm font-bold text-[#26541a] block">
                      {wb.totalWeightKg} kg
                    </strong>
                    <span className="text-[11px] text-[#555850] font-semibold block">
                      {wb.activeMembers} Warga
                    </span>
                    <span className="text-[10.5px] text-[#185e33] font-bold">
                      {pct}% RW 04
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
                    label="Sesi"
                    value={wb.status === 'Aktif' ? 'Penimbangan Rutin' : 'Dalam Koordinasi'}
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
                    label="Inspeksi"
                    onClick={() => {
                      setSelectedBankId(wb.id);
                      setViewMode('studio');
                    }}
                    title="Buka Studio Inspeksi Pos"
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
          data={filteredBanks}
          keyField="id"
          selectedKey={activeBank?.id}
          footerRow={[
            { content: 'TOTAL AKUMULASI 4 POS RW 04', colSpan: 2 },
            {
              content: (
                <strong className="text-sm font-bold text-[#26541a]">
                  {totalWeight.toFixed(1)} kg ({totalMembers} Warga)
                </strong>
              ),
              align: 'right',
            },
            { content: `${activeCount} Pos Aktif • ${inactiveCount} Evaluasi`, align: 'center', colSpan: 2 },
          ]}
        />
      )}
    </div>
  );
};

export default CoordinatorWasteBanksPage;

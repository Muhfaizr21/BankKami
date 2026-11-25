import React from 'react';
import {
  Layers,
  Building2,
  Users,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  FileText,
  Settings,
  ChevronRight,
  AlertTriangle,
  Scale,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * AdminOverviewPage - Halaman 1: Ringkasan Eksekutif Sistem (/admin/dashboard)
 * Desain Baru BankKami:
 * - 2-Layer Structured Ledger Header
 * - 4 Executive KPI Cards
 * - Meja Otorisasi Dua Orang, Monitoring AI & Pintasan Tata Kelola
 * - Log Audit Global Terbaru & Parameter Aktif
 */
export const AdminOverviewPage = ({
  wasteBanks = [],
  corrections = [],
  auditLogs = [],
  userAccounts = [],
  cfgThreshold = '0.70',
  cfgMaxMb = '5',
  cfgTimeoutSec = '30',
  cfgRetentionDays = '90',
  handleDecisionCorrection,
  setActiveTab,
  displayName = 'Tim Pengelola',
  unitName = 'Kelurahan Sukamaju',
}) => {
  const activeWasteBanks = wasteBanks.filter((w) => w.active).length;

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN EKSEKUTIF (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul + Aksi */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Layers size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Ringkasan Eksekutif Sistem Global
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {unitName}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Tata kelola sistem terpusat, pengawasan Maker-Checker dual-control, jejak audit append-only permanen, dan monitoring model AI.
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('ai-monitoring')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <Cpu size={15} className="text-[#26541a]" />
              <span>Monitoring Kualitas AI</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('corrections')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <ShieldCheck size={15} />
              <span>Meja Koreksi Saldo ({corrections.length})</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Metadata & Kebijakan Integritas */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Otoritas Pengelola:</span>
              <strong className="text-[#2c2e2a] font-bold">{displayName}</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Audit Trail:</span>
              <strong className="text-[#2c2e2a] font-bold">Append-Only / Immutable</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Larangan Manipulasi Saldo Langsung Warga (Wajib Tiket Pengurus)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 EXECUTIVE KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Bank Sampah Aktif */}
        <button
          type="button"
          onClick={() => setActiveTab('waste-banks')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl p-5 transition-all shadow-sm hover:shadow-md group cursor-pointer flex flex-col justify-between"
        >
          <div className="space-y-3 w-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Building2 size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Bank Sampah Aktif</div>
                  <div className="text-[11px] text-[#7a7d75]">Unit Pos RW</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
                100% Siap
              </span>
            </div>
            <div>
              <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">
                {activeWasteBanks} / {wasteBanks.length} <span className="text-sm font-semibold text-[#71756d]">Unit</span>
              </div>
              <div className="text-[11px] text-[#26541a] font-semibold mt-0.5 flex items-center gap-1">
                <span>Kelola unit pos & penugasan</span>
                <ChevronRight size={11} />
              </div>
            </div>
          </div>
        </button>

        {/* Card 2: Pengguna Role RBAC */}
        <button
          type="button"
          onClick={() => setActiveTab('users')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl p-5 transition-all shadow-sm hover:shadow-md group cursor-pointer flex flex-col justify-between"
        >
          <div className="space-y-3 w-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#f4f1fe] border border-[#ded8fc] text-[#6d4ce6] group-hover:bg-[#6d4ce6] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Pengguna Role RBAC</div>
                  <div className="text-[11px] text-[#7a7d75]">Pengurus & Koordinator</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#f4f1fe] text-[#5538c8] border border-[#ded8fc]">
                Petugas
              </span>
            </div>
            <div>
              <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">
                {userAccounts.length} <span className="text-sm font-semibold text-[#71756d]">Akun</span>
              </div>
              <div className="text-[11px] text-[#5538c8] font-semibold mt-0.5 flex items-center gap-1">
                <span>Kelola akun & status lockout</span>
                <ChevronRight size={11} />
              </div>
            </div>
          </div>
        </button>

        {/* Card 3: Model Klasifikasi AI */}
        <button
          type="button"
          onClick={() => setActiveTab('ai-monitoring')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl p-5 transition-all shadow-sm hover:shadow-md group cursor-pointer flex flex-col justify-between"
        >
          <div className="space-y-3 w-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#effaf4] border border-[#c6edda] text-[#1f7a4c] group-hover:bg-[#1f7a4c] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Cpu size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Klasifikasi AI</div>
                  <div className="text-[11px] text-[#7a7d75]">TrashNet Pretrained</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#effaf4] text-[#1f7a4c] border border-[#c6edda]">
                91.8% Akurasi
              </span>
            </div>
            <div>
              <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">
                1.2 <span className="text-sm font-semibold text-[#71756d]">detik / job</span>
              </div>
              <div className="text-[11px] text-[#1f7a4c] font-semibold mt-0.5 flex items-center gap-1">
                <span>Tingkat koreksi 6.2% • Stabil</span>
                <ChevronRight size={11} />
              </div>
            </div>
          </div>
        </button>

        {/* Card 4: Tiket Koreksi Menunggu */}
        <button
          type="button"
          onClick={() => setActiveTab('corrections')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl p-5 transition-all shadow-sm hover:shadow-md group cursor-pointer flex flex-col justify-between"
        >
          <div className="space-y-3 w-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#fdf2f4] border border-[#fadce2] text-[#d9487b] group-hover:bg-[#d9487b] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Koreksi Menunggu</div>
                  <div className="text-[11px] text-[#7a7d75]">Maker-Checker</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                Pending
              </span>
            </div>
            <div>
              <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">
                {corrections.length} <span className="text-sm font-semibold text-[#71756d]">Tiket</span>
              </div>
              <div className="text-[11px] text-[#92400e] font-semibold mt-0.5 flex items-center gap-1">
                <span>Otorisasi Maker != Checker</span>
                <ChevronRight size={11} />
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* 3. BARIS TENGAH: MEJA OTORISASI SALDO, MONITORING AI, & PINTASAN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Kolom 1: Meja Otorisasi Koreksi Saldo Dua Orang */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#fef3c7] text-[#92400e] flex items-center justify-center">
                  <Scale size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-[#2c2e2a]">Persetujuan Koreksi Saldo</h3>
                  <p className="text-[10.5px] text-[#80827f]">Otorisasi Dua Orang (Maker-Checker)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('corrections')}
                className="text-[11px] font-bold text-[#26541a] hover:underline"
              >
                Buka Meja →
              </button>
            </div>

            <div className="mt-4">
              {corrections.length === 0 ? (
                <div className="p-6 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-center space-y-1">
                  <CheckCircle2 size={24} className="text-[#16a34a] mx-auto" />
                  <div className="text-xs font-bold text-[#2c2e2a]">Semua Pengajuan Bersih</div>
                  <p className="text-[11px] text-[#71756d]">
                    Tidak ada pengajuan koreksi saldo yang menunggu persetujuan.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {corrections.slice(0, 2).map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2c2e2a]">{c.id} • {c.memberName}</span>
                        <span className="text-xs font-extrabold text-[#92400e]">{c.deltaKg}</span>
                      </div>
                      <p className="text-[11px] text-[#555850] line-clamp-1">
                        Pengaju: {c.makerStaff} • "{c.reason}"
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleDecisionCorrection(c, true)}
                          className="flex-1 py-1.5 rounded-lg bg-[#26541a] hover:bg-[#1a3c11] text-white text-[11px] font-bold cursor-pointer"
                        >
                          Setujui (ACID)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDecisionCorrection(c, false)}
                          className="flex-1 py-1.5 rounded-lg bg-[#fee2e2] hover:bg-[#fecaca] text-[#dc2626] text-[11px] font-bold cursor-pointer"
                        >
                          Tolak
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="text-[10.5px] text-[#80827f] pt-2 border-t border-[#f0ebd9] flex items-center justify-between">
            <span>Standar ACID Supabase</span>
            <span className="font-semibold text-[#166534]">penyetuju_id != pengaju_id</span>
          </div>
        </div>

        {/* Kolom 2: Monitoring Kualitas Model AI */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#effaf4] text-[#1f7a4c] flex items-center justify-center">
                  <Cpu size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-[#2c2e2a]">Monitoring Kualitas AI</h3>
                  <p className="text-[10.5px] text-[#80827f]">Evaluasi Kejujuran Performa</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('ai-monitoring')}
                className="text-[11px] font-bold text-[#26541a] hover:underline"
              >
                Detail →
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Plastik PET (Prec. / Recall)</span>
                <strong className="text-[#1f7a4c] font-bold">94.2% / 91.5%</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Kardus & Kertas (Prec. / Recall)</span>
                <strong className="text-[#1f7a4c] font-bold">91.0% / 88.4%</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Selisih Bobot vs Timbangan</span>
                <strong className="text-[#2c2e2a] font-bold">Rata-rata ±0.18 kg</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#fee2e2]/60 border border-[#fecaca]">
                <span className="text-[#991b1b]">Foto Duplikat Terblokir</span>
                <strong className="text-[#dc2626] font-bold">3 Ditolak Sistem</strong>
              </div>
            </div>
          </div>

          <div className="text-[10.5px] text-[#80827f] pt-2 border-t border-[#f0ebd9] flex items-center justify-between">
            <span>Stanford TrashNet (2.527)</span>
            <span className="font-semibold text-[#1f7a4c]">Perceptual Hash Guard</span>
          </div>
        </div>

        {/* Kolom 3: Pintasan Tata Kelola Sistem */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="pb-3 border-b border-[#f0ebd9]">
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">Pintasan Tata Kelola Sistem</h3>
              <p className="text-[10.5px] text-[#80827f]">Akses Langsung Modul Kelurahan</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {[
                { label: 'Otorisasi Koreksi', tab: 'corrections', icon: ShieldCheck, color: 'text-[#26541a]' },
                { label: 'Log Audit Global', tab: 'audit', icon: FileText, color: 'text-[#6d4ce6]' },
                { label: 'Unit Bank Sampah', tab: 'waste-banks', icon: Building2, color: 'text-[#0284c7]' },
                { label: 'Manajemen Akun', tab: 'users', icon: Users, color: 'text-[#d9487b]' },
                { label: 'Master Kategori', tab: 'categories', icon: Layers, color: 'text-[#d97706]' },
                { label: 'Konfigurasi Sistem', tab: 'settings', icon: Settings, color: 'text-[#4f46e5]' },
              ].map((q) => {
                const IconComponent = q.icon;
                return (
                  <button
                    key={q.tab}
                    type="button"
                    onClick={() => setActiveTab(q.tab)}
                    className="p-3 rounded-xl bg-[#faf8f2] hover:bg-[#f0ebd9] border border-[#ede7d8] hover:border-[#ded8c8] text-left transition-all group cursor-pointer"
                  >
                    <IconComponent size={16} className={`${q.color} mb-1.5`} />
                    <div className="text-xs font-bold text-[#2c2e2a] leading-tight group-hover:text-[#26541a]">
                      {q.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[10.5px] text-[#80827f] pt-2 border-t border-[#f0ebd9] flex items-center justify-between">
            <span>Role RBAC Superadmin</span>
            <span className="font-semibold text-[#2c2e2a]">Kelurahan Sukamaju</span>
          </div>
        </div>
      </div>

      {/* 4. BARIS BAWAH: LOG AUDIT TERBARU & PARAMETER KONFIGURASI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Log Audit Global Append-Only Terbaru (2 Kolom Lebar) */}
        <div className="lg:col-span-2 bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">
                Log Audit Global Append-Only Terbaru (Immutable)
              </h3>
              <p className="text-[10.5px] text-[#80827f]">
                Rekaman transaksi permanen tanpa izin hapus (Read-Only)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className="text-[11px] font-bold text-[#26541a] hover:underline"
            >
              Lihat Semua Log →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#faf8f2] border-b border-[#ede7d8] text-[#80827f] font-bold">
                  <th className="py-2.5 px-3">ID & Waktu</th>
                  <th className="py-2.5 px-3">Pelaku</th>
                  <th className="py-2.5 px-3">Aksi</th>
                  <th className="py-2.5 px-3">Sebelum</th>
                  <th className="py-2.5 px-3">Sesudah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0ebd9]">
                {auditLogs.slice(0, 4).map((l) => (
                  <tr key={l.id} className="hover:bg-[#faf8f2]/60">
                    <td className="py-2.5 px-3">
                      <strong className="text-[#2c2e2a]">{l.id}</strong>
                      <div className="text-[10px] text-[#80827f]">{l.timestamp}</div>
                    </td>
                    <td className="py-2.5 px-3 text-[#4d5147]">{l.actor}</td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf]">
                        {l.actionType}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#80827f] truncate max-w-[120px]">{l.beforeVal}</td>
                    <td className="py-2.5 px-3 text-[#166534] font-semibold truncate max-w-[140px]">{l.afterVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Parameter Konfigurasi Aktif */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
              <div>
                <h3 className="text-xs font-extrabold text-[#2c2e2a]">Parameter Konfigurasi Aktif</h3>
                <p className="text-[10.5px] text-[#80827f]">Tabel konfigurasi Supabase</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="text-[11px] font-bold text-[#26541a] hover:underline"
              >
                Ubah →
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Confidence Threshold AI</span>
                <strong className="text-[#2c2e2a] font-bold">{cfgThreshold}</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Batas Ukuran Foto</span>
                <strong className="text-[#2c2e2a] font-bold">{cfgMaxMb} MB</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <span className="text-[#555850]">Batas Waktu Klasifikasi</span>
                <strong className="text-[#2c2e2a] font-bold">{cfgTimeoutSec} Detik</strong>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#eff8eb] border border-[#c8e6bf]">
                <span className="text-[#166534]">Retensi Penghapusan Foto</span>
                <strong className="text-[#166534] font-bold">{cfgRetentionDays} Hari</strong>
              </div>
            </div>
          </div>

          <div className="text-[10.5px] text-[#80827f] pt-2 border-t border-[#f0ebd9]">
            Wajib catatan alasan pada setiap perubahan parameter.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;

import React from 'react';
import {
  Users,
  Camera,
  PenTool,
  Scale,
  RefreshCw,
  PlusCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { AvatarCircle } from '../../../components/flowora/FloworaIcons';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
} from '../../../components/common/BankamiTable';

/**
 * StaffMembersPage - Halaman 6: Daftar Anggota Pos (/staff/members)
 * Standar Desain Executive Ledger & Buku Kas Hijau:
 * Mengeliminasi layout split bertumpuk di sisi (8:4 split yang sempit).
 * Menggunakan Layout Vertikal Terstruktur 100% Lebar Penuh:
 * 1. 2-Layer Structured Ledger Header dengan Filter RT terintegrasi.
 * 2. 4 Kartu KPI Ringkasan Anggota & Saldo Pos.
 * 3. Tabel Buku Induk Anggota 100% Full-Width dengan Tombol Aksi Cepat Meja Timbang Langsung per Baris.
 */
export const StaffMembersPage = ({
  membersList = [],
  filteredMembers = [],
  memberRtFilter = 'ALL',
  setMemberRtFilter,
  setSelectedMemberCode,
  activeMemberDetail,
  setManualMember,
  setCorrMember,
  setActiveTab,
}) => {
  const totalBalancePos = membersList.reduce((acc, m) => acc + (m.balanceKg || 0), 0);
  const totalDepositsPos = membersList.reduce((acc, m) => acc + (m.totalDeposits || 0), 0);
  const countAI = membersList.filter((m) => !m.status?.includes('Manual')).length;
  const countManual = membersList.filter((m) => m.status?.includes('Manual')).length;

  const handleQuickDeposit = (member) => {
    if (setManualMember) {
      setManualMember(`${member.code} (${member.name} - ${member.rt})`);
    }
    if (setActiveTab) {
      setActiveTab('manual');
    }
  };

  const handleQuickCorrection = (member) => {
    if (setCorrMember) {
      setCorrMember(`${member.code} (${member.name})`);
    }
    if (setActiveTab) {
      setActiveTab('correction');
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. 2-LAYER STRUCTURED LEDGER HEADER DENGAN FILTER RT */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Users size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Buku Induk Anggota Pos RW 04 Melati
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Jalur Ganda (FR-34 & FR-40)
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pencatatan data warga terdaftar, domisili RT, kanal pelayanan, dan akumulasi saldo resmi buku kas pos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('manual')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <PlusCircle size={14} />
              <span>+ Setoran Manual Baru</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Filter RT & Status Ringkasan */}
        <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#5d6058] mr-1">Filter RT:</span>
            {['ALL', 'RT 01', 'RT 02', 'RT 03', 'RT 04', 'RT 05'].map((rt) => {
              const isSel = memberRtFilter === rt;
              return (
                <button
                  key={rt}
                  type="button"
                  onClick={() => setMemberRtFilter(rt)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    isSel
                      ? 'bg-[#26541a] border-[#26541a] text-white shadow-xs'
                      : 'bg-white border-[#ded8c8] text-[#555850] hover:bg-[#ede7d8] hover:text-[#2c2e2a]'
                  }`}
                >
                  {rt === 'ALL' ? 'Semua RT (RW 04)' : rt}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#5d6058] font-semibold flex items-center gap-2">
            <UserCheck size={14} className="text-[#26541a]" />
            <span>Menampilkan <strong>{filteredMembers.length}</strong> dari {membersList.length} warga terdaftar</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU KPI STATISTIK ANGGOTA POS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Anggota Terdaftar */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                <Users size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Anggota Terdaftar</div>
                <div className="text-[11px] text-[#7a7d75]">Pos Bank Sampah RW 04</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Aktif
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
              {membersList.length}
            </span>
            <span className="text-xs font-bold text-[#686b63]">Warga Terdaftar</span>
          </div>
          <div className="text-[11px] font-semibold text-[#185e33]">
            Cakupan 5 RT di Lingkungan RW 04
          </div>
        </div>

        {/* Card 2: Penyetor Kamera AI Mandiri */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#468932] text-white flex items-center justify-center shrink-0">
                <Camera size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Penyetor Kamera AI</div>
                <div className="text-[11px] text-[#7a7d75]">Unggah mandiri dari HP</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Digital
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
              {countAI}
            </span>
            <span className="text-xs font-bold text-[#686b63]">Warga</span>
          </div>
          <div className="text-[11px] font-semibold text-[#185e33]">
            Verifikasi TrashNet-FT & pHash
          </div>
        </div>

        {/* Card 3: Layanan Meja Timbang Manual (Lansia) */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#2c2e2a] text-white flex items-center justify-center shrink-0">
                <PenTool size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Layanan Manual Pos</div>
                <div className="text-[11px] text-[#7a7d75]">Lansia & Tanpa HP</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              Inklusif
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
              {countManual}
            </span>
            <span className="text-xs font-bold text-[#686b63]">Warga</span>
          </div>
          <div className="text-[11px] font-semibold text-[#555850]">
            Input langsung pengurus di meja timbang
          </div>
        </div>

        {/* Card 4: Total Saldo Anggota Pos */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#185e33] text-white flex items-center justify-center shrink-0">
                <Scale size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Total Saldo Anggota</div>
                <div className="text-[11px] text-[#7a7d75]">Buku Kas Pos RW 04</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Tersinkron
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
              {totalBalancePos.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-[#686b63]">kg Terkonfirmasi</span>
          </div>
          <div className="text-[11px] font-semibold text-[#185e33]">
            Akumulasi dari {totalDepositsPos}x setoran terverifikasi
          </div>
        </div>
      </div>

      {/* 3. TABEL BUKU INDUK ANGGOTA 100% FULL-WIDTH (TANPA TOWER DI SISI) */}
      <section>
        <BankamiTable
          cardTitle="Buku Induk Anggota Pos Bank Sampah RW 04"
          cardSubtitle="Daftar lengkap warga terdaftar beserta domisili, kanal pelayanan, saldo resmi, dan aksi cepat meja timbang"
          cardAction={
            <BankamiBadge variant="solid-green">
              {filteredMembers.length} Warga Terdaftar
            </BankamiBadge>
          }
          searchPlaceholder="Cari kode anggota (ANG-xxx), nama warga, atau RT..."
          columns={[
            {
              key: 'code',
              label: 'Kode & Nama Warga',
              render: (m) => {
                const initials = (m.name || 'W')
                  .split(' ')
                  .filter(Boolean)
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();
                const isManual = m.status?.includes('Manual');
                return (
                  <div className="flex items-center gap-3">
                    <AvatarCircle
                      initials={initials}
                      bg={isManual ? '#2c2e2a' : '#26541a'}
                      size={34}
                    />
                    <div>
                      <strong className="font-extrabold text-[#26541a] block text-xs sm:text-[13px]">
                        {m.name}
                      </strong>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-mono font-bold text-[#555850] bg-[#faf8f2] px-1.5 py-0.5 rounded border border-[#ede7d8]">
                          {m.code}
                        </span>
                        <span className="text-[11px] text-[#7a7d75] font-semibold">
                          {m.rt} / RW 04
                        </span>
                      </div>
                    </div>
                  </div>
                );
              },
            },
            {
              key: 'status',
              label: 'Jalur Pelayanan',
              render: (m) => {
                const isManual = m.status?.includes('Manual');
                return (
                  <div className="space-y-1">
                    <BankamiBadge variant={isManual ? 'neutral' : 'solid-green'}>
                      {isManual ? 'Layanan Pos (Manual)' : 'Kamera AI Mandiri'}
                    </BankamiBadge>
                    <div className="text-[10.5px] text-[#7a7d75]">
                      {isManual ? 'Meja timbang tanpa HP' : 'Unggah foto teras'}
                    </div>
                  </div>
                );
              },
            },
            {
              key: 'totalDeposits',
              label: 'Aktivitas Setor',
              align: 'right',
              render: (m) => (
                <div className="text-right">
                  <span className="font-extrabold text-[#2c2e2a] text-xs">
                    {m.totalDeposits || 0}x Setor
                  </span>
                  <div className="text-[10.5px] text-[#7a7d75]">
                    Terakhir: {m.lastDeposit || '24 Nov 2026'}
                  </div>
                </div>
              ),
            },
            {
              key: 'balanceKg',
              label: 'Saldo Resmi Warga',
              align: 'right',
              render: (m) => (
                <div className="text-right">
                  <strong className="font-black text-[#26541a] text-sm tabular-nums">
                    {(m.balanceKg || 0).toFixed(1)} kg
                  </strong>
                  <div className="text-[10px] font-bold text-[#185e33]">
                    ✓ mutasi_saldo
                  </div>
                </div>
              ),
            },
            {
              key: 'actions',
              label: 'Aksi Cepat Meja Timbang',
              align: 'right',
              render: (m) => (
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickDeposit(m);
                    }}
                    title="Catat setoran manual untuk warga ini"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#26541a] hover:bg-[#1a3c11] text-white text-[11px] font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <PlusCircle size={12} />
                    <span>+ Setor Manual</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickCorrection(m);
                    }}
                    title="Ajukan tiket koreksi saldo untuk warga ini"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#faf8f2] hover:bg-[#ede7d8] border border-[#ded8c8] hover:border-[#26541a] text-[11px] font-bold text-[#26541a] transition-all cursor-pointer"
                  >
                    <RefreshCw size={12} />
                    <span>Koreksi</span>
                  </button>
                </div>
              ),
            },
          ]}
          data={filteredMembers}
          keyField="code"
          footerRow={[
            {
              content: `TOTAL ANGGOTA POS RW 04 (${filteredMembers.length} Warga)`,
              colSpan: 2,
            },
            {
              content: `${filteredMembers.reduce((acc, m) => acc + (m.totalDeposits || 0), 0)}x Setoran`,
              align: 'right',
            },
            {
              content: (
                <strong className="text-sm font-extrabold text-[#26541a]">
                  {filteredMembers.reduce((acc, m) => acc + (m.balanceKg || 0), 0).toFixed(1)} kg
                </strong>
              ),
              align: 'right',
            },
            {
              content: '2 Aksi Cepat Terintegrasi',
              align: 'right',
            },
          ]}
        />
      </section>
    </div>
  );
};

export default StaffMembersPage;

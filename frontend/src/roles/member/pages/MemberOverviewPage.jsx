import React from 'react';
import {
  Layers,
  Camera,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  PieChart,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
} from '../../../components/common/BankamiTable';

/**
 * MemberOverviewPage - Halaman 1: Beranda & Ringkasan Warga (/member/dashboard)
 * Diselaraskan 100% dengan sistem visual Pengurus (2-Layer Structured Ledger Header,
 * 4 Executive KPI Cards dengan footer strip #faf8f2, Split 7:5, dan BankamiTable).
 */
export const MemberOverviewPage = ({
  balance = 0,
  deposits = [],
  ledger = [],
  latestDeposit,
  setActiveTab,
  handleRetryClassification,
  displayName = 'Bu Sari',
  memberCode = 'ANG-041',
  unitName = 'Pos Bank Sampah RW 04 Melati',
}) => {
  const pendingCount = deposits.filter(
    (d) => d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'PERLU_PERHATIAN'
  ).length;
  const failedCount = deposits.filter((d) => d.status === 'GAGAL_KLASIFIKASI').length;
  const confirmedCount = deposits.filter(
    (d) => d.status === 'DIKONFIRMASI' || d.status === 'DIKOREKSI'
  ).length;

  const materialBreakdown = [
    { name: 'Plastik PET (Bening)', code: 'PET-01', pct: 42, color: '#26541a' },
    { name: 'Kertas & Kardus Lipat', code: 'PAP-02', pct: 32, color: '#468932' },
    { name: 'Kaleng Logam / Aluminium', code: 'MET-03', pct: 16, color: '#8a6116' },
    { name: 'Kaca / Botol Beling', code: 'GLS-04', pct: 10, color: '#7a7d75' },
  ];

  const ledgerColumns = [
    {
      key: 'refCode',
      label: 'Referensi & Waktu',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-bold text-[#2c2e2a]">{row.refCode}</div>
          <div className="text-[11px] text-[#686b63]">{row.date}</div>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Jenis Transaksi',
      sortable: true,
      render: (row) => (
        <BankamiBadge variant={row.isPositive ? 'success' : 'warning'}>
          {row.type}
        </BankamiBadge>
      ),
    },
    {
      key: 'deltaKg',
      label: 'Perubahan',
      align: 'right',
      sortable: true,
      render: (row) => (
        <span
          className={`font-extrabold tabular-nums ${
            row.isPositive ? 'text-[#166534]' : 'text-[#991b1b]'
          }`}
        >
          {row.deltaKg}
        </span>
      ),
    },
    {
      key: 'verifier',
      label: 'Pengurus Verifikator',
      render: (row) => <span className="text-xs text-[#2c2e2a] font-medium">{row.verifier}</span>,
    },
    {
      key: 'auditNote',
      label: 'Catatan Audit',
      render: (row) => <span className="text-xs text-[#555850]">{row.auditNote}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN WARGA (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Layers size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Ringkasan Tabungan & Setoran {displayName}
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {memberCode || 'Anggota Aktif'}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pantau saldo resmi hasil timbangan duduk fisik di {unitName}, antrean verifikasi pengurus, dan riwayat buku tabungan digital.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 min-h-[40px] rounded-xl transition-all"
            >
              <BookOpen size={15} className="text-[#26541a]" aria-hidden="true" />
              <span>Panduan Pilah & Foto</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('new-deposit')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 min-h-[40px] rounded-xl transition-all shadow-xs"
            >
              <Camera size={15} aria-hidden="true" />
              <span>+ Setoran Baru</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#686b63] font-medium">Unit Pos Terdaftar:</span>
              <strong className="text-[#2c2e2a] font-bold">{unitName}</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#686b63] font-medium">Jadwal Penimbangan:</span>
              <strong className="text-[#2c2e2a] font-bold">Sabtu Pagi (08:00 - 11:30 WIB)</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" aria-hidden="true" />
            <span>Saldo dihitung murni dari akumulasi mutasi_saldo terverifikasi</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU STATISTIK UTAMA (EXECUTIVE LEDGER KPI CARDS IDENTIK PENGURUS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Saldo Terkonfirmasi */}
        <button
          type="button"
          onClick={() => setActiveTab('ledger')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white group-hover:bg-[#1a3c11] transition-colors flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">Saldo Terkonfirmasi</div>
                  <div className="text-[11px] text-[#686b63] truncate">Buku tabungan resmi</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0] shrink-0">
                Append-Only
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {balance.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-[#185e33]">kg Terverifikasi</span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                <div
                  style={{ width: balance > 0 ? '100%' : '0%' }}
                  className="h-full bg-[#26541a]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>{ledger.length} entri mutasi</span>
                <span className="font-bold text-[#26541a]">{confirmedCount} setoran sah</span>
              </div>
            </div>
          </div>

          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Buka buku tabungan digital</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
          </div>
        </button>

        {/* Card 2: Kontribusi Bulan Ini */}
        <button
          type="button"
          onClick={() => setActiveTab('ledger')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <PieChart size={17} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">Kontribusi Bulan Ini</div>
                  <div className="text-[11px] text-[#686b63] truncate">Sampah terpilah rumah</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#f4efe2] text-[#2c2e2a] border border-[#e0dbce] shrink-0">
                Nov 2026
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {balance.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-[#686b63]">kg Terkelola</span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden flex gap-0.5">
                {balance > 0 &&
                  materialBreakdown.map((m) => (
                    <div
                      key={m.code}
                      style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                      className="h-full"
                    />
                  ))}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>4 kategori material</span>
                <span className="font-bold text-[#2c2e2a]">Bebas TPA</span>
              </div>
            </div>
          </div>

          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Lihat rincian mutasi bulanan</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
          </div>
        </button>

        {/* Card 3: Menunggu Timbangan */}
        <button
          type="button"
          onClick={() => setActiveTab('deposits')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#8a6116] group-hover:bg-[#8a6116] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Clock size={17} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">Menunggu Timbangan</div>
                  <div className="text-[11px] text-[#686b63] truncate">Antrean meja pengurus</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a] shrink-0">
                Estimasi
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {pendingCount}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Setoran Aktif</span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                <div
                  style={{ width: `${(pendingCount / Math.max(1, deposits.length)) * 100}%` }}
                  className="h-full bg-[#d97706]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Total {deposits.length} pengiriman</span>
                <span className="font-bold text-[#8a6116]">Siap ditimbang</span>
              </div>
            </div>
          </div>

          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Pantau status antrean pos</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
          </div>
        </button>

        {/* Card 4: Perlu Kirim Ulang Foto */}
        <button
          type="button"
          onClick={() => setActiveTab('deposits')}
          className="text-left bg-white border border-[#ded8c8] hover:border-[#26541a] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
        >
          <div className="p-5 pb-4 w-full space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#fee2e2] border border-[#fecaca] text-[#991b1b] group-hover:bg-[#991b1b] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <AlertTriangle size={17} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#2c2e2a] truncate">Perlu Kirim Ulang</div>
                  <div className="text-[11px] text-[#686b63] truncate">Gagal klasifikasi AI</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#fee2e2] text-[#991b1b] border border-[#fecaca] shrink-0">
                {failedCount > 0 ? 'Tindakan' : 'Aman'}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {failedCount}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Foto Gagal</span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                <div
                  style={{ width: failedCount > 0 ? '100%' : '0%' }}
                  className="h-full bg-[#dc2626]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                <span>Timeout &gt; 30 detik</span>
                <span className="font-bold text-[#2c2e2a]">Bisa kirim ulang</span>
              </div>
            </div>
          </div>

          <div className="w-full px-5 py-2.5 bg-[#faf8f2] group-hover:bg-[#f1f8ec] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850] group-hover:text-[#26541a] transition-colors">
            <span>Periksa status pengiriman</span>
            <ChevronRight size={13} className="text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
          </div>
        </button>
      </div>

      {/* 3. BARIS TENGAH: SPLIT 7:5 (PELACAK SETORAN TERAKHIR & KOMPOSISI PILAHAN) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kiri (7 Kolom): Pelacak Tahapan Setoran Terakhir */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                Pelacak Tahapan Setoran Terakhir {latestDeposit ? `(${latestDeposit.id})` : ''}
              </h3>
              <p className="text-[11px] text-[#686b63]">
                Alur transparan dari unggah foto warga hingga pencatatan buku besar pengurus
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('deposits')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#26541a] hover:underline"
            >
              <span>Semua Setoran ({deposits.length})</span>
              <ChevronRight size={13} aria-hidden="true" />
            </button>
          </div>

          {latestDeposit ? (
            <div className="space-y-2.5">
              {[
                {
                  s: 1,
                  title: '1. Foto Sampah Diunggah',
                  desc: `Berkas ${latestDeposit.photoFile} lolos batas ukuran <= 5 MB dan filter dataset publik.`,
                },
                {
                  s: 2,
                  title: '2. Klasifikasi Kamera AI Selesai',
                  desc:
                    latestDeposit.status === 'GAGAL_KLASIFIKASI'
                      ? 'Layanan klasifikasi melampaui batas waktu tunggu. Silakan kirim ulang foto.'
                      : `${latestDeposit.category} (Kepercayaan ${(latestDeposit.confidence * 100).toFixed(0)}%)`,
                },
                {
                  s: 3,
                  title: '3. Menunggu Timbangan Fisik Pengurus',
                  desc: `Estimasi ${latestDeposit.estimatedWeightKg} kg (Menunggu Timbangan Fisik Pengurus di Pos RW)`,
                },
                {
                  s: 4,
                  title: '4. Konfirmasi & Pencatatan Mutasi Saldo',
                  desc:
                    latestDeposit.confirmedWeightKg !== null
                      ? `Terkonfirmasi ${latestDeposit.confirmedWeightKg} kg ke buku tabungan append-only.`
                      : 'Saldo baru bertambah setelah pengurus menimbang fisik di meja pos.',
                },
              ].map((st) => {
                const done = (latestDeposit.step || 1) >= st.s;
                const isFail = latestDeposit.status === 'GAGAL_KLASIFIKASI' && st.s === 2;
                return (
                  <div
                    key={st.s}
                    className={`flex items-start gap-3 p-3 rounded-xl border ${
                      isFail
                        ? 'bg-[#fee2e2]/60 border-[#fecaca]'
                        : done
                          ? 'bg-[#eff8eb] border-[#cde8c3]'
                          : 'bg-[#faf8f2] border-[#ede7d8]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                        isFail
                          ? 'bg-[#dc2626] text-white'
                          : done
                            ? 'bg-[#26541a] text-white'
                            : 'bg-[#d8d2c3] text-[#4e5149]'
                      }`}
                    >
                      {isFail ? '!' : done ? '✓' : st.s}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#2c2e2a]">{st.title}</div>
                      <div className="text-[11px] text-[#555850] leading-snug mt-0.5">{st.desc}</div>
                    </div>
                  </div>
                );
              })}

              {latestDeposit.status === 'GAGAL_KLASIFIKASI' && handleRetryClassification && (
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleRetryClassification(latestDeposit.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold"
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    <span>Kirim Ulang Foto Setoran</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#faf8f2] border border-dashed border-[#d8d2c3] text-center space-y-2">
              <div className="text-xs font-bold text-[#2c2e2a]">Belum Ada Setoran Terkirim</div>
              <p className="text-[11px] text-[#555850]">
                Gunakan tombol <strong>+ Setoran Baru</strong> untuk memotret sampah terpilah dari rumah.
              </p>
            </div>
          )}
        </section>

        {/* Kanan (5 Kolom): Komposisi Material Pilahan Warga */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
              <div>
                <h3 className="text-sm font-extrabold text-[#2c2e2a]">Komposisi Pilahan Anda</h3>
                <p className="text-[11px] text-[#686b63]">Proporsi akumulasi berat per kategori katalog</p>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8] tabular-nums">
                Total: {balance.toFixed(1)} kg
              </span>
            </div>

            {balance > 0 ? (
              <div className="space-y-3.5">
                {materialBreakdown.map((m) => {
                  const kgVal = (balance * (m.pct / 100)).toFixed(1);
                  return (
                    <div key={m.code} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#f0ebd9] text-[#2c2e2a]">
                            {m.code}
                          </span>
                          <span className="font-bold text-[#2c2e2a] truncate">{m.name}</span>
                        </div>
                        <span className="font-extrabold text-[#2c2e2a] tabular-nums shrink-0">
                          {kgVal} kg ({m.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                        <div
                          style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-center space-y-1">
                <div className="text-xs font-bold text-[#2c2e2a]">Saldo Awal 0,0 kg</div>
                <p className="text-[11px] text-[#555850]">
                  Rincian komposisi material akan terisi otomatis setelah setoran pertama Anda ditimbang fisik oleh pengurus pos.
                </p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#f0ebd9] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Butuh panduan cara memilah?</span>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1"
            >
              <span>Baca Standar Pilahan</span>
              <ChevronRight size={12} aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      {/* 4. TABEL BUKU TABUNGAN DIGITAL PRIBADI (MENGGUNAKAN BANKAMITABLE IDENTIK PENGURUS) */}
      <BankamiTable
        cardTitle="Buku Tabungan Digital & Riwayat Mutasi Terakhir"
        cardSubtitle="Seluruh perubahan saldo tercatat permanen (append-only) berdasarkan verifikasi fisik pengurus pos"
        columns={ledgerColumns}
        data={ledger}
        keyField="id"
        initialPageSize={5}
        emptyMessage="Belum ada catatan mutasi saldo di buku tabungan digital Anda."
        searchPlaceholder="Cari kode referensi SET-xxx atau catatan verifikator..."
        cardAction={
          <button
            type="button"
            onClick={() => setActiveTab('ledger')}
            className="inline-flex items-center gap-1.5 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-3.5 py-2 rounded-xl transition-all"
          >
            <span>Buka Buku Tabungan Penuh</span>
            <ChevronRight size={13} aria-hidden="true" />
          </button>
        }
      />
    </div>
  );
};

export default MemberOverviewPage;

import React from 'react';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Scale,
  Package,
  Layers,
  Award,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
} from '../../../components/common/BankamiTable';

const REPORT_MONTH_OPTIONS = [
  { value: 'November', label: 'November', code: 'BLN-11', badge: 'Periode Aktif' },
  { value: 'Oktober', label: 'Oktober', code: 'BLN-10', badge: 'Arsip Final' },
  { value: 'September', label: 'September', code: 'BLN-09', badge: 'Arsip Final' },
];

const REPORT_YEAR_OPTIONS = [
  { value: '2026', label: 'Tahun 2026', dotColor: '#26541a', badge: 'Pilot V1' },
];

/**
 * StaffReportsPage - Halaman 7: Laporan Bulanan CSV / PDF (/staff/reports)
 * Standar Desain Executive Ledger & Buku Kas Hijau:
 * Mengeliminasi layout split bertumpuk di sisi (7:5 split yang sempit).
 * Menggunakan Layout Vertikal Terstruktur 100% Lebar Penuh:
 * 1. 2-Layer Structured Ledger Header dengan Pemilih Periode & Tombol Ekspor Cepat.
 * 2. 4 Kartu KPI Ringkasan Tonase & Status Integritas Ledger.
 * 3. Tabel Rekapitulasi Material 100% Full-Width dengan Progress Bar Lega.
 * 4. Panel Sertifikasi Dokumen & Audit Trail Resmi Pos (Full-Width).
 */
export const StaffReportsPage = ({
  reportMonth = 'November',
  setReportMonth,
  reportYear = '2026',
  setReportYear,
  handleDownloadReport,
}) => {
  const reportRows = [
    { cat: 'Kertas & Kardus', code: 'PAP-02', tx: 42, kg: 268.4, pct: 43.8, color: '#26541a' },
    { cat: 'Plastik PET (Bening)', code: 'PET-01', tx: 51, kg: 234.0, pct: 38.2, color: '#468932' },
    { cat: 'Kaleng Logam / Aluminium', code: 'MET-03', tx: 19, kg: 72.5, pct: 11.8, color: '#8a6116' },
    { cat: 'Kaca / Botol Beling', code: 'GLS-04', tx: 12, kg: 37.5, pct: 6.2, color: '#7a7d75' },
  ];

  const totalKg = reportRows.reduce((acc, r) => acc + r.kg, 0);
  const totalTx = reportRows.reduce((acc, r) => acc + r.tx, 0);

  return (
    <div className="space-y-6">
      {/* 1. 2-LAYER STRUCTURED LEDGER HEADER DENGAN EXPORT ACTIONS */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <FileText size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Laporan Bulanan & Pembukuan Pos RW 04
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Periode {reportMonth} {reportYear}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Rekapitulasi resmi setoran terverifikasi, tonase fisik per kategori material, dan ekspor arsip dokumen CSV / PDF.
              </p>
            </div>
          </div>

          {/* Toolbar Periode & Ekspor Sejajar Horizontal 1 Baris */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-2 bg-[#faf8f2] border border-[#d8d2c3] rounded-xl px-3.5 py-2 shadow-xs">
              <Calendar size={15} className="text-[#26541a] shrink-0" />
              <select
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
                aria-label="Pilih Bulan Laporan"
                className="bg-transparent text-xs font-bold text-[#2c2e2a] outline-none cursor-pointer pr-1"
              >
                <option value="November">November</option>
                <option value="Oktober">Oktober</option>
                <option value="September">September</option>
                <option value="Agustus">Agustus</option>
              </select>
              <span className="text-[#ded8c8] font-light">|</span>
              <select
                value={reportYear}
                onChange={(e) => setReportYear(e.target.value)}
                aria-label="Pilih Tahun Laporan"
                className="bg-transparent text-xs font-bold text-[#2c2e2a] outline-none cursor-pointer"
              >
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleDownloadReport && handleDownloadReport('CSV')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Download size={14} />
              <span>Unduh CSV</span>
            </button>

            <button
              type="button"
              onClick={() => handleDownloadReport && handleDownloadReport('PDF')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#faf8f2] hover:bg-[#ede7d8] border border-[#ded8c8] text-[#26541a] text-xs font-bold transition-all cursor-pointer"
            >
              <Printer size={14} />
              <span>Cetak PDF</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Metadata Audit & Integritas Ledger */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <span className="text-[#7a7d75]">Unit Pos:</span>
              <strong className="text-[#2c2e2a]">Pos Bank Sampah RW 04 Melati</strong>
            </div>
            <span className="text-[#ded8c8] hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 font-semibold">
              <span className="text-[#7a7d75]">Verifikator:</span>
              <strong className="text-[#2c2e2a]">Pak Dedi (Pengurus RW 04)</strong>
            </div>
            <span className="text-[#ded8c8] hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 font-semibold text-[#185e33]">
              <CheckCircle2 size={14} className="text-[#16a34a]" />
              <span>Status Rekonsiliasi: 100% Sinkron mutasi_saldo</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-[#7a7d75]">
            <span>Audit ID:</span>
            <span className="px-2 py-0.5 rounded font-bold bg-white border border-[#ded8c8] text-[#2c2e2a]">
              REP-2026-11-RW04
            </span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU KPI RINGKASAN TONASE & STATUS POS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Tonase Terverifikasi */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                <Scale size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Total Tonase Fisik</div>
                <div className="text-[11px] text-[#7a7d75]">Timbangan Terverifikasi</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Resmi
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
              {totalKg.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-[#185e33]">kg Terkumpul</span>
          </div>
          <div className="text-[11px] font-semibold text-[#555850]">
            Bulan {reportMonth} {reportYear}
          </div>
        </div>

        {/* Card 2: Total Frekuensi Setoran */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#468932] text-white flex items-center justify-center shrink-0">
                <Layers size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Frekuensi Setoran</div>
                <div className="text-[11px] text-[#7a7d75]">Total Transaksi Pos</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Tervalidasi
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
              {totalTx}
            </span>
            <span className="text-xs font-bold text-[#686b63]">Kali Penimbangan</span>
          </div>
          <div className="text-[11px] font-semibold text-[#185e33]">
            Rata-rata {(totalKg / (totalTx || 1)).toFixed(1)} kg / setoran
          </div>
        </div>

        {/* Card 3: Material Terbanyak */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#8a6116] text-white flex items-center justify-center shrink-0">
                <TrendingUp size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Material Dominan</div>
                <div className="text-[11px] text-[#7a7d75]">Proporsi Tertinggi</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              43.8%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-[#2c2e2a] leading-tight">
              Kertas & Kardus
            </span>
          </div>
          <div className="text-[11px] font-semibold text-[#8a6116]">
            268.4 kg dari 42 transaksi
          </div>
        </div>

        {/* Card 4: Status Audit & Sinkronisasi */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#185e33] text-white flex items-center justify-center shrink-0">
                <ShieldCheck size={17} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2c2e2a]">Integritas Ledger</div>
                <div className="text-[11px] text-[#7a7d75]">Kesesuaian mutasi_saldo</div>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              ACID OK
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 pt-0.5">
            <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
              100%
            </span>
            <span className="text-xs font-bold text-[#185e33]">Konsisten</span>
          </div>
          <div className="text-[11px] font-semibold text-[#185e33]">
            Bebas selisih pencatatan fisik
          </div>
        </div>
      </div>

      {/* 3. TABEL REKAPITULASI MATERIAL 100% FULL-WIDTH (LEGA & PROPORSIONAL) */}
      <section>
        <BankamiTable
          cardTitle={`Rekapitulasi Kategori Material Pos (${reportMonth} ${reportYear})`}
          cardSubtitle="Rincian akumulasi berat fisik, frekuensi transaksi, dan proporsi visual per jenis sampah"
          cardAction={
            <div className="flex items-center gap-2">
              <BankamiBadge variant="solid-green">
                Total Akumulasi: {totalKg.toFixed(1)} kg
              </BankamiBadge>
            </div>
          }
          searchable={false}
          paginated={false}
          columns={[
            {
              key: 'cat',
              label: 'Kode & Kategori Material',
              render: (r) => (
                <div className="flex items-center gap-3">
                  <div
                    className="w-3.5 h-3.5 rounded-md shrink-0"
                    style={{ backgroundColor: r.color }}
                  />
                  <div>
                    <strong className="font-extrabold text-[#26541a] block text-xs sm:text-[13px]">
                      {r.cat}
                    </strong>
                    <span className="text-[11px] font-mono font-bold text-[#686b63] bg-[#faf8f2] px-1.5 py-0.5 rounded border border-[#ede7d8]">
                      {r.code}
                    </span>
                  </div>
                </div>
              ),
            },
            {
              key: 'tx',
              label: 'Transaksi',
              align: 'right',
              render: (r) => (
                <div className="text-right">
                  <span className="font-extrabold text-[#2c2e2a] text-xs">
                    {r.tx} Setoran
                  </span>
                  <div className="text-[10.5px] text-[#7a7d75]">
                    Terverifikasi
                  </div>
                </div>
              ),
            },
            {
              key: 'kg',
              label: 'Tonase Fisik',
              align: 'right',
              render: (r) => (
                <div className="text-right">
                  <strong className="font-black text-[#26541a] text-sm tabular-nums">
                    {r.kg.toFixed(1)} kg
                  </strong>
                  <div className="text-[10px] font-bold text-[#185e33]">
                    Hasil Timbangan Meja
                  </div>
                </div>
              ),
            },
            {
              key: 'pct',
              label: 'Proporsi Akumulasi Material',
              tinted: true,
              render: (r) => (
                <div className="flex items-center gap-3 min-w-[180px]">
                  <div className="flex-1 h-2 rounded-full bg-[#ede7d8] overflow-hidden">
                    <div
                      style={{ width: `${r.pct}%`, backgroundColor: r.color }}
                      className="h-full rounded-full transition-all duration-300"
                    />
                  </div>
                  <span className="text-xs font-black text-[#2c2e2a] min-w-[45px] text-right tabular-nums">
                    {r.pct}%
                  </span>
                </div>
              ),
            },
            {
              key: 'status',
              label: 'Status Mutasi',
              align: 'right',
              render: () => (
                <BankamiBadge variant="solid-green">
                  ✓ Terkonsolidasi
                </BankamiBadge>
              ),
            },
          ]}
          data={reportRows}
          keyField="code"
          footerRow={[
            {
              content: 'TOTAL AKUMULASI POS BANK SAMPAH RW 04',
              colSpan: 1,
            },
            {
              content: `${totalTx} Setoran`,
              align: 'right',
            },
            {
              content: (
                <strong className="text-sm font-black text-[#26541a]">
                  {totalKg.toFixed(1)} kg
                </strong>
              ),
              align: 'right',
            },
            {
              content: '100.0% Terpenuhi',
              align: 'right',
            },
            {
              content: 'Selesai Audit',
              align: 'right',
            },
          ]}
        />
      </section>

      {/* 4. PANEL SERTIFIKASI DOKUMEN & AUDIT TRAIL RESMI (100% FULL-WIDTH CARD) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 min-w-0 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#26541a] uppercase tracking-wider">
              <ShieldCheck size={16} />
              <span>Sertifikasi Rekonsiliasi & Tanda Tangan Digital Pengurus</span>
            </div>
            <p className="text-xs text-[#555850] leading-relaxed">
              Laporan bulanan operasional ini disahkan secara resmi oleh Pengurus Pos RW 04 Melati. Seluruh angka setoran fisik telah dicocokkan dengan catatan append-only pada tabel <code className="bg-[#faf8f2] px-1.5 py-0.5 rounded text-[#26541a] font-mono border border-[#ede7d8]">mutasi_saldo</code> dan aman dari manipulasi data (FR-80 s/d FR-82).
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-[#7a7d75] pt-1">
              <span>Sidik SHA-256 Ledger: <strong className="font-mono text-[#2c2e2a]">9a88c112e401fa99...88bf</strong></span>
              <span>•</span>
              <span>Tanggal Audit: <strong className="text-[#2c2e2a]">24 November 2026</strong></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 min-w-[220px]">
            <button
              type="button"
              onClick={() => handleDownloadReport && handleDownloadReport('CSV')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Download size={14} />
              <span>Unduh Arsip CSV Lengkap</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadReport && handleDownloadReport('PDF')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#faf8f2] hover:bg-[#ede7d8] border border-[#ded8c8] text-[#26541a] text-xs font-bold transition-all cursor-pointer"
            >
              <Printer size={14} />
              <span>Cetak Berkas PDF Resmi</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StaffReportsPage;

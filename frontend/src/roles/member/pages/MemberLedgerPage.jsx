import React from 'react';
import {
  FileText,
  CheckCircle2,
  Scale,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
} from '../../../components/common/BankamiTable';

/**
 * MemberLedgerPage - Halaman 4: Saldo & Riwayat Mutasi Warga (/member/ledger)
 * Diselaraskan penuh dengan desain Buku Kas Pengurus (2-Layer Ledger Header,
 * 4 KPI Cards, BankamiTable Interaktif, dan Slip Rincian Audit Sandstone).
 */
export const MemberLedgerPage = ({
  balance = 0,
  ledger = [],
  filteredLedger = [],
  ledgerFilter = 'ALL',
  setLedgerFilter,
  setSelectedLedgerId,
  activeLedgerDetail,
}) => {
  const confirmedDepositsCount = ledger.filter((l) => l.isPositive).length;
  const confirmedTotalKg = ledger
    .filter((l) => l.isPositive)
    .reduce((sum, l) => sum + (parseFloat(l.deltaKg?.replace(/[^\d.-]/g, '')) || 0), 0);

  const correctionsCount = ledger.filter((l) => !l.isPositive).length;
  const correctionsTotalKg = ledger
    .filter((l) => !l.isPositive)
    .reduce((sum, l) => sum + (parseFloat(l.deltaKg?.replace(/[^\d.-]/g, '')) || 0), 0);

  const columns = [
    {
      key: 'id',
      label: 'ID & Waktu',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-bold text-[#2c2e2a]">{row.id}</div>
          <div className="text-[11px] text-[#686b63]">{row.date}</div>
        </div>
      ),
    },
    {
      key: 'refCode',
      label: 'Referensi',
      sortable: true,
      render: (row) => <span className="font-bold text-[#26541a]">{row.refCode}</span>,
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
      key: 'runningBalanceKg',
      label: 'Saldo',
      align: 'right',
      render: (row) => (
        <span className="font-bold text-[#2c2e2a] tabular-nums">{row.runningBalanceKg}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. HEADER BUKU TABUNGAN DIGITAL (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <FileText size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Buku Tabungan Digital & Riwayat Mutasi
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Append-Only Ledger
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Daftar mutasi saldo resmi warga berdasarkan penimbangan fisik pengurus pos dan otorisasi koreksi dua orang.
              </p>
            </div>
          </div>

          {/* Filter Pills Jenis Transaksi */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'ALL', label: `Semua (${ledger.length})` },
              { id: 'CONFIRMED', label: 'Terkonfirmasi' },
              { id: 'CORRECTED', label: 'Dikoreksi' },
              { id: 'DUAL', label: 'Dua Orang' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLedgerFilter(f.id)}
                className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold border transition-all ${
                  ledgerFilter === f.id
                    ? 'bg-[#2c2e2a] text-white border-[#2c2e2a]'
                    : 'bg-[#faf8f2] text-[#4e5149] border-[#ded8c8] hover:border-[#2c2e2a]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="inline-flex items-center gap-2">
            <Lock size={13} className="text-[#686b63]" aria-hidden="true" />
            <span>Tabel <strong>mutasi_saldo</strong> terkunci dari operasi ubah maupun hapus langsung.</span>
          </div>
          <span className="font-semibold text-[#185e33]">
            Klik baris tabel untuk membaca bukti audit verifikator
          </span>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN BUKU TABUNGAN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center">
              <FileText size={17} aria-hidden="true" />
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Resmi
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Saldo Resmi Saat Ini</div>
            <div className="text-2xl font-black text-[#26541a] tabular-nums tracking-tight">
              {balance.toFixed(1)} kg
            </div>
            <div className="text-[11px] text-[#555850] mt-0.5">Akumulasi murni mutasi_saldo</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#166534] border border-[#c8e6bf] flex items-center justify-center">
              <CheckCircle2 size={17} aria-hidden="true" />
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0]">
              Kredit
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Total Setoran Masuk</div>
            <div className="text-2xl font-black text-[#2c2e2a] tabular-nums tracking-tight">
              +{confirmedTotalKg.toFixed(1)} kg
            </div>
            <div className="text-[11px] text-[#555850] mt-0.5">{confirmedDepositsCount} setoran terverifikasi</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] flex items-center justify-center">
              <Scale size={17} aria-hidden="true" />
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              Maker-Checker
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Koreksi Dua Orang</div>
            <div className="text-2xl font-black text-[#2c2e2a] tabular-nums tracking-tight">
              {correctionsTotalKg !== 0 ? `-${Math.abs(correctionsTotalKg).toFixed(1)} kg` : '0.0 kg'}
            </div>
            <div className="text-[11px] text-[#555850] mt-0.5">{correctionsCount} penyesuaian sah</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#f4efe2] text-[#2c2e2a] border border-[#ded8c8] flex items-center justify-center">
              <ShieldCheck size={17} aria-hidden="true" />
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8]">
              Audit
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Integritas Buku Besar</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">Append-Only</div>
            <div className="text-[11px] text-[#555850] mt-0.5">Tanpa edit atau hapus data</div>
          </div>
        </div>
      </div>

      {/* 3. SPLIT 7:5: TABEL MUTASI & SLIP BUKTI AUDIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <BankamiTable
            cardTitle="Daftar Mutasi Saldo (Tabel mutasi_saldo)"
            cardSubtitle="Urutan kronologis seluruh penambahan dan koreksi saldo terverifikasi"
            columns={columns}
            data={filteredLedger}
            keyField="id"
            selectedKey={activeLedgerDetail?.id}
            onRowClick={(row) => setSelectedLedgerId(row.id)}
            initialPageSize={5}
            emptyMessage="Belum ada catatan mutasi di buku tabungan digital Anda."
            searchPlaceholder="Cari ID mutasi LDG-xxx atau kode referensi..."
          />
        </div>

        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          {activeLedgerDetail ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
                <div>
                  <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                    Bukti Baris Mutasi: {activeLedgerDetail.id}
                  </h3>
                  <p className="text-[11px] text-[#686b63]">Slip audit verifikasi timbangan pos</p>
                </div>
                <span
                  className={`text-sm font-black tabular-nums ${
                    activeLedgerDetail.isPositive ? 'text-[#166534]' : 'text-[#991b1b]'
                  }`}
                >
                  {activeLedgerDetail.deltaKg}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  ['Kode Referensi', activeLedgerDetail.refCode],
                  ['Jenis Transaksi', activeLedgerDetail.type],
                  ['Tanggal & Waktu', activeLedgerDetail.date],
                  ['Pengurus Verifikator', activeLedgerDetail.verifier],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]"
                  >
                    <span className="text-[#555850]">{label}:</span>
                    <strong className="text-[#2c2e2a] text-right">{val}</strong>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#eff8eb] border border-[#cde8c3]">
                  <span className="text-[#14532d] font-bold">Saldo Setelah Mutasi:</span>
                  <strong className="text-[#26541a] text-sm font-black tabular-nums">
                    {activeLedgerDetail.runningBalanceKg}
                  </strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1.5 text-xs">
                <div className="font-extrabold text-[#2c2e2a]">Catatan Audit Resmi:</div>
                <p className="text-[#555850] leading-relaxed">{activeLedgerDetail.auditNote}</p>
                <div className="pt-1 text-[10.5px] text-[#686b63] font-mono break-all">
                  Audit Hash: {activeLedgerDetail.auditHash}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 rounded-xl bg-[#faf8f2] border border-dashed border-[#d8d2c3] text-center space-y-1">
              <div className="text-xs font-bold text-[#2c2e2a]">Rincian Mutasi Saldo</div>
              <p className="text-[11px] text-[#555850]">
                Pilih salah satu baris mutasi pada tabel di sebelah kiri untuk melihat bukti verifikasi pengurus.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MemberLedgerPage;

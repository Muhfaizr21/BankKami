import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Download,
  Search,
  Filter,
  Clock,
  User,
  Scale,
  Settings,
  AlertTriangle,
  ChevronRight,
  Database,
} from 'lucide-react';

/**
 * AdminAuditLogsPage - Halaman 3: Log Audit Global (Append-Only) (/admin/audit-logs)
 * 100% Sesuai FITUR.md Bab 5.2.3 & Desain Elegan BankKami
 */
export const AdminAuditLogsPage = ({ auditLogs = [], searchQuery = '' }) => {
  const [actionFilter, setActionFilter] = useState('ALL');
  const [selectedLogId, setSelectedLogId] = useState(auditLogs[0]?.id || '');
  const [localSearch, setLocalSearch] = useState('');

  const effectiveSearch = localSearch || searchQuery;

  const filteredLogs = auditLogs.filter((l) => {
    const matchSearch =
      l.id.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      l.actor.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      l.actionType.toLowerCase().includes(effectiveSearch.toLowerCase()) ||
      l.reason.toLowerCase().includes(effectiveSearch.toLowerCase());
    if (!matchSearch) return false;
    if (actionFilter === 'ALL') return true;
    if (actionFilter === 'KOREKSI') return l.actionType.includes('KOREKSI');
    if (actionFilter === 'MANUAL') return l.actionType.includes('MANUAL');
    if (actionFilter === 'CONFIG')
      return (
        l.actionType.includes('KONFIGURASI') ||
        l.actionType.includes('UNIT') ||
        l.actionType.includes('AKUN') ||
        l.actionType.includes('KATEGORI')
      );
    return true;
  });

  const activeLog = auditLogs.find((l) => l.id === selectedLogId) || filteredLogs[0] || auditLogs[0];

  const handleExportAuditCsv = () => {
    const csv =
      'ID_Log,Timestamp,Pelaku,Jenis_Aksi,Nilai_Sebelum,Nilai_Sesudah,Alasan\n' +
      auditLogs
        .map(
          (l) =>
            `${l.id},"${l.timestamp}","${l.actor}","${l.actionType}","${l.beforeVal}","${l.afterVal}","${l.reason}"`
        )
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Log_Audit_Global_AppendOnly_Bankami_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const koreksiCount = auditLogs.filter((l) => l.actionType.includes('KOREKSI')).length;
  const manualCount = auditLogs.filter((l) => l.actionType.includes('MANUAL')).length;
  const configCount = auditLogs.filter(
    (l) =>
      l.actionType.includes('KONFIGURASI') ||
      l.actionType.includes('UNIT') ||
      l.actionType.includes('AKUN') ||
      l.actionType.includes('KATEGORI')
  ).length;

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN LOG AUDIT */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <FileText size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Log Audit Global Append-Only
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Read-Only / Immutable
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pencatatan seluruh mutasi transaksi, otorisasi Maker-Checker, dan modifikasi konfigurasi tanpa izin penghapusan (FR-61 & NFR-03).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportAuditCsv}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <Download size={15} />
              <span>Ekspor Log Audit (.CSV)</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex items-center gap-2">
            <span className="text-[#80827f] font-medium">Integritas Basis Data:</span>
            <strong className="text-[#2c2e2a] font-bold">PostgreSQL RLS Append-Only Policy Aktif</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Rekaman log tidak dapat diubah (UPDATE) atau dihapus (DELETE)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU METRIK LOG AUDIT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf] flex items-center justify-center">
              <Database size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Total
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Total Baris Log Audit</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{auditLogs.length} Kejadian</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Tercatat permanen</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] flex items-center justify-center">
              <Scale size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              Otorisasi
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Koreksi Saldo Warga</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight tabular-nums">{koreksiCount} Aksi</div>
            <div className="text-[11px] text-[#8a6116] font-semibold mt-0.5">Jejak Maker-Checker</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#fef8eb] text-[#92400e] border border-[#fde68a] flex items-center justify-center">
              <AlertTriangle size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#fef8eb] text-[#92400e] border border-[#fde68a]">
              Manual Pos
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Setoran Manual Lansia</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{manualCount} Aksi</div>
            <div className="text-[11px] text-[#92400e] font-semibold mt-0.5">Tanpa verifikasi kedua</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8] flex items-center justify-center">
              <Settings size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8]">
              Sistem
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Master & Konfigurasi</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{configCount} Aksi</div>
            <div className="text-[11px] text-[#555850] font-semibold mt-0.5">Unit, Akun & Parameter</div>
          </div>
        </div>
      </div>

      {/* 3. TOOLBAR FILTER & SEARCH */}
      <div className="bg-white border border-[#ded8c8] rounded-2xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'ALL', label: `Semua Log (${auditLogs.length})` },
            { id: 'KOREKSI', label: `Koreksi Saldo (${koreksiCount})` },
            { id: 'MANUAL', label: `Setoran Manual (${manualCount})` },
            { id: 'CONFIG', label: `Konfigurasi & Master (${configCount})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActionFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                actionFilter === f.id
                  ? 'bg-[#2c2e2a] text-white shadow-xs'
                  : 'bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#4e5149] border border-[#ded8c8]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Local Search */}
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#80827f] pointer-events-none" />
          <input
            type="text"
            placeholder="Cari ID log, pelaku, alasan..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-[#faf8f2] border border-[#ded7c7] focus:border-[#2c2e2a] rounded-xl py-1.5 pl-9 pr-3 text-xs text-[#2c2e2a] outline-none"
          />
        </div>
      </div>

      {/* 4. TABEL LOG AUDIT GLOBAL */}
      <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#faf8f2] border-b border-[#ede7d8] text-[#80827f] font-bold">
                <th className="py-3 px-4">ID & Waktu Kejadian</th>
                <th className="py-3 px-4">Pelaku (Actor)</th>
                <th className="py-3 px-4">Jenis Aksi</th>
                <th className="py-3 px-4">Nilai Sebelum (Before)</th>
                <th className="py-3 px-4">Nilai Sesudah (After)</th>
                <th className="py-3 px-4">Alasan Tertulis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0ebd9]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs text-[#80827f]">
                    Tidak ada baris log audit yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((l) => {
                  const isKoreksi = l.actionType.includes('KOREKSI');
                  const isManual = l.actionType.includes('MANUAL');
                  return (
                    <tr
                      key={l.id}
                      onClick={() => setSelectedLogId(l.id)}
                      className="hover:bg-[#faf8f2] transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4">
                        <strong className="text-[#2c2e2a]">{l.id}</strong>
                        <div className="text-[10px] text-[#80827f] flex items-center gap-1 mt-0.5">
                          <Clock size={11} />
                          <span>{l.timestamp}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-[#2c2e2a]">{l.actor}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            isKoreksi
                              ? 'bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]'
                              : isManual
                              ? 'bg-[#f4efe2] text-[#2c2e2a] border border-[#dfd8c5]'
                              : 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                          }`}
                        >
                          {l.actionType}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#80827f] max-w-[160px] truncate">{l.beforeVal}</td>
                      <td className="py-3 px-4 font-semibold text-[#166534] max-w-[180px] truncate">{l.afterVal}</td>
                      <td className="py-3 px-4 text-[#555850] max-w-[220px] truncate">{l.reason}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAuditLogsPage;

import React, { useState, useEffect, useCallback } from 'react';
import CoordinatorOverviewPage from './pages/CoordinatorOverviewPage';
import CoordinatorWasteBanksPage from './pages/CoordinatorWasteBanksPage';
import CoordinatorAnalyticsPage from './pages/CoordinatorAnalyticsPage';
import CoordinatorReportsPage from './pages/CoordinatorReportsPage';
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  FileText,
  Search,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Calendar,
  Bell,
  Sparkles,
} from 'lucide-react';

const LogoSquiggle = () => (
  <svg
    width="24"
    height="20"
    viewBox="0 0 36 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      stroke="#8ED462"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.3"
      d="M3.837 28.21C-3.478 6.354 15.187-1.665 16.235 10.905c.923 11.079-5.601 12.732-5.601 7.213s5.178-11.663 10.613-9.455c6.044 2.455 3.98 17.044-.55 15.424-3.305-1.182-.106-9.393 4.63-11.685 6.551-3.17 12.139 4.752 4.934 15.81"
    />
    <path
      fill="#8ED462"
      d="M22.502 5.518a2.68 2.68 0 1 0 0-5.359 2.68 2.68 0 0 0 0 5.359"
    />
  </svg>
);

/**
 * CoordinatorDashboard - Role 3: Koordinator RT/RW (Pak Hadi)
 * Struktur UI/UX Khusus & Elegan Menggunakan Tailwind CSS Murni
 * (Bebas CSS terpisah di folder coordinator, bernuansa Landing Page Bankami).
 */
export const CoordinatorDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Pak Hadi';
  const displayInitials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'PH';
  const displayUnit = currentUser?.unitName || 'Wilayah RW 04';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerMsg, setBannerMsg] = useState('');
  const [reportMonth, setReportMonth] = useState('November');
  const [reportYear, setReportYear] = useState('2026');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

 // Data Statistik Agregat Wilayah RW 04 (Zero PII)
 const [executiveStats, setExecutiveStats] = useState({
 totalActiveMembers: 142,
 totalDeposits: 318,
 totalWeightKg: 1480.5,
 growthPercent: 13.5,
 });

 const [monthlyTrends, setMonthlyTrends] = useState([
    { month: 'Jul 2026', weightKg: 180.4, activeMembers: 84, deposits: 165 },
    { month: 'Ags 2026', weightKg: 220.1, activeMembers: 98, deposits: 194 },
    { month: 'Sep 2026', weightKg: 310.8, activeMembers: 115, deposits: 242 },
    { month: 'Okt 2026', weightKg: 360.2, activeMembers: 130, deposits: 281 },
    { month: 'Nov 2026', weightKg: 409.0, activeMembers: 142, deposits: 318 },
 ]);

 // Daftar & Status Bank Sampah Wilayah RW 04
 const [wasteBanks, setWasteBanks] = useState([
    {
      id: 'BS-RW04-01',
      name: 'Pos Bank Sampah RW 04 Melati',
      coverage: 'RT 01, RT 02, RT 03',
      status: 'Aktif',
      schedule: 'Sabtu Pagi (08:00 - 11:30 WIB)',
      activeMembers: 58,
      totalWeightKg: 612.4,
    },
    {
      id: 'BS-RW04-02',
      name: 'Pos Bank Sampah RT 02 Asri',
      coverage: 'RT 02',
      status: 'Aktif',
      schedule: 'Minggu Pagi (08:30 - 11:00 WIB)',
      activeMembers: 36,
      totalWeightKg: 394.8,
    },
    {
      id: 'BS-RW04-03',
      name: 'Pos Bank Sampah RT 04 Bersih',
      coverage: 'RT 04',
      status: 'Aktif',
      schedule: 'Sabtu Sore (15:30 - 17:30 WIB)',
      activeMembers: 32,
      totalWeightKg: 328.5,
    },
    {
      id: 'BS-RW04-04',
      name: 'Pos Bank Sampah RT 05 Sejahtera',
      coverage: 'RT 05',
      status: 'Nonaktif',
      schedule: 'Dalam koordinasi jadwal pengurus baru',
      activeMembers: 16,
      totalWeightKg: 144.8,
    },
 ]);

  // Komposisi Material Wilayah RW 04 (FITUR.md Bab 4.2.3)
 const [materialComposition, setMaterialComposition] = useState([
 { category: 'Plastik PET (Bening)', weightKg: 621.8, pct: 42, transactions: 134, color: '#249758' },
 { category: 'Kertas & Kardus', weightKg: 473.8, pct: 32, transactions: 102, color: '#3b82f6' },
 { category: 'Kaleng Logam / Aluminium', weightKg: 236.9, pct: 16, transactions: 51, color: '#8b5cf6' },
 { category: 'Kaca / Botol Beling', weightKg: 148.0, pct: 10, transactions: 31, color: '#94a3b8' },
 ]);

 const syncCoordinatorData = useCallback(async () => {
 try {
 const [statsRes, banksRes, analyticsRes] = await Promise.all([
 fetch('http://localhost:8080/api/v1/coordinator/stats?rw=RW%2004'),
 fetch('http://localhost:8080/api/v1/coordinator/waste-banks?rw=RW%2004'),
 fetch('http://localhost:8080/api/v1/coordinator/analytics?rw=RW%2004'),
 ]);

 if (statsRes.ok) {
 const statsData = await statsRes.json();
 setExecutiveStats({
 totalActiveMembers: statsData.total_active_members ?? 142,
 totalDeposits: statsData.total_deposits ?? 318,
 totalWeightKg: statsData.total_weight_kg ?? 1480.5,
 growthPercent: statsData.growth_percent ?? 13.5,
 });
 }

 if (banksRes.ok) {
 const banksData = await banksRes.json();
 if (Array.isArray(banksData?.waste_banks) && banksData.waste_banks.length > 0) {
 setWasteBanks(
 banksData.waste_banks.map((b) => ({
 id: b.id,
 name: b.name,
 coverage: b.rt_rw_scope || 'RW 04',
 status: b.status || 'Aktif',
 schedule: b.schedule || 'Sabtu Pagi (08:00 - 11:30 WIB)',
 activeMembers: b.active_members || 0,
 totalWeightKg: Number(b.total_weight_kg || 0),
 }))
  );
 }
 }

 if (analyticsRes.ok) {
 const analyticsData = await analyticsRes.json();
 if (Array.isArray(analyticsData?.monthly_trends) && analyticsData.monthly_trends.length > 0) {
 setMonthlyTrends(
 analyticsData.monthly_trends.map((t) => ({
 month: t.month,
 weightKg: Number(t.weight_kg || 0),
 activeMembers: t.active_members || 0,
 deposits: t.deposits || 0,
 }))
  );
 }
 if (Array.isArray(analyticsData?.material_composition) && analyticsData.material_composition.length > 0) {
 const colors = ['#249758', '#3b82f6', '#8b5cf6', '#94a3b8'];
 setMaterialComposition(
 analyticsData.material_composition.map((m, idx) => ({
 category: m.category,
 weightKg: Number(m.weight_kg || 0),
 pct: Math.round(Number(m.percentage || 0)),
 transactions: m.transactions || 0,
 color: colors[idx % colors.length],
 }))
  );
 }
 }
 } catch {
 // Gunakan state default jika backend offline
 }
 }, []);

 useEffect( () => {
 syncCoordinatorData();
 }, [syncCoordinatorData]);

  const handleDownloadAggregate = (format = 'CSV') => {
    const csv =
      'Pos_Bank_Sampah,Cakupan_RT,Status_Operasional,Jadwal_Sesi,Jumlah_Anggota_Aktif_Agregat,Total_Tonase_Kg\n' +
      wasteBanks
        .map((w) => `"${w.name}","${w.coverage}","${w.status}","${w.schedule}",${w.activeMembers},${w.totalWeightKg}`)
        .join('\n') +
      '\n\nKategori_Material,Berat_Agregat_Kg,Persentase,Jumlah_Transaksi_Agregat\n' +
      materialComposition.map((m) => `"${m.category}",${m.weightKg},${m.pct}%,${m.transactions}`).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap_Agregat_Wilayah_RW04_${reportMonth}_${reportYear}.${format.toLowerCase()}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setBannerMsg(
      `Berkas rekapitulasi agregat wilayah RW 04 (${reportMonth} ${reportYear} - ${format}) berhasil diunduh tanpa data pribadi warga (FR-62 & FR-63).`
    );
  };

  const navItems = [
    {
      id: 'dashboard',
      label: 'Ringkasan Wilayah',
      icon: <LayoutDashboard size={18} strokeWidth={2} />,
    },
    {
      id: 'waste-banks',
      label: 'Pos Bank Sampah',
      badge: wasteBanks.length,
      icon: <Building2 size={18} strokeWidth={2} />,
    },
    {
      id: 'analytics',
      label: 'Tren & Komposisi',
      icon: <TrendingUp size={18} strokeWidth={2} />,
    },
    {
      id: 'reports',
      label: 'Rekapitulasi & Unduh',
      icon: <FileText size={18} strokeWidth={2} />,
    },
  ];

  const pageTitles = {
    dashboard: 'Ringkasan Wilayah RW 04',
    'waste-banks': 'Daftar Unit Bank Sampah',
    analytics: 'Analisis Tren & Komposisi',
    reports: 'Rekapitulasi Agregat Bulanan',
  };

  return (
    <div className="flex min-h-screen w-full bg-[#f5f1e4] text-[#2c2e2a] font-sans antialiased selection:bg-[#8ed462] selection:text-[#2c2e2a]">
      {/* 1. SIDEBAR DESKTOP ELEGAN (STICKY 260PX) */}
      <aside className="hidden md:flex flex-col justify-between w-64 min-w-[260px] h-screen sticky top-0 bg-[#faf8f3] border-r border-[#e0dbce] p-6 z-40">
        <div className="space-y-8">
          {/* Brand & Role Tag */}
          <div className="space-y-2">
            <div
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={onBackToLanding}
              title="Kembali ke Landing Page"
            >
              <LogoSquiggle />
              <span className="text-xl font-bold tracking-tight text-[#2c2e2a] group-hover:text-[#1b3d24] transition-colors">
                Bankami
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#666a62] bg-[#f0ebd9] px-2.5 py-0.5 rounded-full border border-[#e2ddd0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8ed462]" />
              <span>Koordinator RT/RW</span>
            </div>
          </div>

          {/* Navigation Section */}
          <nav className="space-y-1.5" aria-label="Menu Koordinator">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#80827f] px-3 pb-2">
              Menu Utama
            </div>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-[#2c2e2a] text-white shadow-sm'
                      : 'text-[#4e5149] hover:bg-[#f3eee2] hover:text-[#2c2e2a]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-[#8ed462]' : 'text-[#71756d]'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#e5dfcf] text-[#2c2e2a]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-5 border-t border-[#e0dbce] space-y-3">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#f2ede0] border border-[#e5dfcf]">
            <div className="w-8 h-8 rounded-full bg-[#2c2e2a] text-white flex items-center justify-center text-xs font-bold shrink-0">
              {displayInitials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[#2c2e2a] truncate">{displayName}</div>
              <div className="text-[11px] text-[#6b6e66] truncate">{displayUnit}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToLanding}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-full border border-[#d8d2c3] bg-white hover:bg-[#2c2e2a] hover:text-white hover:border-[#2c2e2a] text-[#2c2e2a] text-xs font-semibold transition-all shadow-sm"
          >
            <LogOut size={13} />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </aside>

      {/* 2. MOBILE SLIDE-OVER DRAWER */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden flex"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="w-72 bg-[#faf8f3] h-full p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LogoSquiggle />
                  <span className="text-lg font-bold text-[#2c2e2a]">Bankami</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[#ede7d8] text-[#2c2e2a]"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileNavOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-medium ${
                        isActive
                          ? 'bg-[#2c2e2a] text-white'
                          : 'text-[#4e5149] hover:bg-[#f3eee2]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={onBackToLanding}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-white border border-[#d8d2c3] text-xs font-semibold"
            >
              <LogOut size={14} />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Eksekutif & Elegan (Selaras Landing Page Bankami) */}
        <header className="h-[70px] border-b border-[#e2ddd0] bg-[#faf8f3]/95 backdrop-blur-md sticky top-0 z-30 px-6 md:px-8 flex items-center justify-between gap-4 transition-all">
          {/* Sisi Kiri: Hamburger + Breadcrumb Jejak Wilayah */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="p-2 rounded-xl border border-[#ded8c7] bg-white md:hidden text-[#2c2e2a] hover:bg-[#f3ede0] transition-colors"
              aria-label="Buka Menu"
            >
              <Menu size={18} />
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1.5 bg-[#ede8d8] text-[#4d5147] px-2.5 py-1 rounded-full text-[11px] font-bold border border-[#ded7c4] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                <span>RW 04 Rawasari</span>
              </span>
              <ChevronRight size={13} className="text-[#a5a89f] hidden sm:inline shrink-0" />
              <h1 className="text-sm md:text-base font-extrabold text-[#2c2e2a] tracking-tight truncate">
                {pageTitles[activeTab]}
              </h1>
            </div>
          </div>

          {/* Sisi Kanan: Live Date, Search, Privacy Shield, Notification, User Pill */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Live Date Pill */}
            <div className="hidden xl:inline-flex items-center gap-2 text-xs font-semibold text-[#5a5e55] bg-white/80 px-3 py-1.5 rounded-full border border-[#e0dbce] shadow-sm">
              <Calendar size={13} className="text-[#185e33]" />
              <span>Selasa, 24 Nov 2026</span>
            </div>

            {/* Search Input dengan Hint Shortcut */}
            <div className="relative w-44 sm:w-64">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#80827f] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Cari unit pos atau data..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#ded7c7] focus:border-[#2c2e2a] rounded-full py-1.5 pl-9 pr-12 text-xs text-[#2c2e2a] placeholder-[#80827f] outline-none transition-all shadow-sm"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#7d8078] hover:text-[#2c2e2a]"
                  aria-label="Bersihkan pencarian"
                >
                  ✕
                </button>
              ) : (
                <kbd className="hidden sm:inline absolute right-2.5 top-1/2 -translate-y-1/2 text-[9.5px] font-mono text-[#8a8e84] bg-[#f0ebd9] px-1.5 py-0.5 rounded border border-[#dfd9c9] pointer-events-none">
                  ⌘K
                </kbd>
              )}
            </div>

            {/* Zero PII Privacy Badge dengan Indikator Aktif */}
            <div
              className="hidden sm:inline-flex items-center gap-2 text-[11px] font-bold text-[#14532d] bg-[#ebf7ef] border border-[#b2e2c2] px-3 py-1.5 rounded-full shadow-sm"
              title="Kepatuhan Privasi Data FR-63 & NFR-05: Agregat Tanpa Identitas Pribadi"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16a34a] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16a34a]" />
              </span>
              <ShieldCheck size={14} className="text-[#16a34a]" />
              <span className="hidden md:inline">Zero PII Aktif</span>
            </div>

            {/* Quick Notification Bell */}
            <button
              type="button"
              className="p-2 rounded-full bg-white border border-[#ded7c7] text-[#4e5149] hover:text-[#2c2e2a] hover:border-[#2c2e2a] transition-all relative shadow-sm"
              title="Notifikasi & Pembaruan Wilayah"
              aria-label="Notifikasi Wilayah"
            >
              <Bell size={14} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
            </button>

            {/* User Avatar Mini Pill */}
            <div className="hidden lg:flex items-center gap-2.5 pl-2.5 border-l border-[#ded7c7]">
              <div className="w-8 h-8 rounded-full bg-[#2c2e2a] text-white flex items-center justify-center text-xs font-bold ring-2 ring-[#e0dbce]">
                {displayInitials}
              </div>
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-[#2c2e2a]">{displayName}</div>
                <div className="text-[10.5px] text-[#71756d]">Koordinator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body Canvas */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {bannerMsg && (
            <div
              className="flex items-center justify-between gap-3 bg-[#e8f6ed] border border-[#a8e3bc] text-[#14532d] px-4 py-3 rounded-2xl text-xs font-medium shadow-sm animate-fadeIn"
              role="status"
            >
              <div className="flex items-center gap-2">
                <span className="font-bold">✓</span>
                <span>{bannerMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setBannerMsg('')}
                className="font-bold hover:text-black p-1 text-sm leading-none"
                aria-label="Tutup notifikasi"
              >
                ✕
              </button>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <CoordinatorOverviewPage
              executiveStats={executiveStats}
              monthlyTrends={monthlyTrends}
              wasteBanks={wasteBanks}
              materialComposition={materialComposition}
              reportMonth={reportMonth}
              setReportMonth={setReportMonth}
              reportYear={reportYear}
              setReportYear={setReportYear}
              handleDownloadAggregate={handleDownloadAggregate}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'waste-banks' && (
            <CoordinatorWasteBanksPage
              wasteBanks={wasteBanks}
              searchQuery={searchQuery}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'analytics' && (
            <CoordinatorAnalyticsPage
              monthlyTrends={monthlyTrends}
              materialComposition={materialComposition}
              wasteBanks={wasteBanks}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'reports' && (
            <CoordinatorReportsPage
              wasteBanks={wasteBanks}
              materialComposition={materialComposition}
              reportMonth={reportMonth}
              setReportMonth={setReportMonth}
              reportYear={reportYear}
              setReportYear={setReportYear}
              handleDownloadAggregate={handleDownloadAggregate}
              setActiveTab={setActiveTab}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default CoordinatorDashboard;

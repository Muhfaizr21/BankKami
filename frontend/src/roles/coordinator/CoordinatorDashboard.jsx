import React, { useState, useEffect, useCallback } from 'react';
import FloworaShell from '../../components/flowora/FloworaShell';
import CoordinatorOverviewPage from './pages/CoordinatorOverviewPage';
import CoordinatorWasteBanksPage from './pages/CoordinatorWasteBanksPage';
import CoordinatorAnalyticsPage from './pages/CoordinatorAnalyticsPage';
import CoordinatorReportsPage from './pages/CoordinatorReportsPage';

/**
 * CoordinatorDashboard - Role 3: Koordinator RT/RW (Pak Hadi)
 * Kontainer utama yang menghubungkan 4 halaman modular di `./pages/`:
 * 1. CoordinatorOverviewPage (`dashboard` - Dashboard Statistik Wilayah)
 * 2. CoordinatorWasteBanksPage (`waste-banks` - Daftar & Status Bank Sampah)
 * 3. CoordinatorAnalyticsPage (`analytics` - Tren & Komposisi Material)
 * 4. CoordinatorReportsPage (`reports` - Unduh Rekap Agregat Bulanan & Zero PII)
 */
export const CoordinatorDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Pak Hadi';
  const displayInitials = displayName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'PH';
  const displayUnit = currentUser?.unitName || 'Wilayah RW 04 • Mode Privasi Agregat (Hanya-Baca)';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerMsg, setBannerMsg] = useState('');
  const [reportMonth, setReportMonth] = useState('November');
  const [reportYear, setReportYear] = useState('2026');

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

  // Struktur Sidebar Koordinator 100% Sesuai FITUR.md Bab 4.1
  const navGroups = [
    {
      title: 'Monitoring Wilayah',
      items: [
        { id: 'dashboard', label: 'Dashboard Statistik Wilayah', iconName: 'home' },
        { id: 'waste-banks', label: 'Daftar & Status Bank Sampah', iconName: 'tasks', badge: wasteBanks.length },
        { id: 'analytics', label: 'Tren & Komposisi Material', iconName: 'projects' },
        { id: 'reports', label: 'Unduh Rekap Agregat Bulanan', iconName: 'reports' },
      ],
    },
  ];

 const handleDownloadAggregate = async (format = 'CSV') => {
 if (format === 'PDF') {
 window.print();
    setBannerMsg(
 `Dialog cetak / simpan PDF Rekapitulasi Agregat Wilayah RW 04 (${reportMonth} ${reportYear}) dibuka tanpa data pribadi warga.`
  );
 return;
 }

 try {
 const res = await fetch('http://localhost:8080/api/v1/coordinator/reports/export?rw=RW%2004');
 if (res.ok) {
 const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
 a.download = `Rekap_Agregat_Wilayah_RW04_${reportMonth}_${reportYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setBannerMsg(
 `Rekapitulasi agregat wilayah RW 04 (${reportMonth} ${reportYear} - CSV) berhasil diunduh dari server tanpa data pribadi warga.`
  );
 return;
 }
 } catch {
 // Fallback ke generator CSV lokal jika backend offline
 }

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
 `Rekapitulasi agregat wilayah RW 04 (${reportMonth} ${reportYear} - ${format}) berhasil diunduh tanpa data pribadi warga.`
  );
};

  return (
    <FloworaShell
      unitLabel={displayUnit}
      searchPlaceholder="Cari unit bank sampah wilayah atau kategori material agregat..."
          searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      userName={displayName}
      userRoleBadge="Koordinator"
      userInitials={displayInitials}
      userAvatarBg="#254e6b"
      notifCount={1}
      notifications={[
        'Rekapitulasi agregat bulan November 2026 wilayah RW 04 siap diunduh untuk musyawarah warga.',
      ]}
      navGroups={navGroups}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onBackToLanding={onBackToLanding}
          >
      {bannerMsg && (
        <div
          style={{
            backgroundColor: '#dcfce7',
            border: '1px solid #86efac',
            color: '#14532d',
            padding: '10px 16px',
            borderRadius: 14,
            fontSize: 12.5,
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          >
          <span>{bannerMsg}</span>
          <button
            type="button"
            onClick={() => setBannerMsg('')}
            style={{ border: 'none', background: 'transparent', fontWeight: 700, cursor: 'pointer' }}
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
          displayName={displayName}
          unitName={displayUnit}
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
        />
      )}
    </FloworaShell>
  );
};

export default CoordinatorDashboard;

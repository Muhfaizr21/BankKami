import React, { useState } from 'react';
import FloworaShell from '../../components/flowora/FloworaShell';
import CoordinatorOverviewPage from './pages/CoordinatorOverviewPage';
import CoordinatorWasteBanksPage from './pages/CoordinatorWasteBanksPage';
import CoordinatorAnalyticsPage from './pages/CoordinatorAnalyticsPage';
import CoordinatorReportsPage from './pages/CoordinatorReportsPage';

/**
 * CoordinatorDashboard - Role 3: Koordinator RT/RW (Pak Hadi)
 * Kontainer utama yang menghubungkan 4 halaman modular di `./pages/`:
 * 1. CoordinatorOverviewPage (`dashboard` - Dashboard Statistik Wilayah FR-60)
 * 2. CoordinatorWasteBanksPage (`waste-banks` - Daftar & Status Bank Sampah FR-61)
 * 3. CoordinatorAnalyticsPage (`analytics` - Tren & Komposisi Material)
 * 4. CoordinatorReportsPage (`reports` - Unduh Rekap Agregat Bulanan FR-62 & Zero PII FR-63)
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

  // Data Statistik Agregat Wilayah RW 04 (FR-60, Zero PII FR-63)
  const monthlyTrends = [
    { month: 'Jul 2026', weightKg: 180.4, activeMembers: 84, deposits: 165 },
    { month: 'Ags 2026', weightKg: 220.1, activeMembers: 98, deposits: 194 },
    { month: 'Sep 2026', weightKg: 310.8, activeMembers: 115, deposits: 242 },
    { month: 'Okt 2026', weightKg: 360.2, activeMembers: 130, deposits: 281 },
    { month: 'Nov 2026', weightKg: 409.0, activeMembers: 142, deposits: 318 },
  ];

  // Daftar & Status Bank Sampah Wilayah RW 04 (FR-61)
  const wasteBanks = [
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
  ];

  // Komposisi Material Wilayah RW 04 (FITUR.md Bab 4.2.3)
  const materialComposition = [
    { category: 'Plastik PET (Bening & Kemasan)', weightKg: 621.8, pct: 42, transactions: 134, color: '#249758' },
    { category: 'Kardus & Kertas Lipat', weightKg: 473.8, pct: 32, transactions: 102, color: '#3b82f6' },
    { category: 'Logam & Kaleng Aluminium', weightKg: 236.9, pct: 16, transactions: 51, color: '#8b5cf6' },
    { category: 'Kaca & Botol Beling', weightKg: 148.0, pct: 10, transactions: 31, color: '#94a3b8' },
  ];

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
      `Rekapitulasi agregat wilayah RW 04 (${reportMonth} ${reportYear} - ${format}) berhasil diunduh tanpa data pribadi warga (FR-62 & FR-63).`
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

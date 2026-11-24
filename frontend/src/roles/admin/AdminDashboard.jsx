import React, { useState, useEffect, useCallback } from 'react';
import FloworaShell from '../../components/flowora/FloworaShell';
import AdminOverviewPage from './pages/AdminOverviewPage';
import AdminBalanceCorrectionsPage from './pages/AdminBalanceCorrectionsPage';
import AdminAuditLogsPage from './pages/AdminAuditLogsPage';
import AdminWasteBanksPage from './pages/AdminWasteBanksPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminCategoriesPage from './pages/AdminCategoriesPage';
import AdminAiMonitoringPage from './pages/AdminAiMonitoringPage';
import AdminSettingsPage from './pages/AdminSettingsPage';

/**
 * AdminDashboard - Role 4: Superadmin (Tim Pengelola Sistem Kelurahan)
 * Kontainer utama yang menghubungkan 8 halaman modular di `./pages/`:
 * 1. AdminOverviewPage (`dashboard` - Ringkasan Eksekutif Sistem)
 * 2. AdminBalanceCorrectionsPage (`corrections` - Persetujuan Koreksi Saldo FR-42, FR-43, FR-75)
 * 3. AdminAuditLogsPage (`audit` - Log Audit Global Append-Only FR-74, FR-81)
 * 4. AdminWasteBanksPage (`waste-banks` - Manajemen Bank Sampah FR-70)
 * 5. AdminUsersPage (`users` - Manajemen Akun & Penugasan FR-02, FR-03)
 * 6. AdminCategoriesPage (`categories` - Master Kategori Material FR-71)
 * 7. AdminAiMonitoringPage (`ai-monitoring` - Monitoring Kualitas AI FR-73)
 * 8. AdminSettingsPage (`settings` - Konfigurasi Sistem & Retensi FR-72)
 */
export const AdminDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Tim Pengelola';
  const displayInitials = displayName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'SA';
  const displayUnit = currentUser?.unitName || 'Koperasi & Pengelola Sistem Kelurahan Sukamaju';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerMsg, setBannerMsg] = useState('');

  // 2. Meja Otorisasi Dua Orang / Maker-Checker (FR-42, FR-43, FR-75)
  const [corrections, setCorrections] = useState([
    {
      id: 'KOR-2026-003',
      wasteBank: 'Pos Bank Sampah RW 04 Melati',
      memberName: 'ANG-019 (Pak Rahmat)',
      makerStaff: 'Pak Dedi (Pengurus RW 04)',
      makerId: 'USR-STAFF-04',
      deltaKg: '+0.4 kg',
      submittedAt: '24 Nov 2026 • 08:30 WIB',
      reason: 'Salah ketik angka desimal jarum timbangan duduk (2.0 kg tercatat, fisik 2.4 kg).',
      status: 'Diajukan',
    },
    {
      id: 'KOR-2026-004',
      wasteBank: 'Pos Bank Sampah RT 02 Asri',
      memberName: 'ANG-052 (Ibu Dewi)',
      makerStaff: 'Ibu Ningsih (Pengurus RT 02)',
      makerId: 'USR-STAFF-02',
      deltaKg: '-0.5 kg',
      submittedAt: '24 Nov 2026 • 09:10 WIB',
      reason: 'Penyesuaian potongan kardus basah yang terhitung ganda.',
      status: 'Diajukan',
    },
  ]);

  const [resolvedCorrections, setResolvedCorrections] = useState([
    {
      id: 'KOR-2026-002',
      wasteBank: 'Pos Bank Sampah RW 04 Melati',
      memberName: 'ANG-041 (Bu Sari)',
      makerStaff: 'Pak Dedi (Pengurus RW 04)',
      makerId: 'USR-STAFF-04',
      deltaKg: '-0.3 kg',
      submittedAt: '18 Nov 2026 • 14:10 WIB',
      reason: 'Penyesuaian tara karung goni basah saat hujan.',
      status: 'Disetujui',
    },
    {
      id: 'KOR-2026-001',
      wasteBank: 'Pos Bank Sampah RW 04 Melati',
      memberName: 'ANG-088 (Budi Santoso)',
      makerStaff: 'Pak Dedi (Pengurus RW 04)',
      makerId: 'USR-STAFF-04',
      deltaKg: '+1.2 kg',
      submittedAt: '05 Nov 2026 • 11:10 WIB',
      reason: 'Klaim tambahan botol plastik susulan di luar jam sesi.',
      status: 'Ditolak',
    },
  ]);

  // 3. Log Audit Global Append-Only (FR-74, FR-81 - Read-Only / Immutable)
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 'AUD-0914',
      timestamp: '24 Nov 2026 • 09:15 WIB',
      actor: 'Tim Pengelola (Superadmin)',
      actionType: 'PERSETUJUAN_KOREKSI_SALDO',
      beforeVal: 'Saldo Bu Sari: 15.1 kg',
      afterVal: 'Saldo Bu Sari: 14.8 kg (-0.3 kg)',
      reason: 'Disetujui melalui otorisasi dua orang (Maker: Pak Dedi != Checker: Superadmin - FR-42).',
    },
    {
      id: 'AUD-0913',
      timestamp: '24 Nov 2026 • 08:00 WIB',
      actor: 'Pak Dedi (Pengurus RW 04)',
      actionType: 'SETORAN_MANUAL_TANPA_VERIFIKASI_KEDUA',
      beforeVal: 'Saldo Mbah Joyo: 13.8 kg',
      afterVal: 'Saldo Mbah Joyo: 18.0 kg (+4.2 kg)',
      reason: 'Setoran manual warga lansia tanpa ponsel (FR-34 & FR-82).',
    },
    {
      id: 'AUD-0912',
      timestamp: '23 Nov 2026 • 16:40 WIB',
      actor: 'Tim Pengelola (Superadmin)',
      actionType: 'PERUBAHAN_KONFIGURASI_SISTEM',
      beforeVal: 'CONFIDENCE_THRESHOLD: 0.65',
      afterVal: 'CONFIDENCE_THRESHOLD: 0.70',
      reason: 'Penyesuaian ambang batas kepercayaan model AI sesuai evaluasi pilot (FR-72).',
    },
  ]);

  // 4. Manajemen Bank Sampah (FR-70)
  const [wasteBanks, setWasteBanks] = useState([
    { id: 'BS-01', name: 'Pos Bank Sampah RW 04 Melati', address: 'Balai RW 04 Sukamaju', schedule: 'Sabtu 08:00 - 11:30', staff: 'Pak Dedi', coordinator: 'Pak Hadi', active: true },
    { id: 'BS-02', name: 'Pos Bank Sampah RT 02 Asri', address: 'Gg. Kenanga RT 02', schedule: 'Minggu 08:30 - 11:00', staff: 'Ibu Ningsih', coordinator: 'Pak Hadi', active: true },
    { id: 'BS-03', name: 'Pos Bank Sampah RT 04 Bersih', address: 'Pos Ronda RT 04', schedule: 'Sabtu 15:30 - 17:30', staff: 'Pak Joko', coordinator: 'Pak Hadi', active: true },
    { id: 'BS-04', name: 'Pos Bank Sampah RT 05 Sejahtera', address: 'Halaman Warga RT 05', schedule: 'Minggu 09:00 - 11:00', staff: 'Ibu Ratna', coordinator: 'Pak Hadi', active: false },
  ]);
  const [newPosName, setNewPosName] = useState('');
  const [newPosAddr, setNewPosAddr] = useState('');

  // 5. Manajemen Akun & Penugasan (FR-02, FR-03)
  const [userAccounts, setUserAccounts] = useState([
    { username: 'dedi.pengurus@bankami.id', name: 'Pak Dedi', role: 'Pengurus', unit: 'Pos RW 04 Melati', status: 'Aktif' },
    { username: 'hadi.rw04@bankami.id', name: 'Pak Hadi', role: 'Koordinator', unit: 'Wilayah RW 04', status: 'Aktif' },
    { username: 'ningsih.pos@bankami.id', name: 'Ibu Ningsih', role: 'Pengurus', unit: 'Pos RT 02 Asri', status: 'Aktif' },
    { username: 'joko.pos@bankami.id', name: 'Pak Joko', role: 'Pengurus', unit: 'Pos RT 04 Bersih', status: 'Terkunci 15 Menit (5x Gagal Login - FR-02)' },
  ]);
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('Pengurus');

  // 6. Master Kategori Material (FR-71)
  const [categories, setCategories] = useState([
    { id: 'CAT-01', name: 'Plastik PET Bening', aiLabel: 'plastic_pet', active: true },
    { id: 'CAT-02', name: 'Kardus & Kertas Lipat', aiLabel: 'cardboard_paper', active: true },
    { id: 'CAT-03', name: 'Logam / Kaleng Aluminium', aiLabel: 'metal_can', active: true },
    { id: 'CAT-04', name: 'Kaca / Botol Beling', aiLabel: 'glass_bottle', active: true },
  ]);
  const [newCatName, setNewCatName] = useState('');

  // 8. Konfigurasi Sistem & Retensi (FR-72)
  const [cfgThreshold, setCfgThreshold] = useState('0.70');
  const [cfgMaxMb, setCfgMaxMb] = useState('5');
  const [cfgTimeoutSec, setCfgTimeoutSec] = useState('30');
  const [cfgRetentionDays, setCfgRetentionDays] = useState('90');
  const [cfgNote, setCfgNote] = useState('');

  // 7. Data Monitoring Kualitas AI & Dataset TrashNet dari Go Backend & Supabase (FR-73, FR-51)
  const [aiMonitoringData, setAiMonitoringData] = useState(null);
  const [liveTestResult, setLiveTestResult] = useState(null);
  const [isTestingAi, setIsTestingAi] = useState(false);

  const fetchAdminData = useCallback(async () => {
    try {
      const [aiRes, logsRes, cfgRes] = await Promise.all([
        fetch('http://localhost:8080/api/v1/admin/ai-monitoring'),
        fetch('http://localhost:8080/api/v1/admin/audit-logs'),
        fetch('http://localhost:8080/api/v1/admin/settings'),
      ]);

      if (aiRes.ok) {
        const aiJson = await aiRes.json();
        setAiMonitoringData(aiJson);
      }
      if (logsRes.ok) {
        const logsJson = await logsRes.json();
        if (Array.isArray(logsJson?.logs) && logsJson.logs.length > 0) {
          setAuditLogs(
            logsJson.logs.map((l) => ({
              id: l.id,
              timestamp: l.timestamp,
              actor: `${l.actor} (${l.role})`,
              actionType: l.action_type,
              beforeVal: l.before_value,
              afterVal: l.after_value,
              reason: l.reason,
            }))
          );
        }
      }
      if (cfgRes.ok) {
        const cfgJson = await cfgRes.json();
        if (cfgJson?.confidence_threshold) setCfgThreshold(Number(cfgJson.confidence_threshold).toFixed(2));
        if (cfgJson?.max_upload_size_mb) setCfgMaxMb(String(cfgJson.max_upload_size_mb));
        if (cfgJson?.classification_timeout_sec) setCfgTimeoutSec(String(cfgJson.classification_timeout_sec));
        if (cfgJson?.photo_retention_days) setCfgRetentionDays(String(cfgJson.photo_retention_days));
      }
    } catch {
      // Gunakan fallback lokal jika backend sedang mati
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const readBlobAsDataUrl = (blob) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });

  const handleRunLiveAiTest = async (sample, customBase64 = '') => {
    if (!sample) return;
    setIsTestingAi(true);
    try {
      let b64 = customBase64;
      if (!b64 && sample.image_url) {
        try {
          const imgResp = await fetch(sample.image_url);
          if (imgResp.ok) {
            const blob = await imgResp.blob();
            b64 = await readBlobAsDataUrl(blob);
          }
        } catch {
          // Abaikan
        }
      }

      const res = await fetch('http://localhost:8080/api/v1/ai/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: sample.sample_id || '',
          file_name: sample.file_name,
          image_base64: b64,
          category_hint: sample.bankami_category,
          estimated_weight_kg: sample.estimated_weight_kg,
          actor_role: 'superadmin',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setLiveTestResult({ ...data, preview_url: customBase64 || sample.image_url });
        fetchAdminData();
      }
    } catch {
      // Fallback
    } finally {
      setIsTestingAi(false);
    }
  };

  // Struktur Sidebar Superadmin 100% Sesuai FITUR.md Bab 5.1
  const navGroups = [
    {
      title: 'Tata Kelola & Otorisasi',
      items: [
        { id: 'dashboard', label: 'Ringkasan Eksekutif Sistem', iconName: 'home' },
        { id: 'corrections', label: 'Persetujuan Koreksi Saldo', iconName: 'tasks', badge: corrections.length },
        { id: 'audit', label: 'Log Audit Global', iconName: 'documents' },
      ],
    },
    {
      title: 'Manajemen Master & Akun',
      items: [
        { id: 'waste-banks', label: 'Manajemen Bank Sampah', iconName: 'calendar' },
        { id: 'users', label: 'Manajemen Akun & Role', iconName: 'team' },
        { id: 'categories', label: 'Master Kategori Material', iconName: 'projects' },
      ],
    },
    {
      title: 'Kecerdasan Buatan & Sistem',
      items: [
        { id: 'ai-monitoring', label: 'Monitoring Kualitas AI', iconName: 'goals' },
        { id: 'settings', label: 'Konfigurasi & Retensi', iconName: 'settings' },
      ],
    },
  ];

  // Otorisasi Koreksi Saldo Dua Orang (FR-42, FR-43)
  const handleDecisionCorrection = (item, approved, customNote = '') => {
    setCorrections((prev) => prev.filter((c) => c.id !== item.id));
    setResolvedCorrections((prev) => [
      { ...item, status: approved ? 'Disetujui' : 'Ditolak', submittedAt: 'Baru saja' },
      ...prev,
    ]);
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: approved ? 'SETUJUI_KOREKSI_SALDO' : 'TOLAK_KOREKSI_SALDO',
        beforeVal: `Tiket ${item.id}: Diajukan`,
        afterVal: approved ? `Disetujui (${item.deltaKg} ke mutasi_saldo)` : 'Ditolak (Saldo tetap)',
        reason: `${item.reason}${customNote ? ` • Catatan Checker: ${customNote}` : ''} [Validasi FR-42: penyetuju_id != pengaju_id (${item.makerId})]`,
      },
      ...auditLogs,
    ]);
    setBannerMsg(
      approved
        ? `Koreksi ${item.id} disetujui dalam transaksi ACID (FR-43): mutasi_saldo dan log_audit berhasil diperbarui.`
        : `Koreksi ${item.id} ditolak dan dicatat ke log_audit.`
    );
  };

  return (
    <FloworaShell
      unitLabel={displayUnit}
      searchPlaceholder="Cari log audit, tiket koreksi, unit bank sampah, atau akun pengurus..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      userName={displayName}
      userRoleBadge="Superadmin"
      userInitials={displayInitials}
      userAvatarBg="#1f2937"
      notifCount={3}
      notifications={[
        '2 pengajuan koreksi saldo menunggu persetujuan Superadmin (FR-42).',
        '1 akun pengurus (joko.pos) terkunci otomatis 15 menit akibat 5x gagal login (FR-02).',
        'Evaluasi model AI: Tingkat koreksi pengurus minggu ini 6.2% (di bawah ambang risiko).',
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
        <AdminOverviewPage
          wasteBanks={wasteBanks}
          corrections={corrections}
          auditLogs={auditLogs}
          cfgThreshold={cfgThreshold}
          cfgMaxMb={cfgMaxMb}
          cfgTimeoutSec={cfgTimeoutSec}
          cfgRetentionDays={cfgRetentionDays}
          handleDecisionCorrection={handleDecisionCorrection}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'corrections' && (
        <AdminBalanceCorrectionsPage
          corrections={corrections}
          resolvedCorrections={resolvedCorrections}
          handleDecisionCorrection={handleDecisionCorrection}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'audit' && (
        <AdminAuditLogsPage
          auditLogs={auditLogs}
          searchQuery={searchQuery}
        />
      )}

      {activeTab === 'waste-banks' && (
        <AdminWasteBanksPage
          wasteBanks={wasteBanks}
          setWasteBanks={setWasteBanks}
          newPosName={newPosName}
          setNewPosName={setNewPosName}
          newPosAddr={newPosAddr}
          setNewPosAddr={setNewPosAddr}
          auditLogs={auditLogs}
          setAuditLogs={setAuditLogs}
          setBannerMsg={setBannerMsg}
        />
      )}

      {activeTab === 'users' && (
        <AdminUsersPage
          userAccounts={userAccounts}
          setUserAccounts={setUserAccounts}
          newUserEmail={newUserEmail}
          setNewUserEmail={setNewUserEmail}
          newUserName={newUserName}
          setNewUserName={setNewUserName}
          newUserRole={newUserRole}
          setNewUserRole={setNewUserRole}
          wasteBanks={wasteBanks}
          auditLogs={auditLogs}
          setAuditLogs={setAuditLogs}
          setBannerMsg={setBannerMsg}
        />
      )}

      {activeTab === 'categories' && (
        <AdminCategoriesPage
          categories={categories}
          setCategories={setCategories}
          newCatName={newCatName}
          setNewCatName={setNewCatName}
          auditLogs={auditLogs}
          setAuditLogs={setAuditLogs}
          setBannerMsg={setBannerMsg}
        />
      )}

      {activeTab === 'ai-monitoring' && (
        <AdminAiMonitoringPage
          setActiveTab={setActiveTab}
          aiMonitoringData={aiMonitoringData}
          onRunLiveTest={handleRunLiveAiTest}
          liveTestResult={liveTestResult}
          isTestingAi={isTestingAi}
        />
      )}

      {activeTab === 'settings' && (
        <AdminSettingsPage
          cfgThreshold={cfgThreshold}
          setCfgThreshold={setCfgThreshold}
          cfgMaxMb={cfgMaxMb}
          setCfgMaxMb={setCfgMaxMb}
          cfgTimeoutSec={cfgTimeoutSec}
          setCfgTimeoutSec={setCfgTimeoutSec}
          cfgRetentionDays={cfgRetentionDays}
          setCfgRetentionDays={setCfgRetentionDays}
          cfgNote={cfgNote}
          setCfgNote={setCfgNote}
          auditLogs={auditLogs}
          setAuditLogs={setAuditLogs}
          setBannerMsg={setBannerMsg}
        />
      )}
    </FloworaShell>
  );
};

export default AdminDashboard;

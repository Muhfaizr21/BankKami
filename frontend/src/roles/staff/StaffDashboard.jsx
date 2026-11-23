import React, { useState } from 'react';
import FloworaShell from '../../components/flowora/FloworaShell';
import StaffOverviewPage from './pages/StaffOverviewPage';
import StaffVerificationQueuePage from './pages/StaffVerificationQueuePage';
import StaffManualDepositPage from './pages/StaffManualDepositPage';
import StaffHistoryPage from './pages/StaffHistoryPage';
import StaffBalanceCorrectionPage from './pages/StaffBalanceCorrectionPage';
import StaffMembersPage from './pages/StaffMembersPage';
import StaffReportsPage from './pages/StaffReportsPage';

/**
 * StaffDashboard - Role 2: Pengurus (Petugas Pos Bank Sampah - Pak Dedi)
 * Kontainer utama yang menghubungkan 7 halaman modular di `./pages/`:
 * 1. StaffOverviewPage (`dashboard` - Ringkasan Pos Hari Ini)
 * 2. StaffVerificationQueuePage (`queue` - Antrean Verifikasi FR-30..FR-35)
 * 3. StaffManualDepositPage (`manual` - Input Setoran Manual FR-34, FR-82)
 * 4. StaffHistoryPage (`history` - Riwayat Setoran Pos)
 * 5. StaffBalanceCorrectionPage (`correction` - Pengajuan Koreksi Saldo FR-40..FR-42)
 * 6. StaffMembersPage (`members` - Daftar Anggota Pos)
 * 7. StaffReportsPage (`report` - Laporan Bulanan CSV / PDF FR-80)
 */
export const StaffDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Pak Dedi';
  const displayInitials = displayName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'PD';
  const displayUnit = currentUser?.unitName || 'Pos Bank Sampah RW 04 Melati';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerMsg, setBannerMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // State Halaman 2: Antrean Verifikasi Urutan Prioritas Otomatis (FR-30)
  const [queueFilter, setQueueFilter] = useState('ALL');
  const [splitMixedMaterial, setSplitMixedMaterial] = useState(false);
  const [secondaryCategory, setSecondaryCategory] = useState('Plastik PET (Bening)');
  const [secondaryWeight, setSecondaryWeight] = useState('0.8');

  const [queue, setQueue] = useState([
    {
      id: 'SET-2026-014',
      priorityGroup: 'PERLU_PERHATIAN',
      priorityLabel: '1. Perlu Perhatian (< 0.70)',
      memberCode: 'ANG-041',
      memberName: 'Bu Sari (RT 02)',
      submittedAt: '08:42 WIB',
      category: 'Kertas & Kardus',
      estimatedWeightKg: 3.1,
      confidence: 0.62,
      isDuplicate: false,
      version: 1,
      photoName: 'kardus_teras_pagi.jpg',
      sha256: 'e3b0c44298fc1c149afbf4c8996fb924...114a',
      pHashDistance: 'Jarak 18 (Unik / Bukan Duplikat)',
      warningDetail: 'Skor kepercayaan AI 0.62 (< 0.70) akibat pencahayaan redup (FR-22). Periksa fisik kelembapan kardus.',
    },
    {
      id: 'SET-2026-016',
      priorityGroup: 'INDIKASI_DUPLIKAT',
      priorityLabel: '2. Indikasi Duplikat (pHash)',
      memberCode: 'ANG-088',
      memberName: 'Budi Santoso (RT 05)',
      submittedAt: '08:55 WIB',
      category: 'Kaleng Logam / Aluminium',
      estimatedWeightKg: 1.0,
      confidence: 0.92,
      isDuplicate: true,
      version: 1,
      photoName: 'kaleng_susu_bekas.jpg',
      sha256: '8f14e45fceea167a5a36dedd4bea2543...901c',
      pHashDistance: 'Jarak 2 (Mirip 98% dengan SET-2026-004)',
      warningDetail: 'Terdeteksi kemiripan perceptual hash (pHash jarak 2) dengan setoran SET-2026-004. Tombol Konfirmasi dikunci (FR-35).',
    },
    {
      id: 'SET-2026-015',
      priorityGroup: 'SIAP_TIMBANG',
      priorityLabel: '3. Siap Timbang (>= 0.70)',
      memberCode: 'ANG-019',
      memberName: 'Pak Rahmat (RT 03)',
      submittedAt: '09:05 WIB',
      category: 'Plastik PET (Bening)',
      estimatedWeightKg: 2.4,
      confidence: 0.94,
      isDuplicate: false,
      version: 1,
      photoName: 'botol_pet_bening.jpg',
      sha256: '4a89f10c32b99e11d8201a77c450e112...88b2',
      pHashDistance: 'Jarak 24 (Unik / Lolos)',
      warningDetail: 'Lolos verifikasi awal AI (Skor 0.94 >= 0.70). Siap ditimbang fisik di meja pos.',
    },
    {
      id: 'SET-2026-017',
      priorityGroup: 'SIAP_TIMBANG',
      priorityLabel: '3. Siap Timbang (>= 0.70)',
      memberCode: 'ANG-052',
      memberName: 'Ibu Dewi (RT 04)',
      submittedAt: '09:18 WIB',
      category: 'Kaca / Botol Beling',
      estimatedWeightKg: 2.0,
      confidence: 0.89,
      isDuplicate: false,
      version: 1,
      photoName: 'botol_kecap_kaca.jpg',
      sha256: '7c41b09e12fa49b8213e90a114c00899...441f',
      pHashDistance: 'Jarak 21 (Unik / Lolos)',
      warningDetail: 'Botol kaca utuh bersih (Skor 0.89 >= 0.70). Siap ditimbang di meja pos.',
    },
  ]);

  const [selectedQueueId, setSelectedQueueId] = useState('SET-2026-014');
  const [physicalWeight, setPhysicalWeight] = useState('3.1');
  const [physicalCategory, setPhysicalCategory] = useState('Kertas & Kardus');
  const [reasonText, setReasonText] = useState('');

  // State Halaman 4: Riwayat Setoran Pos Selesai Diproses (FITUR.md Bab 3.2.4)
  const [historyStatusFilter, setHistoryStatusFilter] = useState('ALL');
  const [historyCategoryFilter, setHistoryCategoryFilter] = useState('ALL');
  const [selectedHistoryId, setSelectedHistoryId] = useState('SET-2026-012');
  const [historyList, setHistoryList] = useState([
    {
      id: 'SET-2026-012',
      date: '24 Nov 2026 • 08:15 WIB',
      member: 'ANG-041 (Bu Sari)',
      category: 'Plastik PET (Bening)',
      estimatedKg: 1.7,
      weightKg: 1.8,
      status: 'Dikonfirmasi',
      verifier: 'Pak Dedi (Pengurus RW 04)',
      auditHash: '9a88c112...e401',
      note: 'Disetujui sesuai hasil timbangan duduk fisik Pos RW 04 (1.8 kg).',
    },
    {
      id: 'MAN-2026-010',
      date: '24 Nov 2026 • 08:00 WIB',
      member: 'ANG-099 (Mbah Joyo)',
      category: 'Kertas & Kardus',
      estimatedKg: 4.2,
      weightKg: 4.2,
      status: 'Dikonfirmasi (Manual)',
      verifier: 'Pak Dedi (Pengurus RW 04)',
      auditHash: '88defa11...c204',
      note: 'Setoran manual warga tanpa HP (Penanda audit: tanpa verifikasi kedua - FR-82).',
    },
    {
      id: 'SET-2026-009',
      date: '16 Nov 2026 • 09:20 WIB',
      member: 'ANG-041 (Bu Sari)',
      category: 'Kertas & Kardus',
      estimatedKg: 3.5,
      weightKg: 3.2,
      status: 'Dikoreksi',
      verifier: 'Pak Dedi (Pengurus RW 04)',
      auditHash: '6d12fa49...b821',
      note: 'Dikoreksi dari 3.5 kg ke 3.2 kg. Alasan: Pengurangan tara tali rafia dan kardus lembap 0.3 kg.',
    },
    {
      id: 'SET-2026-006',
      date: '09 Nov 2026 • 10:15 WIB',
      member: 'ANG-088 (Budi Santoso)',
      category: 'Plastik PET (Bening)',
      estimatedKg: 2.0,
      weightKg: 0,
      status: 'Duplikat',
      verifier: 'Pak Dedi (Pengurus RW 04)',
      auditHash: '4f10bc92...d019',
      note: 'Ditolak karena menggunakan foto yang sama berulang kali (FR-35). Saldo tidak bertambah.',
    },
    {
      id: 'SET-2026-005',
      date: '09 Nov 2026 • 10:05 WIB',
      member: 'ANG-041 (Bu Sari)',
      category: 'Kertas & Kardus',
      estimatedKg: 1.5,
      weightKg: 0,
      status: 'Ditolak',
      verifier: 'Pak Dedi (Pengurus RW 04)',
      auditHash: '1a90ee41...f712',
      note: 'Ditolak pengurus. Alasan: Kertas bungkus makanan basah dan berminyak.',
    },
  ]);

  // State Halaman 3: Input Setoran Manual (FR-34, FR-82)
  const [manualMember, setManualMember] = useState('ANG-099 (Mbah Joyo - RT 01)');
  const [manualCat, setManualCat] = useState('Kertas & Kardus');
  const [manualKg, setManualKg] = useState('3.5');
  const [manualNote, setManualNote] = useState('Warga lansia menyetor langsung ke meja timbang tanpa ponsel.');

  // State Halaman 5: Pengajuan Koreksi Saldo (FR-41, FR-42)
  const [correctionFilter, setCorrectionFilter] = useState('ALL');
  const [corrections, setCorrections] = useState([
    {
      id: 'KOR-2026-003',
      member: 'ANG-019 (Pak Rahmat)',
      depositRef: 'SET-2026-011',
      deltaKg: '+0.4 kg',
      submittedAt: '24 Nov 2026 • 08:30 WIB',
      reason: 'Salah ketik angka desimal jarum timbangan duduk (2.0 kg seharusnya 2.4 kg).',
      status: 'Diajukan',
      checkerNote: 'Menunggu pemeriksaan & persetujuan Superadmin (FR-42).',
    },
    {
      id: 'KOR-2026-002',
      member: 'ANG-041 (Bu Sari)',
      depositRef: 'SET-2026-007',
      deltaKg: '-0.3 kg',
      submittedAt: '18 Nov 2026 • 13:45 WIB',
      reason: 'Penyesuaian tara karung goni basah saat hujan.',
      status: 'Disetujui',
      checkerNote: 'Disetujui oleh Tim Pengelola (Superadmin) dalam transaksi ACID (FR-43).',
    },
    {
      id: 'KOR-2026-001',
      member: 'ANG-088 (Budi Santoso)',
      depositRef: 'SET-2026-002',
      deltaKg: '+1.2 kg',
      submittedAt: '05 Nov 2026 • 11:10 WIB',
      reason: 'Klaim tambahan botol plastik susulan di luar jam sesi.',
      status: 'Ditolak',
      checkerNote: 'Ditolak Superadmin: Setoran susulan wajib dibuat sebagai transaksi setoran baru.',
    },
  ]);
  const [corrMember, setCorrMember] = useState('ANG-041 (Bu Sari)');
  const [corrRef, setCorrRef] = useState('SET-2026-012');
  const [corrSign, setCorrSign] = useState('+');
  const [corrVal, setCorrVal] = useState('0.3');
  const [corrReason, setCorrReason] = useState('');

  // State Halaman 6: Daftar Anggota Pos RW 04 (FITUR.md Bab 3.2.6)
  const [memberRtFilter, setMemberRtFilter] = useState('ALL');
  const [selectedMemberCode, setSelectedMemberCode] = useState('ANG-041');
  const membersList = [
    {
      code: 'ANG-041',
      name: 'Bu Sari',
      rt: 'RT 02',
      status: 'Aktif Menyetor',
      channel: 'Kamera AI Ponsel',
      totalDeposits: 12,
      lastDeposit: '24 Nov 2026 (2.4 kg)',
      balanceKg: 14.8,
    },
    {
      code: 'ANG-019',
      name: 'Pak Rahmat',
      rt: 'RT 03',
      status: 'Aktif Menyetor',
      channel: 'Kamera AI Ponsel',
      totalDeposits: 15,
      lastDeposit: '24 Nov 2026 (2.4 kg)',
      balanceKg: 22.4,
    },
    {
      code: 'ANG-099',
      name: 'Mbah Joyo (Lansia)',
      rt: 'RT 01',
      status: 'Aktif (Manual Pos)',
      channel: 'Meja Timbang Manual (FR-34)',
      totalDeposits: 9,
      lastDeposit: '24 Nov 2026 (4.2 kg)',
      balanceKg: 18.0,
    },
    {
      code: 'ANG-088',
      name: 'Budi Santoso',
      rt: 'RT 05',
      status: 'Aktif Menyetor',
      channel: 'Kamera AI Ponsel',
      totalDeposits: 6,
      lastDeposit: '24 Nov 2026 (1.0 kg)',
      balanceKg: 8.5,
    },
    {
      code: 'ANG-052',
      name: 'Ibu Dewi',
      rt: 'RT 04',
      status: 'Aktif Menyetor',
      channel: 'Kamera AI Ponsel',
      totalDeposits: 8,
      lastDeposit: '24 Nov 2026 (2.0 kg)',
      balanceKg: 11.2,
    },
    {
      code: 'ANG-064',
      name: 'Pak Hendra (Lansia)',
      rt: 'RT 02',
      status: 'Aktif (Manual Pos)',
      channel: 'Meja Timbang Manual (FR-34)',
      totalDeposits: 7,
      lastDeposit: '16 Nov 2026 (3.0 kg)',
      balanceKg: 9.6,
    },
  ];

  // State Halaman 7: Laporan Bulanan (FR-80)
  const [reportMonth, setReportMonth] = useState('November');
  const [reportYear, setReportYear] = useState('2026');

  // Katalog Kategori Material Pos
  const materialCatalog = [
    { code: 'PET-01', name: 'Plastik PET (Bening)', color: '#249758', bg: '#eef9f2' },
    { code: 'PAP-02', name: 'Kertas & Kardus', color: '#2563eb', bg: '#eef6ff' },
    { code: 'MET-03', name: 'Kaleng Logam / Aluminium', color: '#7c5dfa', bg: '#f4f1fe' },
    { code: 'GLS-04', name: 'Kaca / Botol Beling', color: '#d97706', bg: '#fff8eb' },
  ];

  // Struktur Sidebar Pengurus 100% Sesuai FITUR.md Bab 3.1
  const navGroups = [
    {
      title: 'Operasional Pos',
      items: [
        { id: 'dashboard', label: 'Ringkasan Pos Hari Ini', iconName: 'home' },
        { id: 'queue', label: 'Antrean Verifikasi', iconName: 'tasks', badge: queue.length },
        { id: 'manual', label: 'Input Setoran Manual', iconName: 'calendar' },
        { id: 'history', label: 'Riwayat Setoran Pos', iconName: 'documents' },
      ],
    },
    {
      title: 'Pembukuan & Pelaporan',
      items: [
        {
          id: 'correction',
          label: 'Pengajuan Koreksi Saldo',
          iconName: 'goals',
          badge: corrections.filter((c) => c.status === 'Diajukan').length,
        },
        { id: 'members', label: 'Daftar Anggota Pos', iconName: 'team' },
        { id: 'report', label: 'Laporan Bulanan (CSV/PDF)', iconName: 'reports' },
      ],
    },
  ];

  const filteredQueue = queue.filter((q) => {
    const matchSearch =
      q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.memberCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (queueFilter === 'ALL') return true;
    return q.priorityGroup === queueFilter;
  });

  const activeItem = queue.find((q) => q.id === selectedQueueId) || filteredQueue[0] || queue[0];

  const handleDecision = (type) => {
    if (!activeItem) return;
    setErrorMsg('');

    if ((type === 'KOREKSI' || type === 'TOLAK') && reasonText.trim().length < 10) {
      setErrorMsg(
        'Ditolak (FR-32): Alasan tertulis wajib diisi minimal 10 karakter untuk keputusan Koreksi atau Tolak.'
      );
      return;
    }

    const kgVal = parseFloat(physicalWeight) || activeItem.estimatedWeightKg;
    const extraKg = splitMixedMaterial ? parseFloat(secondaryWeight) || 0 : 0;
    const totalKg = parseFloat((kgVal + extraKg).toFixed(1));

    let statusLabel = 'Dikonfirmasi';
    let noteText = `Disetujui sesuai timbangan fisik (${kgVal} kg) [version=${activeItem.version}].`;

    if (type === 'KOREKSI') {
      statusLabel = 'Dikoreksi';
      const splitInfo = splitMixedMaterial
        ? ` + Pecah baris setoran_baris: ${secondaryCategory} (${extraKg} kg)`
        : '';
      noteText = `Dikoreksi ke ${physicalCategory} (${kgVal} kg)${splitInfo}. Alasan: ${reasonText.trim()}`;
    } else if (type === 'TOLAK') {
      statusLabel = 'Ditolak';
      noteText = `Ditolak pengurus. Alasan: ${reasonText.trim()}`;
    } else if (type === 'DUPLIKAT') {
      statusLabel = 'Duplikat';
      noteText = 'Ditetapkan sebagai foto duplikat berulang (FR-35). Saldo tidak bertambah.';
    }

    setHistoryList([
      {
        id: activeItem.id,
        date: 'Baru saja',
        member: `${activeItem.memberCode} (${activeItem.memberName})`,
        category: type === 'KOREKSI' ? physicalCategory : activeItem.category,
        estimatedKg: activeItem.estimatedWeightKg,
        weightKg: type === 'TOLAK' || type === 'DUPLIKAT' ? 0 : totalKg,
        status: statusLabel,
        verifier: 'Pak Dedi (Pengurus RW 04)',
        auditHash: 'c71a902b...f418',
        note: noteText,
      },
      ...historyList,
    ]);

    const remaining = queue.filter((q) => q.id !== activeItem.id);
    setQueue(remaining);
    if (remaining[0]) {
      setSelectedQueueId(remaining[0].id);
      setPhysicalWeight(String(remaining[0].estimatedWeightKg));
      setPhysicalCategory(remaining[0].category);
    }
    setReasonText('');
    setSplitMixedMaterial(false);
    setBannerMsg(
      `Keputusan [${statusLabel}] untuk ${activeItem.id} berhasil disimpan ke mutasi_saldo (version=${activeItem.version}).`
    );
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    const newId = `MAN-2026-0${queue.length + 18}`;
    const newItem = {
      id: newId,
      priorityGroup: 'SIAP_TIMBANG',
      priorityLabel: '3. Siap Timbang (Manual Pos)',
      memberCode: manualMember.split(' ')[0],
      memberName: manualMember,
      submittedAt: 'Baru saja',
      category: manualCat,
      estimatedWeightKg: parseFloat(manualKg) || 2.0,
      confidence: 1.0,
      isDuplicate: false,
      version: 1,
      photoName: 'tanpa_foto_hp.manual',
      sha256: 'MANUAL-ENTRY-POS-RW04',
      pHashDistance: 'Setoran Fisik Langsung (Tanpa Foto)',
      warningDetail: `${manualNote} Penanda audit otomatis: "tanpa verifikasi kedua" (FR-82).`,
    };
    setQueue([...queue, newItem]);
    setSelectedQueueId(newId);
    setPhysicalWeight(String(newItem.estimatedWeightKg));
    setPhysicalCategory(newItem.category);
    setBannerMsg(
      `Setoran manual ${newId} berhasil dimasukkan ke antrean verifikasi dengan penanda audit "tanpa verifikasi kedua" (FR-34 & FR-82).`
    );
    setActiveTab('queue');
  };

  const handleCorrectionSubmit = (e) => {
    e.preventDefault();
    if (corrReason.trim().length < 10) {
      setErrorMsg('Alasan tertulis pengajuan koreksi saldo wajib minimal 10 karakter (FR-41).');
      return;
    }
    const newId = `KOR-2026-00${corrections.length + 4}`;
    const formattedDelta = `${corrSign}${parseFloat(corrVal || 0.1).toFixed(1)} kg`;
    setCorrections([
      {
        id: newId,
        member: corrMember,
        depositRef: corrRef || 'Tanpa Referensi Spesifik',
        deltaKg: formattedDelta,
        submittedAt: 'Baru saja',
        reason: corrReason.trim(),
        status: 'Diajukan',
        checkerNote: 'Menunggu pemeriksaan & persetujuan Superadmin (FR-42).',
      },
      ...corrections,
    ]);
    setCorrReason('');
    setErrorMsg('');
    setBannerMsg(
      `Pengajuan koreksi ${newId} (${formattedDelta}) berhasil dikirim. Menunggu persetujuan Superadmin (FR-42).`
    );
  };

  const handleDownloadReport = (format = 'CSV') => {
    const csv =
      'ID_Setoran,Waktu,Anggota,Kategori,Estimasi_Kg,Berat_Fisik_Kg,Status,Verifikator,Catatan\n' +
      historyList
        .map(
          (h) =>
            `${h.id},"${h.date}","${h.member}","${h.category}",${h.estimatedKg},${h.weightKg},"${h.status}","${h.verifier}","${h.note}"`
        )
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_Bulanan_Pos_RW04_${reportMonth}_${reportYear}.${format.toLowerCase()}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setBannerMsg(`Laporan resmi Pos RW 04 (${reportMonth} ${reportYear} - ${format}) berhasil diunduh (FR-80).`);
  };

  const filteredHistory = historyList.filter((h) => {
    const matchSearch =
      h.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.member.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.status.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (historyStatusFilter !== 'ALL' && !h.status.toUpperCase().includes(historyStatusFilter)) return false;
    if (historyCategoryFilter !== 'ALL' && h.category !== historyCategoryFilter) return false;
    return true;
  });

  const activeHistoryDetail =
    historyList.find((h) => h.id === selectedHistoryId) || filteredHistory[0] || historyList[0];

  const filteredCorrections = corrections.filter((c) => {
    if (correctionFilter === 'ALL') return true;
    return c.status.toUpperCase() === correctionFilter;
  });

  const filteredMembers = membersList.filter((m) => {
    const matchSearch =
      m.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.rt.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (memberRtFilter === 'ALL') return true;
    return m.rt === memberRtFilter;
  });

  const activeMemberDetail =
    membersList.find((m) => m.code === selectedMemberCode) || filteredMembers[0] || membersList[0];

  return (
    <FloworaShell
      unitLabel={displayUnit}
      searchPlaceholder="Cari kode setoran (SET-xxx), nama warga, atau riwayat verifikasi..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      userName={displayName}
      userRoleBadge="Pengurus"
      userInitials={displayInitials}
      userAvatarBg="#1e5e36"
      notifCount={4}
      notifications={[
        '1 setoran baru (SET-2026-014) memiliki skor AI < 0.70 (Perlu Perhatian).',
        '1 setoran (SET-2026-016) terdeteksi indikasi duplikat pHash (FR-35).',
        'Pengajuan koreksi KOR-2026-002 telah disetujui oleh Superadmin.',
        'Layanan worker klasifikasi AI beroperasi normal.',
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
        <StaffOverviewPage
          queue={queue}
          historyList={historyList}
          corrections={corrections}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'queue' && (
        <StaffVerificationQueuePage
          queue={queue}
          filteredQueue={filteredQueue}
          queueFilter={queueFilter}
          setQueueFilter={setQueueFilter}
          setSelectedQueueId={setSelectedQueueId}
          activeItem={activeItem}
          physicalWeight={physicalWeight}
          setPhysicalWeight={setPhysicalWeight}
          physicalCategory={physicalCategory}
          setPhysicalCategory={setPhysicalCategory}
          splitMixedMaterial={splitMixedMaterial}
          setSplitMixedMaterial={setSplitMixedMaterial}
          secondaryCategory={secondaryCategory}
          setSecondaryCategory={setSecondaryCategory}
          secondaryWeight={secondaryWeight}
          setSecondaryWeight={setSecondaryWeight}
          reasonText={reasonText}
          setReasonText={setReasonText}
          errorMsg={errorMsg}
          setErrorMsg={setErrorMsg}
          handleDecision={handleDecision}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'manual' && (
        <StaffManualDepositPage
          manualMember={manualMember}
          setManualMember={setManualMember}
          manualCat={manualCat}
          setManualCat={setManualCat}
          manualKg={manualKg}
          setManualKg={setManualKg}
          manualNote={manualNote}
          setManualNote={setManualNote}
          membersList={membersList}
          materialCatalog={materialCatalog}
          handleManualSubmit={handleManualSubmit}
        />
      )}

      {activeTab === 'history' && (
        <StaffHistoryPage
          historyList={historyList}
          filteredHistory={filteredHistory}
          historyStatusFilter={historyStatusFilter}
          setHistoryStatusFilter={setHistoryStatusFilter}
          historyCategoryFilter={historyCategoryFilter}
          setHistoryCategoryFilter={setHistoryCategoryFilter}
          setSelectedHistoryId={setSelectedHistoryId}
          activeHistoryDetail={activeHistoryDetail}
          handleDownloadReport={handleDownloadReport}
        />
      )}

      {activeTab === 'correction' && (
        <StaffBalanceCorrectionPage
          corrMember={corrMember}
          setCorrMember={setCorrMember}
          corrRef={corrRef}
          setCorrRef={setCorrRef}
          corrSign={corrSign}
          setCorrSign={setCorrSign}
          corrVal={corrVal}
          setCorrVal={setCorrVal}
          corrReason={corrReason}
          setCorrReason={setCorrReason}
          correctionFilter={correctionFilter}
          setCorrectionFilter={setCorrectionFilter}
          filteredCorrections={filteredCorrections}
          membersList={membersList}
          historyList={historyList}
          errorMsg={errorMsg}
          handleCorrectionSubmit={handleCorrectionSubmit}
        />
      )}

      {activeTab === 'members' && (
        <StaffMembersPage
          membersList={membersList}
          filteredMembers={filteredMembers}
          memberRtFilter={memberRtFilter}
          setMemberRtFilter={setMemberRtFilter}
          setSelectedMemberCode={setSelectedMemberCode}
          activeMemberDetail={activeMemberDetail}
          setManualMember={setManualMember}
          setCorrMember={setCorrMember}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'report' && (
        <StaffReportsPage
          reportMonth={reportMonth}
          setReportMonth={setReportMonth}
          reportYear={reportYear}
          setReportYear={setReportYear}
          handleDownloadReport={handleDownloadReport}
        />
      )}
    </FloworaShell>
  );
};

export default StaffDashboard;

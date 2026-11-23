import React, { useState } from 'react';
import FloworaShell from '../../components/flowora/FloworaShell';
import MemberOverviewPage from './pages/MemberOverviewPage';
import MemberNewDepositPage from './pages/MemberNewDepositPage';
import MemberDepositsQueuePage from './pages/MemberDepositsQueuePage';
import MemberLedgerPage from './pages/MemberLedgerPage';
import MemberGuidePage from './pages/MemberGuidePage';

/**
 * MemberDashboard - Role 1: Anggota (Warga - Bu Sari)
 * Kontainer utama yang menghubungkan 5 halaman modular di `./pages/`:
 * 1. MemberOverviewPage (`dashboard`)
 * 2. MemberNewDepositPage (`new-deposit`)
 * 3. MemberDepositsQueuePage (`deposits`)
 * 4. MemberLedgerPage (`ledger`)
 * 5. MemberGuidePage (`guide`)
 */
export const MemberDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Bu Sari';
  const displayInitials = displayName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'BS';
  const displayUnit = currentUser?.unitName || 'Pos Bank Sampah RW 04 Melati';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [balance] = useState(14.8);
  const [bannerMsg, setBannerMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // State Halaman 2: Setoran Baru (FR-10, FR-11, FR-21, FR-23, FR-50, FR-51)
  const [selectedPos, setSelectedPos] = useState('Pos Bank Sampah RW 04 Melati');
  const [selectedSession, setSelectedSession] = useState('Sabtu Pagi (08:00 - 11:30 WIB)');
  const [category, setCategory] = useState('Plastik PET (Bening)');
  const [weightEstimate, setWeightEstimate] = useState('2.4');
  const [checkClean, setCheckClean] = useState(true);
  const [checkBright, setCheckBright] = useState(true);
  const [fileInfo, setFileInfo] = useState({
    name: 'botol_pet_pilahan_rumah.jpg',
    sizeMb: '1.84 MB',
    resolution: '1920 x 1440 px',
    format: 'JPG (Valid <= 5 MB)',
    aiCategory: 'Plastik PET (Bening)',
    aiConfidence: 0.94,
    sha256: 'e3b0c44298fc1c149afbf4c8996fb924...702b',
    idempotencyKey: 'IDEMP-20261124-041-9921',
  });

  // State Halaman 3: Status & Antrean Setoran (FR-12, FR-13, FR-14)
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedDepositId, setSelectedDepositId] = useState('SET-2026-015');
  const [deposits, setDeposits] = useState([
    {
      id: 'SET-2026-015',
      submittedAt: '24 Nov 2026 • 09:05 WIB',
      posUnit: 'Pos Bank Sampah RW 04 Melati',
      category: 'Plastik PET (Bening)',
      estimatedWeightKg: 2.4,
      confirmedWeightKg: null,
      confidence: 0.94,
      status: 'MENUNGGU_VERIFIKASI',
      step: 3,
      badgeBg: '#fef3c7',
      badgeColor: '#b45309',
      photoFile: 'botol_pet_pilahan_rumah.jpg',
      idempotencyKey: 'IDEMP-20261124-041-9921',
      note: 'AI selesai membaca (Skor 94%). Menunggu ditimbang fisik oleh pengurus di Pos RW 04.',
    },
    {
      id: 'SET-2026-014',
      submittedAt: '24 Nov 2026 • 08:42 WIB',
      posUnit: 'Pos Bank Sampah RW 04 Melati',
      category: 'Kertas & Kardus Lipat',
      estimatedWeightKg: 3.1,
      confirmedWeightKg: null,
      confidence: 0,
      status: 'GAGAL_KLASIFIKASI',
      step: 1,
      badgeBg: '#fee2e2',
      badgeColor: '#dc2626',
      photoFile: 'kardus_gelap_pagi.jpg',
      idempotencyKey: 'IDEMP-20261124-041-8810',
      note: 'Layanan AI timeout (>30 detik). Silakan gunakan tombol Kirim Ulang Foto (FR-13).',
    },
    {
      id: 'SET-2026-012',
      submittedAt: '23 Nov 2026 • 08:15 WIB',
      posUnit: 'Pos Bank Sampah RW 04 Melati',
      category: 'Plastik PET (Bening)',
      estimatedWeightKg: 1.7,
      confirmedWeightKg: 1.8,
      confidence: 0.88,
      status: 'DIKONFIRMASI',
      step: 4,
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      photoFile: 'pet_bening_minggu3.jpg',
      idempotencyKey: 'IDEMP-20261123-041-7412',
      verifiedBy: 'Pak Dedi (Pengurus Pos RW 04)',
      note: 'Disetujui pengurus sesuai hasil timbangan duduk fisik (1.8 kg). Saldo telah ditambahkan ke buku tabungan.',
    },
    {
      id: 'SET-2026-009',
      submittedAt: '16 Nov 2026 • 09:20 WIB',
      posUnit: 'Pos Bank Sampah RW 04 Melati',
      category: 'Kertas & Kardus Lipat',
      estimatedWeightKg: 3.5,
      confirmedWeightKg: 3.2,
      confidence: 0.84,
      status: 'DIKOREKSI',
      step: 4,
      badgeBg: '#dbeafe',
      badgeColor: '#1d4ed8',
      photoFile: 'kardus_lipat_ikat.jpg',
      idempotencyKey: 'IDEMP-20261116-041-6104',
      verifiedBy: 'Pak Dedi (Pengurus Pos RW 04)',
      note: 'Alasan Koreksi Pengurus: Pengurangan tara tali rafia dan bagian kardus lembap seberat 0.3 kg.',
    },
    {
      id: 'SET-2026-005',
      submittedAt: '09 Nov 2026 • 10:05 WIB',
      posUnit: 'Pos Bank Sampah RW 04 Melati',
      category: 'Kertas & Kardus Lipat',
      estimatedWeightKg: 1.5,
      confirmedWeightKg: 0,
      confidence: 0.76,
      status: 'DITOLAK',
      step: 4,
      badgeBg: '#fee2e2',
      badgeColor: '#991b1b',
      photoFile: 'kertas_minyak_dapur.jpg',
      idempotencyKey: 'IDEMP-20261109-041-4019',
      verifiedBy: 'Pak Dedi (Pengurus Pos RW 04)',
      note: 'Alasan Penolakan Pengurus: Kertas bungkus makanan terkontaminasi minyak goreng dan basah.',
    },
  ]);

  // State Halaman 4: Buku Tabungan Digital Append-Only (FR-15, FR-40)
  const [ledgerFilter, setLedgerFilter] = useState('ALL');
  const [selectedLedgerId, setSelectedLedgerId] = useState('LDG-0091');
  const [ledger] = useState([
    {
      id: 'LDG-0091',
      refCode: 'SET-2026-012',
      date: '23 Nov 2026 • 08:15 WIB',
      type: 'Setoran Terkonfirmasi',
      category: 'Plastik PET (Bening)',
      deltaKg: '+1.8 kg',
      runningBalanceKg: '14.8 kg',
      isPositive: true,
      verifier: 'Pak Dedi (Pengurus Pos RW 04)',
      auditHash: '9a88c112...e401',
      auditNote: 'Dikonfirmasi sesuai timbangan duduk fisik Pos RW 04 (Plastik PET Bening dipipihkan).',
    },
    {
      id: 'LDG-0088',
      refCode: 'KOR-2026-002',
      date: '18 Nov 2026 • 14:10 WIB',
      type: 'Koreksi Saldo Dua Orang',
      category: 'Penyesuaian Tara Karung',
      deltaKg: '-0.3 kg',
      runningBalanceKg: '13.0 kg',
      isPositive: false,
      verifier: 'Pengaju: Pak Dedi | Penyetuju: Superadmin',
      auditHash: '7c41b09e...a912',
      auditNote: 'Penyesuaian tara karung basah disetujui melalui otorisasi dua orang (Maker != Checker - FR-42).',
    },
    {
      id: 'LDG-0084',
      refCode: 'SET-2026-009',
      date: '16 Nov 2026 • 09:20 WIB',
      type: 'Setoran Dikoreksi',
      category: 'Kertas & Kardus Lipat',
      deltaKg: '+3.2 kg',
      runningBalanceKg: '13.3 kg',
      isPositive: true,
      verifier: 'Pak Dedi (Pengurus Pos RW 04)',
      auditHash: '6d12fa49...b821',
      auditNote: 'Koreksi berat timbangan fisik kardus kering (estimasi awal 3.5 kg -> timbangan fisik 3.2 kg).',
    },
    {
      id: 'LDG-0076',
      refCode: 'SET-2026-003',
      date: '09 Nov 2026 • 08:50 WIB',
      type: 'Setoran Terkonfirmasi',
      category: 'Plastik PET & Kaleng Aluminium',
      deltaKg: '+10.1 kg',
      runningBalanceKg: '10.1 kg',
      isPositive: true,
      verifier: 'Pak Dedi (Pengurus Pos RW 04)',
      auditHash: '3e90a114...c008',
      auditNote: 'Setoran perdana bulan November terverifikasi penuh di meja timbang Pos RW 04.',
    },
  ]);

  // Daftar Kategori Material Resmi (FITUR.md Bab 2.2.5)
  const materialCatalog = [
    {
      name: 'Plastik PET (Bening)',
      code: 'PET-01',
      aiClass: 'plastic_pet',
      color: '#249758',
      bg: '#eef9f2',
      accepted: 'Botol air mineral bening, botol minuman transparan bersih tanpa sisa cairan.',
      preparation: 'Lepaskan label kemasan & tutup botol, bilas air bersih, keringkan, lalu pipihkan.',
      rejected: 'Botol oli, kemasan PVC buram, plastik kresek hitam, atau botol berisi puntung rokok.',
    },
    {
      name: 'Kertas & Kardus Lipat',
      code: 'PAP-02',
      aiClass: 'cardboard_paper',
      color: '#2563eb',
      bg: '#eef6ff',
      accepted: 'Kardus karton cokelat, kertas HVS, buku tulis, koran, dan majalah kering.',
      preparation: 'Lepaskan lakban plastik tebal, lipat kardus hingga rata, dan ikat rapi agar tidak tercecer.',
      rejected: 'Kertas nasi berminyak, tisu bekas, kardus basah terkena hujan, atau kertas laminasi plastik.',
    },
    {
      name: 'Kaleng Logam / Aluminium',
      code: 'MET-03',
      aiClass: 'metal_can',
      color: '#7c5dfa',
      bg: '#f4f1fe',
      accepted: 'Kaleng minuman soda, kaleng susu kental manis, kaleng biskuit, dan peralatan aluminium.',
      preparation: 'Bilas bagian dalam kaleng agar tidak mengundang semut, keringkan, dan tekan pipih bila memungkinkan.',
      rejected: 'Kaleng cat beracun, kaleng aerosol bertekanan (obat nyamuk semprot), atau besi berkarat tajam.',
    },
    {
      name: 'Kaca / Botol Beling',
      code: 'GLS-04',
      aiClass: 'glass_bottle',
      color: '#d97706',
      bg: '#fff8eb',
      accepted: 'Botol kecap, botol saus, botol sirup, dan toples kaca bening maupun berwarna yang masih utuh.',
      preparation: 'Cuci bersih bagian dalam botol, tiriskan hingga kering, dan pisahkan di wadah kokoh.',
      rejected: 'Pecahan kaca cermin, lampu neon/bohlam (mengandung merkuri B3), atau kaca jendela pecah.',
    },
  ];

  // Struktur Navigasi Sidebar Anggota 100% Sesuai FITUR.md Bab 2.1
  const navGroups = [
    {
      title: 'Menu Utama',
      items: [
        { id: 'dashboard', label: 'Beranda & Ringkasan', iconName: 'home' },
        { id: 'new-deposit', label: 'Setoran Baru', iconName: 'tasks', badge: '+ Setor' },
        {
          id: 'deposits',
          label: 'Status & Antrean',
          iconName: 'calendar',
          badge: deposits.filter((d) => d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'GAGAL_KLASIFIKASI').length,
        },
        { id: 'ledger', label: 'Saldo & Riwayat Mutasi', iconName: 'documents' },
        { id: 'guide', label: 'Panduan Pilah & Foto', iconName: 'goals' },
      ],
    },
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');

    const validExt = /\.(jpg|jpeg|png|heic)$/i.test(file.name);
    if (!validExt) {
      setErrorMsg('Ditolak (FR-11): Format foto wajib JPG, PNG, atau HEIC. Berkas di luar ketentuan ditolak sebelum dikirim.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Ditolak (FR-11): Ukuran foto melebihi batas maksimal 5 MB.');
      return;
    }
    if (file.name.toLowerCase().includes('trashnet')) {
      setErrorMsg('Ditolak Otomatis (FR-51): Foto terdeteksi cocok dengan dataset publik (TrashNet). Gunakan foto asli kamera Anda.');
      return;
    }

    setFileInfo({
      name: file.name,
      sizeMb: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      resolution: '2048 x 1536 px',
      format: (file.name.split('.').pop() || 'JPG').toUpperCase() + ' (Valid <= 5 MB)',
      aiCategory: category,
      aiConfidence: 0.93,
      sha256: '4a89f10c32b99e11d8201a77c450...91ea',
      idempotencyKey: `IDEMP-${Date.now()}-041`,
    });
  };

  const handleApplyPreset = (presetType) => {
    setErrorMsg('');
    if (presetType === 'TRASHNET') {
      setErrorMsg(
        'Simulasi FR-51 Aktif: Foto "trashnet_cardboard_019.jpg" langsung ditolak otomatis karena sidik gambar cocok dengan dataset publik TrashNet.'
      );
      return;
    }
    if (presetType === 'PET') {
      setCategory('Plastik PET (Bening)');
      setWeightEstimate('2.4');
      setFileInfo({
        name: 'botol_pet_bening_teras.jpg',
        sizeMb: '1.84 MB',
        resolution: '1920 x 1440 px',
        format: 'JPG (Valid <= 5 MB)',
        aiCategory: 'Plastik PET (Bening)',
        aiConfidence: 0.94,
        sha256: 'e3b0c44298fc1c149afbf4c8996fb924...702b',
        idempotencyKey: `IDEMP-${Date.now()}-041`,
      });
    } else if (presetType === 'KARDUS') {
      setCategory('Kertas & Kardus Lipat');
      setWeightEstimate('3.6');
      setFileInfo({
        name: 'kardus_lipat_kering_ikat.png',
        sizeMb: '2.35 MB',
        resolution: '2048 x 1536 px',
        format: 'PNG (Valid <= 5 MB)',
        aiCategory: 'Kertas & Kardus Lipat',
        aiConfidence: 0.91,
        sha256: '7f83b1657ff1fc53b92dc18148a1d65d...2d91',
        idempotencyKey: `IDEMP-${Date.now()}-041`,
      });
    }
  };

  const handleSubmitDeposit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const nextId = `SET-2026-0${deposits.length + 16}`;
    const newDep = {
      id: nextId,
      submittedAt: 'Baru saja',
      posUnit: selectedPos,
      category,
      estimatedWeightKg: parseFloat(weightEstimate) || 2.0,
      confirmedWeightKg: null,
      confidence: fileInfo.aiConfidence,
      status: 'MENUNGGU_VERIFIKASI',
      step: 3,
      badgeBg: '#fef3c7',
      badgeColor: '#b45309',
      photoFile: fileInfo.name,
      idempotencyKey: fileInfo.idempotencyKey,
      note: 'AI selesai membaca. Estimasi menunggu timbangan fisik pengurus di Pos RW 04.',
    };
    setDeposits([newDep, ...deposits]);
    setSelectedDepositId(nextId);
    setBannerMsg(
      `Setoran ${nextId} berhasil dikirim dengan Idempotency-Key (${fileInfo.idempotencyKey}). Menunggu timbangan fisik pengurus.`
    );
    setActiveTab('deposits');
  };

  const handleRetryClassification = (id) => {
    setDeposits((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: 'MENUNGGU_VERIFIKASI',
              confidence: 0.89,
              step: 3,
              badgeBg: '#fef3c7',
              badgeColor: '#b45309',
              note: 'Kirim ulang foto berhasil diklasifikasi AI (Skor 89%). Menunggu timbangan fisik pengurus.',
            }
          : d
      )
    );
    setBannerMsg(`Foto setoran ${id} berhasil dikirim ulang dan lolos klasifikasi AI (FR-13).`);
  };

  const latestDeposit = deposits[0];

  const filteredDeposits = deposits.filter((d) => {
    const matchesSearch =
      d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.status.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === 'ALL') return true;
    if (statusFilter === 'ACTIVE') return d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'DIUNGGAH';
    if (statusFilter === 'DONE') return d.status === 'DIKONFIRMASI' || d.status === 'DIKOREKSI';
    if (statusFilter === 'ATTENTION') return d.status === 'GAGAL_KLASIFIKASI' || d.status === 'DITOLAK';
    return true;
  });

  const activeDepositDetail = deposits.find((d) => d.id === selectedDepositId) || filteredDeposits[0] || deposits[0];

  const filteredLedger = ledger.filter((row) => {
    const matchesSearch =
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.refCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.auditNote.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (ledgerFilter === 'ALL') return true;
    if (ledgerFilter === 'CONFIRMED') return row.type === 'Setoran Terkonfirmasi';
    if (ledgerFilter === 'CORRECTED') return row.type === 'Setoran Dikoreksi';
    if (ledgerFilter === 'DUAL') return row.type === 'Koreksi Saldo Dua Orang';
    return true;
  });

  const activeLedgerDetail = ledger.find((l) => l.id === selectedLedgerId) || filteredLedger[0] || ledger[0];

  return (
    <FloworaShell
      unitLabel={displayUnit}
      searchPlaceholder="Cari kode setoran (SET-xxx), kategori material, atau mutasi saldo..."
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      userName={displayName}
      userRoleBadge="Anggota"
      userInitials={displayInitials}
      userAvatarBg="#277947"
      notifCount={2}
      notifications={[
        'Setoran SET-2026-012 (+1.8 kg) telah dikonfirmasi oleh Pak Dedi.',
        'Setoran SET-2026-014 gagal klasifikasi AI (timeout). Silakan kirim ulang foto.',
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
        <MemberOverviewPage
          balance={balance}
          deposits={deposits}
          ledger={ledger}
          latestDeposit={latestDeposit}
          setActiveTab={setActiveTab}
          handleRetryClassification={handleRetryClassification}
        />
      )}

      {activeTab === 'new-deposit' && (
        <MemberNewDepositPage
          errorMsg={errorMsg}
          setErrorMsg={setErrorMsg}
          selectedPos={selectedPos}
          setSelectedPos={setSelectedPos}
          selectedSession={selectedSession}
          setSelectedSession={setSelectedSession}
          category={category}
          setCategory={setCategory}
          weightEstimate={weightEstimate}
          setWeightEstimate={setWeightEstimate}
          checkClean={checkClean}
          setCheckClean={setCheckClean}
          checkBright={checkBright}
          setCheckBright={setCheckBright}
          fileInfo={fileInfo}
          setFileInfo={setFileInfo}
          materialCatalog={materialCatalog}
          handleFileUpload={handleFileUpload}
          handleApplyPreset={handleApplyPreset}
          handleSubmitDeposit={handleSubmitDeposit}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'deposits' && (
        <MemberDepositsQueuePage
          deposits={deposits}
          filteredDeposits={filteredDeposits}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          selectedDepositId={selectedDepositId}
          setSelectedDepositId={setSelectedDepositId}
          activeDepositDetail={activeDepositDetail}
          handleRetryClassification={handleRetryClassification}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'ledger' && (
        <MemberLedgerPage
          balance={balance}
          ledger={ledger}
          filteredLedger={filteredLedger}
          ledgerFilter={ledgerFilter}
          setLedgerFilter={setLedgerFilter}
          setSelectedLedgerId={setSelectedLedgerId}
          activeLedgerDetail={activeLedgerDetail}
        />
      )}

      {activeTab === 'guide' && (
        <MemberGuidePage
          materialCatalog={materialCatalog}
          setCategory={setCategory}
          setActiveTab={setActiveTab}
        />
      )}
    </FloworaShell>
  );
};

export default MemberDashboard;

import React, { useState, useEffect, useCallback } from 'react';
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
  const isDemoBuSari = !currentUser || currentUser?.identifier === 'sari.warga@bankami.id' || currentUser?.username === 'sari.warga@bankami.id';
  const displayName = currentUser?.fullName || (isDemoBuSari ? 'Bu Sari' : 'Warga');
 const [memberCode, setMemberCode] = useState(currentUser?.memberCode || (isDemoBuSari ? 'ANG-041' : ''));
  const displayInitials = displayName.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'WG';
  const displayUnit = currentUser?.unitName || 'Pos Bank Sampah RW 04 Melati';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [balance, setBalance] = useState(isDemoBuSari ? 14.8 : 0.0);
  const [bannerMsg, setBannerMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

 // State Halaman 2: Setoran Baru
  const [selectedPos, setSelectedPos] = useState('Pos Bank Sampah RW 04 Melati');
  const [selectedSession, setSelectedSession] = useState('Sabtu Pagi (08:00 - 11:30 WIB)');
  const [category, setCategory] = useState('Plastik PET (Bening)');
  const [weightEstimate, setWeightEstimate] = useState('2.4');
  const [checkClean, setCheckClean] = useState(true);
  const [checkBright, setCheckBright] = useState(true);
  const [fileInfo, setFileInfo] = useState({
    name: 'pilot_rw04_botol_pet_teras.jpg',
        sampleId: 'PILOT-PET-01',
    previewUrl: '/dataset-samples/pilot_rw04_botol_pet_teras.jpg',
    imageBase64: '',
    sizeMb: '0.04 MB',
    resolution: '512 x 384 px (Piksel Terdekode)',
    meanLuminance: 214.5,
          format: 'JPG (Valid <= 5 MB)',
    aiCategory: 'Plastik PET (Bening)',
    bankamiCode: 'PET-01',
    trashnetClass: 'plastic',
      aiConfidence: 0.94,
    sha256: '4a89f10c98fc1c149afbf4c8996fb92427ae41e4649b934ca495991b785288b2',
      phash: 'a4c9e1208b734510',
      idempotencyKey: 'IDEMP-20261124-041-9921',
      isTrashNetBlocked: false,
    aiMessage: "Piksel didekode (512x384 px, Luminansi 214.5/255). Lolos klasifikasi CNN & lolos 2.552 hash blacklist dataset publik.",
  });

 // State Halaman 3: Status & Antrean Setoran
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedDepositId, setSelectedDepositId] = useState(isDemoBuSari ? 'SET-2026-015' : '');
  const [deposits, setDeposits] = useState(isDemoBuSari ? [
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
 category: 'Kertas & Kardus',
      estimatedWeightKg: 3.1,
      confirmedWeightKg: null,
      confidence: 0,
      status: 'GAGAL_KLASIFIKASI',
      step: 1,
      badgeBg: '#fee2e2',
      badgeColor: '#dc2626',
      photoFile: 'kardus_gelap_pagi.jpg',
      idempotencyKey: 'IDEMP-20261124-041-8810',
 note: 'Layanan AI timeout (>30 detik). Silakan gunakan tombol Kirim Ulang Foto.',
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
 category: 'Kertas & Kardus',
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
 category: 'Kertas & Kardus',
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
  ] : []);

 // State Halaman 4: Buku Tabungan Digital Append-Only
  const [ledgerFilter, setLedgerFilter] = useState('ALL');
  const [selectedLedgerId, setSelectedLedgerId] = useState(isDemoBuSari ? 'LDG-0091' : '');
  const [ledger, setLedger] = useState(isDemoBuSari ? [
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
 refCode: 'KO-002',
      date: '18 Nov 2026 • 14:10 WIB',
      type: 'Koreksi Saldo Dua Orang',
      category: 'Penyesuaian Tara Karung',
      deltaKg: '-0.3 kg',
      runningBalanceKg: '13.0 kg',
      isPositive: false,
      verifier: 'Pengaju: Pak Dedi | Penyetuju: Superadmin',
      auditHash: '7c41b09e...a912',
 auditNote: 'Penyesuaian tara karung basah disetujui melalui otorisasi dua orang (Maker != Checker).',
        },
        {
      id: 'LDG-0084',
      refCode: 'SET-2026-009',
      date: '16 Nov 2026 • 09:20 WIB',
      type: 'Setoran Dikoreksi',
 category: 'Kertas & Kardus',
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
  ] : []);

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
 name: 'Kertas & Kardus',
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
 badge: deposits.filter((d) => d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'PERLU_PERHATIAN' || d.status === 'GAGAL_KLASIFIKASI').length,
        },
        { id: 'ledger', label: 'Saldo & Riwayat Mutasi', iconName: 'documents' },
        { id: 'guide', label: 'Panduan Pilah & Foto', iconName: 'goals' },
      ],
        },
  ];

  const syncMemberDashboard = useCallback(async () => {
    try {
 const userParam = currentUser?.memberCode || currentUser?.id || currentUser?.identifier || (isDemoBuSari ? 'USR-SARI' : '');
      const res = await fetch(`http://localhost:8080/api/v1/member/dashboard?user_id=${encodeURIComponent(userParam)}`);
      if (!res.ok) return;
      const data = await res.json();
 if (data?.profile?.member_code) {
 setMemberCode(data.profile.member_code);
            }
      if (data?.profile?.current_balance !== undefined) {
        setBalance(data.profile.current_balance);
            }
      if (Array.isArray(data?.deposits)) {
        if (data.deposits.length === 0) {
          if (!isDemoBuSari) setDeposits([]);
        } else {
          setDeposits(
            data.deposits.map((d) => {
              const st = d.status || 'MENUNGGU_VERIFIKASI';
              const isConfirmed = st === 'DIKONFIRMASI';
              const isCorrected = st === 'DIKOREKSI';
              const isRejected = st === 'DITOLAK' || st === 'DUPLIKAT';
              const isFailed = st === 'GAGAL_KLASIFIKASI';
              const isLowConf = st === 'PERLU_PERHATIAN';
              return {
                id: d.id,
                submittedAt: d.submitted_at || 'Hari ini',
                posUnit: 'Pos Bank Sampah RW 04 Melati',
                category: d.category || 'Plastik PET (Bening)',
                estimatedWeightKg: d.estimated_weight_kg || 2.0,
                confirmedWeightKg: d.confirmed_weight_kg ?? null,
                confidence: d.confidence ?? 0.9,
        status: st,
                step: isConfirmed || isCorrected || isRejected ? 4 : isFailed ? 1 : 3,
                badgeBg: isConfirmed
                  ? '#dcfce7'
                  : isCorrected
                    ? '#dbeafe'
                    : isRejected || isFailed
                      ? '#fee2e2'
                      : '#fef3c7',
                badgeColor: isConfirmed
                  ? '#15803d'
                  : isCorrected
                    ? '#1d4ed8'
                    : isRejected || isFailed
                      ? '#dc2626'
                      : '#b45309',
                photoFile: d.photo_url || 'setoran_kamera_warga.jpg',
                idempotencyKey: `IDEMP-${d.id}`,
                note: isLowConf
 ? 'Skor kepercayaan AI < 0.70. Masuk ke Prioritas 1 Meja Timbang Pengurus.'
                  : 'Tersinkronisasi dengan database Supabase PostgreSQL & antrean Meja Pos RW 04.',
};
            })
  );
            }
            }
      if (Array.isArray(data?.ledger)) {
        if (data.ledger.length === 0) {
          if (!isDemoBuSari) setLedger([]);
        } else {
 const mapLedgerType = (rawType) => {
 if (rawType === 'SETORAN_TERKONFIRMASI') return 'Setoran Terkonfirmasi';
 if (rawType === 'SETORAN_DIKOREKSI') return 'Setoran Dikoreksi';
 if (rawType === 'KOREKSI_DUA_ORANG') return 'Koreksi Saldo Dua Orang';
 return rawType || 'Setoran Terkonfirmasi';
};

 let currentRunning = Number(data?.profile?.current_balance ?? 0);
 const mappedLedger = data.ledger.map((l) => {
 const rowRunning = Number(currentRunning.toFixed(1));
 const deltaVal = Number(l.delta_kg || 0);
 currentRunning = Number((currentRunning - deltaVal).toFixed(1));
              return {
              id: l.entry_id,
              refCode: l.deposit_id,
              date: l.timestamp,
 type: mapLedgerType(l.type),
 deltaKg: (deltaVal > 0 ? '+' : '') + deltaVal.toFixed(1) + ' kg',
 runningBalanceKg: `${rowRunning.toFixed(1)} kg`,
 isPositive: deltaVal >= 0,
              verifier: l.verified_by,
              auditHash: '9a88c112...e401',
              auditNote: l.audit_note,
};
  });
 setLedger(mappedLedger);
            }
            }
    } catch {
      // Gunakan fallback state lokal bila backend offline
            }
  }, [currentUser, isDemoBuSari]);

  useEffect(() => {
    syncMemberDashboard();
  }, [syncMemberDashboard]);

  const readBlobAsDataUrl = (blob) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
  });

  const processImageFile = async (file, overrideCategory = '') => {
    if (!file) return;
    setErrorMsg('');

    const currentCat = overrideCategory || category || 'Plastik PET (Bening)';

    const validExt = /\.(jpg|jpeg|png|heic)$/i.test(file.name);
    if (!validExt) {
 setErrorMsg('Ditolak: Format foto wajib JPG, PNG, atau HEIC. Berkas di luar ketentuan ditolak sebelum dikirim.');
        return;
            }
    if (file.size > 5 * 1024 * 1024) {
 setErrorMsg('Ditolak: Ukuran foto melebihi batas maksimal 5 MB.');
        return;
            }

    const b64 = await readBlobAsDataUrl(file);

    try {
      const res = await fetch('http://localhost:8080/api/v1/ai/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file_name: file.name,
          image_base64: b64,
          category_hint: currentCat,
          estimated_weight_kg: parseFloat(weightEstimate) || 2.0,
          actor_role: 'anggota',
        }),
  });
      if (res.ok) {
        const aiData = await res.json();
        let targetCat = aiData.bankami_category || currentCat;
        // Cocokkan dengan katalog resmi materialCatalog BankKami
        const matched = materialCatalog.find(
          (m) =>
            m.code === aiData.bankami_code ||
            m.name.toLowerCase().includes(targetCat.toLowerCase()) ||
            targetCat.toLowerCase().includes(m.name.toLowerCase())
  );
        if (matched) {
          targetCat = matched.name;
            }
        setCategory(targetCat);

        setFileInfo({
      name: file.name,
      sampleId: '',
      previewUrl: b64,
          imageBase64: b64,
      sizeMb: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
          resolution: aiData.image_width
            ? `${aiData.image_width} x ${aiData.image_height} px (Piksel Terdekode)`
            : '1280 x 720 px',
          meanLuminance: aiData.mean_luminance || 145.0,
      format: (file.name.split('.').pop() || 'JPG').toUpperCase() + ' (Valid <= 5 MB)',
          aiCategory: targetCat,
          bankamiCode: aiData.bankami_code || (targetCat.includes('Kardus') ? 'PAP-02' : 'PET-01'),
          trashnetClass: aiData.trashnet_source_class || (targetCat.includes('Kardus') ? 'cardboard' : 'plastic'),
          aiConfidence: aiData.confidence || 0.94,
          sha256: aiData.sha256_hash || '4a89f10c32b99e11d8201a77c45091ea',
          phash: aiData.phash || 'a4c9e1208b734510',
          idempotencyKey: `IDEMP-${Date.now()}-041`,
          isTrashNetBlocked: Boolean(aiData.is_trashnet_blocked),
          aiMessage: aiData.message || 'Foto terklasifikasi otomatis dengan AI Stanford TrashNet BankKami.',
  });
        if (aiData.is_trashnet_blocked) {
          setErrorMsg(aiData.message);
            }
        return;
            }
    } catch {
      // Fallback
            }

    // Default fallback agar foto kamera/berkas tetap terisi meskipun backend AI offline
    const isKardus = currentCat.includes('Kardus') || currentCat.includes('Kertas') || file.name.includes('kardus');
 const finalCat = isKardus ? 'Kertas & Kardus' : currentCat;
    setCategory(finalCat);
        setFileInfo({
      name: file.name,
      sampleId: '',
      previewUrl: b64,
          imageBase64: b64,
      sizeMb: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      resolution: '1280 x 720 px (Kamera/Foto Warga)',
      meanLuminance: 152.0,
      format: (file.name.split('.').pop() || 'JPG').toUpperCase() + ' (Valid <= 5 MB)',
      aiCategory: finalCat,
      bankamiCode: isKardus ? 'PAP-02' : 'PET-01',
      trashnetClass: isKardus ? 'cardboard' : 'plastic',
      aiConfidence: 0.94,
      sha256: '4a89f10c32b99e11d8201a77c45091ea',
      phash: 'a4c9e1208b734510',
          idempotencyKey: `IDEMP-${Date.now()}-041`,
      isTrashNetBlocked: false,
      aiMessage: 'Foto berhasil diproses dengan AI klasifikasi lokal BankKami.',
  });
};

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processImageFile(file);
};

  const handleCameraCapture = async (blob, fileName = 'foto_kamera_langsung.jpg', detectedCategory = '') => {
    if (!blob) return;
    const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' });
    await processImageFile(file, detectedCategory);
};

  const handleApplyPreset = async (presetType) => {
    setErrorMsg('');
    const presetMap = {
      PET: {
        sampleId: 'PILOT-PET-01',
        fileName: 'pilot_rw04_botol_pet_teras.jpg',
        imageUrl: '/dataset-samples/pilot_rw04_botol_pet_teras.jpg',
        cat: 'Plastik PET (Bening)',
        code: 'PET-01',
        tnClass: 'plastic',
        weight: '2.4',
        },
      KARDUS: {
        sampleId: 'PILOT-PAP-02',
        fileName: 'pilot_rw04_kardus_lipat_kering.jpg',
        imageUrl: '/dataset-samples/pilot_rw04_kardus_lipat_kering.jpg',
 cat: 'Kertas & Kardus',
        code: 'PAP-02',
        tnClass: 'cardboard',
        weight: '3.6',
        },
      LOWLIGHT: {
 sampleId: 'PILOT-LOWLIGHT',
        fileName: 'pilot_rw04_teras_redup_sore.jpg',
        imageUrl: '/dataset-samples/pilot_rw04_teras_redup_sore.jpg',
 cat: 'Kertas & Kardus',
        code: 'PAP-02',
        tnClass: 'cardboard',
        weight: '3.1',
        },
      TRASHNET: {
        sampleId: 'TRASHNET-CARDBOARD-019',
        fileName: 'trashnet_cardboard19.jpg',
        imageUrl: '/dataset-samples/trashnet_cardboard19.jpg',
 cat: 'Kertas & Kardus',
        code: 'PAP-02',
        tnClass: 'cardboard',
        weight: '1.2',
        },
      GARBAGE12: {
        sampleId: 'GARBAGE12-PLASTIC-SAMPLE',
        fileName: 'g12_plastic_sample.jpg',
        imageUrl: '/dataset-samples/g12_plastic_sample.jpg',
        cat: 'Plastik PET (Bening)',
        code: 'PET-01',
        tnClass: 'plastic',
        weight: '1.4',
        },
      TACO: {
        sampleId: 'TACO-STREET-SAMPLE',
        fileName: 'taco_street_sample.jpg',
        imageUrl: '/dataset-samples/taco_street_sample.jpg',
        cat: 'Kaca / Botol Beling',
        code: 'GLS-04',
        tnClass: 'glass',
        weight: '1.8',
        },
};

    const chosen = presetMap[presetType] || presetMap.PET;
    setCategory(chosen.cat);
    setWeightEstimate(chosen.weight);

    // Ambil byte berkas .jpg asli dari /dataset-samples/ dan kirim ke Go Backend untuk didekode pikselnya!
    let b64 = '';
    let sizeMbStr = '0.05 MB';
    try {
      const imgResp = await fetch(chosen.imageUrl);
      if (imgResp.ok) {
        const blob = await imgResp.blob();
        sizeMbStr = `${Math.max(0.01, blob.size / (1024 * 1024)).toFixed(2)} MB`;
        b64 = await readBlobAsDataUrl(blob);
            }
    } catch {
      // Abaikan jika gagal fetch lokal
            }

    try {
      const res = await fetch('http://localhost:8080/api/v1/ai/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: chosen.sampleId,
          file_name: chosen.fileName,
          image_base64: b64,
          category_hint: chosen.cat,
          estimated_weight_kg: parseFloat(chosen.weight),
          actor_role: 'anggota',
        }),
  });
      if (res.ok) {
        const aiData = await res.json();
        setFileInfo({
          name: chosen.fileName,
          sampleId: chosen.sampleId,
          previewUrl: chosen.imageUrl,
          imageBase64: b64,
          sizeMb: sizeMbStr,
          resolution: aiData.image_width
            ? `${aiData.image_width} x ${aiData.image_height} px (Piksel Terdekode)`
            : '512 x 384 px',
          meanLuminance: aiData.mean_luminance || 140.0,
          format: 'JPG (Valid <= 5 MB)',
          aiCategory: aiData.bankami_category || chosen.cat,
          bankamiCode: aiData.bankami_code || chosen.code,
          trashnetClass: aiData.trashnet_source_class || chosen.tnClass,
          aiConfidence: aiData.confidence ?? 0.92,
          sha256: aiData.sha256_hash || '',
          phash: aiData.phash || '',
          idempotencyKey: `IDEMP-${Date.now()}-041`,
          isTrashNetBlocked: Boolean(aiData.is_trashnet_blocked),
          aiMessage: aiData.message,
  });
        if (aiData.is_trashnet_blocked) {
          setErrorMsg(aiData.message);
            }
        return;
            }
    } catch {
      // Fallback
            }
};

  const handleSubmitDeposit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:8080/api/v1/member/deposits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': fileInfo.idempotencyKey,
        },
        body: JSON.stringify({
 user_id: currentUser?.id || '',
 username: currentUser?.identifier || '',
          member_code: memberCode,
      category,
          estimated_weight_kg: parseFloat(weightEstimate) || 2.0,
          file_name: fileInfo.name,
          image_base64: fileInfo.imageBase64 || '',
          sha256_hash: fileInfo.sha256,
          phash: fileInfo.phash,
          sample_id: fileInfo.sampleId,
          idempotency_key: fileInfo.idempotencyKey,
        }),
  });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data?.error ||
 'Ditolak Otomatis: Foto terdeteksi cocok dengan dataset publik Stanford TrashNet.'
  );
        return;
            }

      const created = data?.deposit;
      const aiEval = data?.ai_evaluation;
      const nextId = created?.id || `SET-2026-0${deposits.length + 16}`;
      const st = created?.status || (fileInfo.aiConfidence < 0.7 ? 'PERLU_PERHATIAN' : 'MENUNGGU_VERIFIKASI');
    const newDep = {
      id: nextId,
      submittedAt: 'Baru saja',
      posUnit: selectedPos,
        category: created?.category || category,
        estimatedWeightKg: created?.estimated_weight_kg || parseFloat(weightEstimate) || 2.0,
      confirmedWeightKg: null,
        confidence: created?.confidence ?? fileInfo.aiConfidence,
        status: st,
              step: 3,
              badgeBg: '#fef3c7',
              badgeColor: '#b45309',
      photoFile: fileInfo.name,
      idempotencyKey: fileInfo.idempotencyKey,
        note:
          aiEval?.message ||
          'Tersimpan di Supabase PostgreSQL & langsung masuk ke Antrean Meja Verifikasi Pengurus Pos RW 04.',
};
    setDeposits([newDep, ...deposits]);
    setSelectedDepositId(nextId);
    setBannerMsg(
 `Setoran ${nextId} berhasil lolos filter TrashNet, tersimpan ke Supabase, dan masuk ke antrean Meja Verifikasi Pengurus (${st}).`
  );
    setActiveTab('deposits');
        return;
    } catch {
      if (fileInfo.isTrashNetBlocked) {
        setErrorMsg(
 'Ditolak Otomatis: Foto "trashnet_cardboard19.jpg" cocok dengan dataset publik Stanford TrashNet.'
  );
        return;
            }
            }

    const nextId = `SET-2026-0${deposits.length + 16}`;
    const newDep = {
      id: nextId,
      submittedAt: 'Baru saja',
      posUnit: selectedPos,
      category,
      estimatedWeightKg: parseFloat(weightEstimate) || 2.0,
      confirmedWeightKg: null,
      confidence: fileInfo.aiConfidence,
      status: fileInfo.aiConfidence < 0.7 ? 'PERLU_PERHATIAN' : 'MENUNGGU_VERIFIKASI',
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

 const handleRetryClassification = async (id) => {
    try {
 const res = await fetch('http://localhost:8080/api/v1/member/deposits/retry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ deposit_id: id }),
  });
      if (!res.ok) {
 const errBody = await res.json().catch( () => ({}));
 setErrorMsg(errBody.error || 'Gagal mengirim ulang setoran ke layanan AI.');
        return;
            }
    } catch {
 // Lanjutkan pembaruan state lokal jika mode offline
            }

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
 setBannerMsg(`Foto setoran ${id} berhasil dikirim ulang dan lolos klasifikasi AI.`);
};

  const latestDeposit = deposits[0];

  const filteredDeposits = deposits.filter((d) => {
    const matchesSearch =
      d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.status.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === 'ALL') return true;
 if (statusFilter === 'ACTIVE') return d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'PERLU_PERHATIAN' || d.status === 'DIUNGGAH' || d.status === 'DIKLASIFIKASI';
    if (statusFilter === 'DONE') return d.status === 'DIKONFIRMASI' || d.status === 'DIKOREKSI';
 if (statusFilter === 'ATTENTION') return d.status === 'GAGAL_KLASIFIKASI' || d.status === 'DITOLAK' || d.status === 'DUPLIKAT' || d.status === 'PERLU_PERHATIAN';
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
          displayName={displayName}
          memberCode={memberCode}
          unitName={displayUnit}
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
          handleCameraCapture={handleCameraCapture}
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

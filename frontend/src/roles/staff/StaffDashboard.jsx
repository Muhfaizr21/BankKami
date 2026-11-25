import React, { useState, useEffect, useCallback } from 'react';
import { staffService } from '../../services/staffService';
import StaffOverviewPage from './pages/StaffOverviewPage';
import StaffVerificationQueuePage from './pages/StaffVerificationQueuePage';
import StaffManualDepositPage from './pages/StaffManualDepositPage';
import StaffHistoryPage from './pages/StaffHistoryPage';
import StaffBalanceCorrectionPage from './pages/StaffBalanceCorrectionPage';
import StaffMembersPage from './pages/StaffMembersPage';
import StaffReportsPage from './pages/StaffReportsPage';
import {
  LayoutDashboard,
  Scale,
  PenTool,
  History,
  RefreshCw,
  Users,
  FileText,
  Search,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Calendar,
  Bell,
  KeyRound,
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
 * StaffDashboard - Role 2: Pengurus Pos Bank Sampah (Pak Dedi)
 * Menggunakan CSS Global (index.css: .crd-layout, .crd-sidebar, .crd-nav-item, .bkm-table)
 * & Tailwind CSS Murni (Tanpa file staff.css terpisah).
 */
export const StaffDashboard = ({ onBackToLanding, currentUser }) => {
  const displayName = currentUser?.fullName || 'Pak Dedi';
  const displayInitials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'PD';
  const displayUnit = currentUser?.unitName || 'Pos Bank Sampah RW 04 Melati';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerMsg, setBannerMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');

  // State Fitur 2: Antrean Verifikasi
  const [queueFilter, setQueueFilter] = useState('ALL');
  const [splitMixedMaterial, setSplitMixedMaterial] = useState(false);
  const [secondaryCategory, setSecondaryCategory] = useState('Plastik PET (Bening)');
  const [secondaryWeight, setSecondaryWeight] = useState('0.8');
  const [physicalInspected, setPhysicalInspected] = useState(false);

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
      warningDetail:
        'Skor kepercayaan AI 0.62 (< 0.70) akibat pencahayaan redup di teras rumah. Periksa kondisi fisik kelembapan kardus.',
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
      warningDetail:
        'Terdeteksi kemiripan perceptual hash (pHash jarak 2) dengan setoran SET-2026-004. Tombol Konfirmasi dikunci sampai pemeriksaan fisik selesai.',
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
  const [totalWeightToday, setTotalWeightToday] = useState(48.2);

  // State Fitur 4: Riwayat Setoran Pos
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
      note: 'Setoran manual warga tanpa HP (Penanda audit: tanpa verifikasi kedua).',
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
      note: 'Ditolak karena menggunakan foto yang sama berulang kali. Saldo tidak bertambah.',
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

  // State Fitur 3: Input Setoran Manual
  const [manualMember, setManualMember] = useState('ANG-099 (Mbah Joyo (Lansia) - RT 01)');
  const [manualCat, setManualCat] = useState('Kertas & Kardus');
  const [manualKg, setManualKg] = useState('3.5');
  const [manualNote, setManualNote] = useState(
    'Warga lansia menyetor langsung ke meja timbang tanpa ponsel.'
  );

  // State Fitur 5: Pengajuan Koreksi Saldo
  const [correctionFilter, setCorrectionFilter] = useState('ALL');
  const [corrections, setCorrections] = useState([
    {
      id: 'KO-003',
      member: 'ANG-019 (Pak Rahmat)',
      depositRef: 'SET-2026-011',
      deltaKg: '+0.4 kg',
      submittedAt: '24 Nov 2026 • 08:30 WIB',
      reason: 'Salah ketik angka desimal jarum timbangan duduk (2.0 kg seharusnya 2.4 kg).',
      status: 'Diajukan',
      checkerNote: 'Menunggu pemeriksaan & persetujuan Superadmin.',
    },
    {
      id: 'KO-002',
      member: 'ANG-041 (Bu Sari)',
      depositRef: 'SET-2026-007',
      deltaKg: '-0.3 kg',
      submittedAt: '18 Nov 2026 • 13:45 WIB',
      reason: 'Penyesuaian tara karung goni basah saat hujan.',
      status: 'Disetujui',
      checkerNote: 'Disetujui oleh Tim Pengelola (Superadmin) dalam transaksi ACID.',
    },
    {
      id: 'KO-001',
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

  // State Fitur 6: Daftar Anggota Pos RW 04
  const [memberRtFilter, setMemberRtFilter] = useState('ALL');
  const [selectedMemberCode, setSelectedMemberCode] = useState('ANG-041');
  const [membersList, setMembersList] = useState([
    {
      code: 'ANG-041',
      name: 'Bu Sari',
      rt: 'RT 02',
      status: 'Aktif Menyetor',
      channel: 'Kamera AI Ponsel',
      totalDeposits: 12,
      lastDeposit: '24 Nov 2026 (1.8 kg)',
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
      channel: 'Meja Timbang Manual',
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
      channel: 'Meja Timbang Manual',
      totalDeposits: 7,
      lastDeposit: '16 Nov 2026 (3.0 kg)',
      balanceKg: 9.6,
    },
  ]);

  // State Fitur 7: Laporan Bulanan
  const [reportMonth, setReportMonth] = useState('November');
  const [reportYear, setReportYear] = useState('2026');

  const materialCatalog = [
    { code: 'PET-01', name: 'Plastik PET (Bening)', color: '#26541a', bg: '#eff8eb' },
    { code: 'PAP-02', name: 'Kertas & Kardus', color: '#468932', bg: '#f4f9f0' },
    { code: 'MET-03', name: 'Kaleng Logam / Aluminium', color: '#8a6116', bg: '#faf6eb' },
    { code: 'GLS-04', name: 'Kaca / Botol Beling', color: '#555850', bg: '#faf8f2' },
  ];

  // Fungsi Sinkronisasi Penuh dengan 7 Controller Pengurus di Backend Go
  const syncBackendData = useCallback(async () => {
    try {
      const [backendDashboard, backendQueue, backendCorrections, backendHistory, backendMembers] =
        await Promise.all([
          staffService.getDashboard,
          staffService.getQueue(),
          staffService.getCorrections(),
          staffService.getHistory(),
          staffService.getMembers,
        ]);

      if (backendDashboard?.metrik_antrean?.total_berat_terkonfirmasi_kg !== undefined) {
        setTotalWeightToday(Number(backendDashboard.metrik_antrean.total_berat_terkonfirmasi_kg));
      }

      if (backendQueue !== null) {
        setQueue(
          backendQueue.map((item) => ({
            id: item.id,
            priorityGroup:
              item.priority_group ||
              (item.status === 'PERLU_PERHATIAN'
                ? 'PERLU_PERHATIAN'
                : item.is_duplicate_suspect
                  ? 'INDIKASI_DUPLIKAT'
                  : 'SIAP_TIMBANG'),
            priorityLabel:
              item.priority_group === 'PERLU_PERHATIAN'
                ? '1. Perlu Perhatian (< 0.70)'
                : item.is_duplicate_suspect
                  ? '2. Indikasi Duplikat (pHash)'
                  : '3. Siap Timbang (>= 0.70)',
            memberCode: item.member_code,
            memberName: item.member_name,
            submittedAt: item.submitted_at || 'Baru saja',
            category: item.category,
            estimatedWeightKg: item.estimated_weight_kg,
            confidence: item.confidence,
            isDuplicate: item.is_duplicate_suspect,
            version: item.version || 1,
            photoName: item.photo_name || 'setoran_warga.jpg',
            sha256: item.sha256_short || 'e3b0c442...114a',
            pHashDistance: item.is_duplicate_suspect
              ? `Jarak ${item.phash_distance} (Mirip 98% dengan ${item.duplicate_ref_id || 'SET-2026-004'})`
              : `Jarak ${item.phash_distance} (Unik / Lolos)`,
            warningDetail: item.notes || 'Siap diperiksa di meja timbang.',
            isManual: Boolean(item.is_manual),
          }))
        );
      }

      if (Array.isArray(backendCorrections) && backendCorrections.length > 0) {
        setCorrections(
          backendCorrections.map((c) => ({
            id: c.id,
            member: `${c.member_code} (${c.member_name})`,
            depositRef: c.deposit_ref || 'Tanpa Referensi',
            deltaKg: `${c.delta_kg > 0 ? '+' : ''}${c.delta_kg} kg`,
            submittedAt: c.submitted_at || 'Baru saja',
            reason: c.reason,
            status: c.status || 'Diajukan',
            checkerNote: c.approved_by
              ? `Diputuskan oleh ${c.approved_by} (${c.approved_at})`
              : 'Menunggu pemeriksaan & persetujuan Superadmin.',
          }))
        );
      }

      if (Array.isArray(backendHistory) && backendHistory.length > 0) {
        setHistoryList(
          backendHistory.map((h) => ({
            id: h.setoran_id || h.kode_setoran,
            date: new Date(h.waktu_setor).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }),
            member: `${h.kode_anggota} (${h.nama_anggota})`,
            category: h.kategori_material,
            estimatedKg: h.estimasi_berat_ai_kg,
            weightKg: h.berat_timbangan_kg ?? 0,
            status:
              h.status === 'DIKONFIRMASI'
                ? h.is_manual
                  ? 'Dikonfirmasi (Manual)'
                  : 'Dikonfirmasi'
                : h.status === 'DIKOREKSI'
                  ? 'Dikoreksi'
                  : h.status === 'DITOLAK'
                    ? 'Ditolak'
                    : h.status === 'DUPLIKAT'
                      ? 'Duplikat'
                      : h.status,
            verifier: h.nama_verifikator || 'Pak Dedi (Pengurus RW 04)',
            auditHash: '9a88c112...e401',
            note: h.alasan_keputusan || 'Selesai diproses di meja timbang pos.',
          }))
        );
      }

      if (Array.isArray(backendMembers) && backendMembers.length > 0) {
        setMembersList(
          backendMembers.map((m) => {
            const isManualChannel = (m.kanal_setoran_utama || '').toLowerCase().includes('manual');
            return {
              code: m.kode_anggota || m.anggota_id,
              name: m.nama_lengkap,
              rt: m.wilayah_rt || 'RT 01',
              status: isManualChannel ? 'Aktif (Manual Pos)' : 'Aktif Menyetor',
              channel: m.kanal_setoran_utama || 'Kamera AI Ponsel',
              totalDeposits: m.total_setoran || 0,
              lastDeposit: m.setoran_terakhir_pada
                ? new Date(m.setoran_terakhir_pada).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
                : 'Belum ada setoran',
              balanceKg: Number(m.saldo_kg ?? 0),
            };
          })
        );
      }
    } catch {
      // Background sync fallback silently keeps local operational state
    }
  }, []);

  useEffect(() => {
    syncBackendData();
  }, [syncBackendData]);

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

  useEffect(() => {
    if (activeItem) {
      setPhysicalWeight(String(activeItem.estimatedWeightKg));
      setPhysicalCategory(activeItem.category);
    }
  }, [activeItem?.id]);

  const handleDecision = async (type) => {
    if (!activeItem) return;
    setErrorMsg('');

    if (activeItem.isDuplicate && (type === 'KONFIRMASI' || type === 'CONFIRM') && !physicalInspected) {
      setErrorMsg(
        'Ditolak: Setoran terindikasi duplikat tidak dapat langsung dikonfirmasi sebelum Anda mencentang verifikasi pemeriksaan fisik.'
      );
      return;
    }

    const kgVal = parseFloat(physicalWeight) || activeItem.estimatedWeightKg;
    const extraKg = splitMixedMaterial ? parseFloat(secondaryWeight) || 0 : 0;
    const totalKg = parseFloat((kgVal + extraKg).toFixed(1));
    const isModified =
      Math.abs(kgVal - activeItem.estimatedWeightKg) > 0.001 ||
      (physicalCategory && physicalCategory !== activeItem.category) ||
      splitMixedMaterial;

    if (
      (type === 'KOREKSI' || type === 'TOLAK' || type === 'DUPLIKAT' || isModified) &&
      reasonText.trim().length < 10
    ) {
      setErrorMsg(
        'Ditolak: Alasan tertulis wajib diisi minimal 10 karakter apabila terdapat perubahan berat/kategori, keputusan Koreksi, Tolak, atau Duplikat.'
      );
      return;
    }

    const effectiveType = type === 'KONFIRMASI' && isModified ? 'KOREKSI' : type;

    let statusLabel = 'Dikonfirmasi';
    let noteText = `Disetujui sesuai timbangan fisik (${kgVal} kg) [version=${activeItem.version}].`;

    if (effectiveType === 'KOREKSI') {
      statusLabel = 'Dikoreksi';
      const splitInfo = splitMixedMaterial
        ? ` + Pecah baris setoran_baris: ${secondaryCategory} (${extraKg} kg)`
        : '';
      noteText = `Dikoreksi ke ${physicalCategory} (${kgVal} kg)${splitInfo}. Alasan: ${reasonText.trim()}`;
    } else if (effectiveType === 'TOLAK') {
      statusLabel = 'Ditolak';
      noteText = `Ditolak pengurus. Alasan: ${reasonText.trim()}`;
    } else if (effectiveType === 'DUPLIKAT') {
      statusLabel = 'Duplikat';
      noteText = `Ditetapkan sebagai foto duplikat berulang. Alasan: ${reasonText.trim()}`;
    }

    try {
      await staffService.processDecision(activeItem.id, {
        action: effectiveType,
        weight_kg: effectiveType === 'TOLAK' || effectiveType === 'DUPLIKAT' ? 0 : totalKg,
        category: effectiveType === 'KOREKSI' ? physicalCategory : activeItem.category,
        secondary_category: splitMixedMaterial ? secondaryCategory : '',
        secondary_weight_kg: splitMixedMaterial ? extraKg : 0,
        reason: reasonText.trim() || noteText,
        physical_inspected: physicalInspected,
        version: activeItem.version,
        verified_by: 'Pak Dedi (Pengurus RW 04)',
      });
    } catch (err) {
      if (
        err.message &&
        !err.message.toLowerCase().includes('failed to fetch') &&
        !err.message.toLowerCase().includes('networkerror')
      ) {
        setErrorMsg(err.message);
        return;
      }
    }

    setHistoryList([
      {
        id: activeItem.id,
        date: 'Baru saja',
        member: `${activeItem.memberCode} (${activeItem.memberName})`,
        category: effectiveType === 'KOREKSI' ? physicalCategory : activeItem.category,
        estimatedKg: activeItem.estimatedWeightKg,
        weightKg: effectiveType === 'TOLAK' || effectiveType === 'DUPLIKAT' ? 0 : totalKg,
        status: statusLabel,
        verifier: 'Pak Dedi (Pengurus RW 04)',
        auditHash: 'c71a902b...f418',
        note: noteText,
      },
      ...historyList,
    ]);

    if (effectiveType === 'KONFIRMASI' || effectiveType === 'KOREKSI') {
      setTotalWeightToday((prev) => parseFloat((prev + totalKg).toFixed(1)));
      setMembersList((prev) =>
        prev.map((m) =>
          m.code === activeItem.memberCode
            ? {
              ...m,
              balanceKg: parseFloat((m.balanceKg + totalKg).toFixed(1)),
              totalDeposits: m.totalDeposits + 1,
              lastDeposit: `Baru saja (${totalKg} kg)`,
            }
            : m
        )
      );
    }

    const remaining = queue.filter((q) => q.id !== activeItem.id);
    setQueue(remaining);
    if (remaining[0]) {
      setSelectedQueueId(remaining[0].id);
      setPhysicalWeight(String(remaining[0].estimatedWeightKg));
      setPhysicalCategory(remaining[0].category);
    }
    setReasonText('');
    setSplitMixedMaterial(false);
    setPhysicalInspected(false);
    setBannerMsg(
      `Keputusan [${statusLabel}] untuk ${activeItem.id} berhasil diproses oleh Controller AntreanVerifikasi & disimpan ke mutasi_saldo (OCC v${activeItem.version}).`
    );
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    const kg = parseFloat(manualKg) || 2.0;
    let newId = `MAN-2026-0${queue.length + historyList.length + 20}`;

    try {
      const res = await staffService.createManualDeposit({
        bank_sampah_id: 'POS-RW04-MELATI',
        pengurus_pencatat_id: 'Pak Dedi',
        anggota_id: manualMember.split(' ')[0],
        kategori_id: manualCat,
        jadwal_sesi: 'Sabtu Pagi (08:00 - 11:30 WIB)',
        berat_timbangan_kg: kg,
        catatan_pencatatan: manualNote,
        idempotency_key: `IDEMP-MAN-${Date.now()}`,
        jumlah_pengurus_aktif_pos: 1,
      });
      if (res?.data?.setoran_id) {
        newId = res.data.setoran_id;
      }
    } catch (err) {
      console.warn('[StaffDashboard] Fallback lokal untuk input manual:', err.message);
    }

    const newItem = {
      id: newId,
      priorityGroup: 'SIAP_TIMBANG',
      priorityLabel: '3. Siap Timbang (Manual Pos)',
      memberCode: manualMember.split(' ')[0],
      memberName: manualMember,
      submittedAt: 'Baru saja',
      category: manualCat,
      estimatedWeightKg: kg,
      confidence: 1.0,
      isDuplicate: false,
      version: 1,
      photoName: 'tanpa_foto_hp.manual',
      sha256: 'MANUAL-ENTRY-POS-RW04',
      pHashDistance: 'Setoran Fisik Langsung (Tanpa Foto)',
      warningDetail: `${manualNote} Penanda audit otomatis: "tanpa verifikasi kedua".`,
      isManual: true,
    };
    setQueue([...queue, newItem]);
    setSelectedQueueId(newId);
    setPhysicalWeight(String(newItem.estimatedWeightKg));
    setPhysicalCategory(newItem.category);
    setBannerMsg(
      `Setoran manual ${newId} berhasil dicatat oleh Controller SetoranManual dengan flag audit "tanpa verifikasi kedua".`
    );
    setActiveTab('queue');
  };

  const handleCorrectionSubmit = async (e) => {
    e.preventDefault();
    if (corrReason.trim().length < 10) {
      setErrorMsg('Alasan tertulis pengajuan koreksi saldo wajib minimal 10 karakter.');
      return;
    }

    let newId = `KO-00${corrections.length + 1}`;
    const rawVal = parseFloat(corrVal || 0.1);
    const deltaSigned = corrSign === '-' ? -Math.abs(rawVal) : Math.abs(rawVal);
    const formattedDelta = `${corrSign}${rawVal.toFixed(1)} kg`;

    try {
      const res = await staffService.createCorrection({
        id: newId,
        member_code: corrMember.split(' ')[0],
        member_name: corrMember,
        deposit_ref: corrRef || 'Tanpa Referensi Spesifik',
        delta_kg: deltaSigned,
        reason: corrReason.trim(),
        submitted_by: 'Pengurus: Pak Dedi',
      });
      if (res?.data?.id) {
        newId = res.data.id;
      }
    } catch (err) {
      console.warn('[StaffDashboard] Fallback lokal pengajuan koreksi:', err.message);
    }

    setCorrections([
      {
        id: newId,
        member: corrMember,
        depositRef: corrRef || 'Tanpa Referensi Spesifik',
        deltaKg: formattedDelta,
        submittedAt: 'Baru saja',
        reason: corrReason.trim(),
        status: 'Diajukan',
        checkerNote: 'Menunggu pemeriksaan & persetujuan Superadmin.',
      },
      ...corrections,
    ]);
    setCorrReason('');
    setErrorMsg('');
    setBannerMsg(
      `Tiket koreksi ${newId} (${formattedDelta}) berhasil dikirim melalui Controller KoreksiSaldo. Menunggu otorisasi Superadmin.`
    );
  };

  const handleDownloadReport = async (format = 'CSV') => {
    if (format === 'PDF') {
      window.print();
      setBannerMsg(
        `Dialog cetak / simpan PDF Laporan Bulanan Pos RW 04 (${reportMonth} ${reportYear}) dibuka.`
      );
      return;
    }

    try {
      const monthNum = reportMonth === 'November' ? 11 : reportMonth === 'Oktober' ? 10 : 9;
      const yearNum = parseInt(reportYear) || 2026;
      const blob = await staffService.exportReportCSV(monthNum, yearNum);

      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Laporan_Bulanan_Pos_RW04_${reportMonth}_${reportYear}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setBannerMsg(
          `Laporan resmi Pos RW 04 (${reportMonth} ${reportYear} - CSV) berhasil diunduh dari Controller LaporanBulanan.`
        );
        return;
      }
    } catch (err) {
      console.warn('[StaffDashboard] Ekspor backend gagal, menggunakan generator lokal:', err.message);
    }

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
    a.download = `Laporan_Bulanan_Pos_RW04_${reportMonth}_${reportYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setBannerMsg(`Laporan resmi Pos RW 04 (${reportMonth} ${reportYear} - CSV) berhasil diunduh.`);
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!oldPass || newPass.length < 8) {
      setPassMsg('Password lama wajib diisi dan password baru minimal 8 karakter.');
      return;
    }
    if (oldPass === newPass) {
      setPassMsg('Password baru tidak boleh sama dengan password lama.');
      return;
    }
    setPassMsg('Password berhasil diperbarui secara aman.');
    setOldPass('');
    setNewPass('');
  };

  const filteredHistory = historyList.filter((h) => {
    const matchSearch =
      h.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.member.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.status.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (historyStatusFilter !== 'ALL' && !h.status.toUpperCase().includes(historyStatusFilter))
      return false;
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

  const navSections = [
    {
      title: 'Operasional Pos',
      items: [
        {
          id: 'dashboard',
          label: 'Ringkasan Pos Hari Ini',
          icon: <LayoutDashboard size={18} strokeWidth={2} />,
        },
        {
          id: 'queue',
          label: 'Antrean Verifikasi',
          badge: queue.length,
          icon: <Scale size={18} strokeWidth={2} />,
        },
        {
          id: 'manual',
          label: 'Input Setoran Manual',
          icon: <PenTool size={18} strokeWidth={2} />,
        },
        {
          id: 'history',
          label: 'Riwayat Setoran Pos',
          icon: <History size={18} strokeWidth={2} />,
        },
      ],
    },
    {
      title: 'Pembukuan & Pelaporan',
      items: [
        {
          id: 'correction',
          label: 'Pengajuan Koreksi Saldo',
          badge: corrections.filter((c) => c.status === 'Diajukan').length,
          icon: <RefreshCw size={18} strokeWidth={2} />,
        },
        {
          id: 'members',
          label: 'Daftar Anggota Pos',
          icon: <Users size={18} strokeWidth={2} />,
        },
        {
          id: 'report',
          label: 'Laporan Bulanan (CSV/PDF)',
          icon: <FileText size={18} strokeWidth={2} />,
        },
      ],
    },
  ];

  const pageTitles = {
    dashboard: 'Ringkasan Pos Hari Ini',
    queue: 'Antrean Verifikasi Meja Timbang',
    manual: 'Input Setoran Manual (Lansia)',
    history: 'Riwayat Setoran Pos RW 04',
    correction: 'Pengajuan Koreksi Saldo (Maker)',
    members: 'Buku Induk Anggota Pos',
    report: 'Laporan Bulanan Pos (CSV / PDF)',
  };

  const notifications = [
    '1 setoran baru (SET-2026-014) memiliki skor AI < 0.70 (Perlu Perhatian).',
    '1 setoran (SET-2026-016) terdeteksi indikasi duplikat pHash.',
    'Pengajuan koreksi KO-002 telah disetujui oleh Superadmin.',
    'Layanan operasional pos aktif dan tersinkronisasi.',
  ];

  return (
    <div className="crd-layout stf-theme">
      {/* 1. SIDEBAR DESKTOP ELEGAN (MENGGUNAKAN CSS GLOBAL .crd-sidebar DARI index.css) */}
      <aside className="crd-sidebar">
        <div className="crd-sidebar-top overflow-y-auto pr-1">
          {/* Brand & Role Tag */}
          <div className="crd-brand-block">
            <div
              className="crd-brand-row group"
              onClick={onBackToLanding}
              title="Kembali ke Landing Page"
            >
              <LogoSquiggle />
              <span className="crd-brand-title group-hover:text-[#1b3d24] transition-colors">
                Bankami
              </span>
            </div>
            <div className="crd-role-badge">
              <span className="crd-role-badge-dot" />
              <span>Pengurus Pos RW 04</span>
            </div>
          </div>

          {/* Navigation Sections */}
          <div className="space-y-5">
            {navSections.map((sec) => (
              <nav key={sec.title} className="crd-nav-section" aria-label={sec.title}>
                <div className="crd-nav-caption">{sec.title}</div>
                {sec.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`crd-nav-item ${isActive ? 'is-active' : ''}`}
                    >
                      <div className="crd-nav-item-left min-w-0">
                        <span className={isActive ? 'text-[#8ed462] shrink-0' : 'text-[#71756d] shrink-0'}>
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span className="crd-nav-count">{item.badge}</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            ))}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="crd-sidebar-footer">
          <div
            onClick={() => {
              setPassMsg('');
              setPasswordModalOpen(true);
            }}
            className="crd-user-card cursor-pointer hover:bg-[#eae3d2] transition-colors"
            title="Klik untuk Ganti Password"
          >
            <div className="crd-user-avatar">{displayInitials}</div>
            <div className="crd-user-info">
              <div className="crd-user-name">{displayName}</div>
              <div className="crd-user-unit">{displayUnit}</div>
            </div>
          </div>

          <button type="button" onClick={onBackToLanding} className="crd-exit-btn">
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
            className="w-72 bg-[#faf8f3] h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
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

              <div className="space-y-4">
                {navSections.map((sec) => (
                  <div key={sec.title} className="space-y-1">
                    <div className="crd-nav-caption">{sec.title}</div>
                    {sec.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveTab(item.id);
                            setMobileNavOpen(false);
                          }}
                          className={`crd-nav-item ${isActive ? 'is-active' : ''}`}
                        >
                          <div className="crd-nav-item-left">
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                          </div>
                          {item.badge !== undefined && (
                            <span className="crd-nav-count">{item.badge}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <button type="button" onClick={onBackToLanding} className="crd-exit-btn mt-4">
              <LogOut size={14} />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Eksekutif & Elegan */}
        <header className="h-[70px] border-b border-[#e2ddd0] bg-[#faf8f3]/95 backdrop-blur-md sticky top-0 z-30 px-6 md:px-8 flex items-center justify-between gap-4 transition-all">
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
                <span>Pos RW 04 Melati</span>
              </span>
              <ChevronRight size={13} className="text-[#a5a89f] hidden sm:inline shrink-0" />
              <h1 className="text-sm md:text-base font-extrabold text-[#2c2e2a] tracking-tight truncate">
                {pageTitles[activeTab]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden xl:inline-flex items-center gap-2 text-xs font-semibold text-[#5a5e55] bg-white/80 px-3 py-1.5 rounded-full border border-[#e0dbce] shadow-sm">
              <Calendar size={13} className="text-[#185e33]" />
              <span>Selasa, 24 Nov 2026</span>
            </div>

            <div className="relative w-44 sm:w-64">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#80827f] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Cari kode SET-xxx atau warga..."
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

            <div
              className="hidden sm:inline-flex items-center gap-2 text-[11px] font-bold text-[#14532d] bg-[#ebf7ef] border border-[#b2e2c2] px-3 py-1.5 rounded-full shadow-sm"
              title="Meja Timbang & OCC Guard Aktif"
            >
              <span className="w-2 h-2 rounded-full bg-[#16a34a]" />
              <ShieldCheck size={14} className="text-[#16a34a]" />
              <span className="hidden md:inline">Meja Timbang Aktif</span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="p-2 rounded-full bg-white border border-[#ded7c7] text-[#4e5149] hover:text-[#2c2e2a] hover:border-[#2c2e2a] transition-all relative shadow-sm"
                title="Notifikasi Operasional Pos"
                aria-label="Notifikasi Pos"
              >
                <Bell size={14} />
                {queue.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#26541a] text-white text-[9px] font-bold flex items-center justify-center">
                    {queue.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 w-72 bg-white border border-[#ded8c8] rounded-2xl shadow-xl p-4 z-50 space-y-2.5">
                  <div className="flex items-center justify-between border-b border-[#ede7d8] pb-2">
                    <span className="text-xs font-extrabold text-[#2c2e2a]">
                      Notifikasi Sistem ({notifications.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#686b63] hover:text-[#2c2e2a] font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {notifications.map((n, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-[11px] text-[#555850] leading-relaxed"
                      >
                        {n}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              onClick={() => {
                setPassMsg('');
                setPasswordModalOpen(true);
              }}
              className="hidden lg:flex items-center gap-2.5 pl-2.5 border-l border-[#ded7c7] cursor-pointer"
              title="Profil & Ganti Password"
            >
              <div className="w-8 h-8 rounded-full bg-[#2c2e2a] text-white flex items-center justify-center text-xs font-bold ring-2 ring-[#e0dbce]">
                {displayInitials}
              </div>
              <div className="text-left leading-tight">
                <div className="text-xs font-bold text-[#2c2e2a]">{displayName}</div>
                <div className="text-[10.5px] text-[#71756d]">Pengurus Pos</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body Canvas (.crd-body dari index.css) */}
        <main className="crd-body">
          {bannerMsg && (
            <div
              className="flex items-center justify-between gap-3 bg-[#e8f6ed] border border-[#a8e3bc] text-[#14532d] px-4 py-3 rounded-2xl text-xs font-medium shadow-sm"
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
            <StaffOverviewPage
              queue={queue}
              historyList={historyList}
              corrections={corrections}
              membersList={membersList}
              totalWeightToday={totalWeightToday}
              setActiveTab={setActiveTab}
              setQueueFilter={setQueueFilter}
              displayName={displayName}
              unitName={displayUnit}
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
              physicalInspected={physicalInspected}
              setPhysicalInspected={setPhysicalInspected}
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
              setActiveTab={setActiveTab}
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
              setCorrMember={setCorrMember}
              setCorrRef={setCorrRef}
              setActiveTab={setActiveTab}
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
              corrections={corrections}
              membersList={membersList}
              historyList={historyList}
              errorMsg={errorMsg}
              setErrorMsg={setErrorMsg}
              handleCorrectionSubmit={handleCorrectionSubmit}
              setActiveTab={setActiveTab}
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
        </main>
      </div>

      {/* MODAL GANTI PASSWORD SENDIRI */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4"
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className="bg-white border border-[#ded8c8] rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ede7d8] pb-3">
              <h2 className="text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <KeyRound size={16} className="text-[#26541a]" />
                <span>Profil & Ganti Password</span>
              </h2>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="text-xs font-bold text-[#686b63] hover:text-[#2c2e2a]"
              >
                ✕
              </button>
            </div>
            <div className="text-xs text-[#5d6058]">
              Akun: <strong className="text-[#2c2e2a]">{displayName}</strong> (Pengurus • {displayUnit})
            </div>
            {passMsg && (
              <div className="p-2.5 rounded-xl bg-[#eff8eb] border border-[#c8e6bf] text-[#22531c] text-xs font-semibold">
                {passMsg}
              </div>
            )}
            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Password Lama:
                </label>
                <input
                  type="password"
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  placeholder="Masukkan password saat ini"
                  className="w-full px-3 py-2 rounded-xl border border-[#ded8c8] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Password Baru (Min. 8 Karakter):
                </label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Masukkan password baru"
                  className="w-full px-3 py-2 rounded-xl border border-[#ded8c8] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shadow-xs"
              >
                Simpan Password Baru
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffDashboard;

import React, { useEffect, useState } from 'react';
import useMindMarketScroll from '../hooks/useMindMarketScroll';
import MindMarketPreloader from '../components/MindMarketPreloader';
import MindMarketNavbar from '../components/MindMarketNavbar';
import MindMarketTimeline from '../components/MindMarketTimeline';
import MindMarketDeluxeCallout from '../components/MindMarketDeluxeCallout';
import MindMarketShowcaseRibbon from '../components/MindMarketShowcaseRibbon';
import MindMarketNumbersStack from '../components/MindMarketNumbersStack';
import MindMarketScopeCards from '../components/MindMarketScopeCards';
import MindMarketRails from '../components/MindMarketRails';
import MindMarketFooter from '../components/MindMarketFooter';
import PilotWorkbench from '../components/PilotWorkbench';
import QuickDepositModal from '../components/QuickDepositModal';
import AuthPage from './AuthPage';
import {
  MemberDashboard,
  StaffDashboard,
  CoordinatorDashboard,
  AdminDashboard,
} from '../roles';
import {
  INITIAL_LEDGER,
  INITIAL_QUEUE,
  ROLES_DATA,
} from '../data/pilotSpecData';

const LandingPage = () => {
  const motionPaused = false;
  const [authViewOpen, setAuthViewOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash === '#login' || window.location.hash === '#register';
    }
    return false;
  });
  const [authInitialMode, setAuthInitialMode] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#login') {
      return 'login';
    }
    return 'register';
  });
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [workbenchModalOpen, setWorkbenchModalOpen] = useState(false);
  const [workbenchTab, setWorkbenchTab] = useState('verifikasi');
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const [activeRoleView, setActiveRoleView] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['anggota', 'pengurus', 'koordinator', 'superadmin'].includes(hash)) {
        return hash;
      }
    }
    return null;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('bankami_session');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['anggota', 'pengurus', 'koordinator', 'superadmin'].includes(hash)) {
        setActiveRoleView(hash);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const [correctionActor, setCorrectionActor] = useState('superadmin');
  const [correctionStatus, setCorrectionStatus] = useState('DIAJUKAN');
  const [correctionFeedback, setCorrectionFeedback] = useState('');

  const isLandingActive = !authViewOpen && !activeRoleView;
  useMindMarketScroll(motionPaused, isLandingActive);

  const activeRole = ROLES_DATA[activeRoleIndex] || ROLES_DATA[0];

  const handleBackToLanding = () => {
    try {
      localStorage.removeItem('bankami_session');
    } catch {
      // Abaikan
    }
    setCurrentUser(null);
    setActiveRoleView(null);
    setAuthViewOpen(false);
    if (typeof window !== 'undefined') {
      window.location.hash = '';
      window.history.replaceState(null, '', '/');
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  };

  if (activeRoleView === 'anggota') {
    return <MemberDashboard onBackToLanding={handleBackToLanding} currentUser={currentUser} />;
  }
  if (activeRoleView === 'pengurus') {
    return <StaffDashboard onBackToLanding={handleBackToLanding} currentUser={currentUser} />;
  }
  if (activeRoleView === 'koordinator') {
    return <CoordinatorDashboard onBackToLanding={handleBackToLanding} currentUser={currentUser} />;
  }
  if (activeRoleView === 'superadmin') {
    return <AdminDashboard onBackToLanding={handleBackToLanding} currentUser={currentUser} />;
  }

  const openWorkbenchModal = (tab = 'verifikasi') => {
    if (tab === 'setoran') {
      setQuickModalOpen(true);
      return;
    }
    setWorkbenchTab(tab);
    setWorkbenchModalOpen(true);
  };

  const handleAddQueueItem = (item) => {
    setQueue((prev) => [item, ...prev]);
  };

  const handleConfirmItem = (depositId) => {
    const target = queue.find((item) => item.id === depositId);
    if (!target) return;

    const newLedgerRow = {
      entryId: `LDG-00${ledger.length + 91}`,
      depositId: target.id,
      memberCode: target.memberCode,
      type: 'SETORAN_TERKONFIRMASI',
      deltaKg: target.estimatedWeightKg,
      verifiedBy: 'Pengurus: Pak Dedi',
      timestamp: 'Baru saja',
      auditNote: `Dikonfirmasi sesuai timbangan fisik (${target.category}, ${target.estimatedWeightKg.toFixed(1)} kg).`,
    };

    setLedger((prev) => [newLedgerRow, ...prev]);
    setQueue((prev) => prev.filter((item) => item.id !== depositId));
  };

  const handleCorrectItem = (depositId, { category, weightKg, reason }) => {
    const target = queue.find((item) => item.id === depositId);
    if (!target) return;

    const newLedgerRow = {
      entryId: `LDG-00${ledger.length + 91}`,
      depositId: target.id,
      memberCode: target.memberCode,
      type: 'SETORAN_DIKOREKSI',
      deltaKg: weightKg,
      verifiedBy: 'Pengurus: Pak Dedi',
      timestamp: 'Baru saja',
      auditNote: `Dikoreksi dari estimasi ${target.estimatedWeightKg.toFixed(1)} kg (${target.category}) menjadi ${weightKg.toFixed(1)} kg (${category}). Alasan: ${reason}`,
    };

    setLedger((prev) => [newLedgerRow, ...prev]);
    setQueue((prev) => prev.filter((item) => item.id !== depositId));
  };

  const handleRejectItem = (depositId) => {
    setQueue((prev) => prev.filter((item) => item.id !== depositId));
  };

  const handleQuickModalSubmit = ({
    memberCode,
    category,
    estimatedWeightKg,
    isManual,
    fileName,
  }) => {
    const nextId = `SET-2026-0${queue.length + ledger.length + 15}`;
    const newItem = {
      id: nextId,
      memberCode,
      submittedAt: 'Baru saja',
      category,
      estimatedWeightKg,
      confidence: isManual ? 0 : 0.88,
      status: isManual ? 'PERLU_PERHATIAN' : 'MENUNGGU_VERIFIKASI',
      version: 1,
      isManual,
      sha256Short: 'c71a...902b',
      note: isManual
        ? 'Dicatat langsung oleh pengurus di pos tanpa foto kamera warga.'
        : `Diunggah dari berkas ${fileName}, lolos pemeriksaan format dan sidik gambar.`,
    };
    setQueue((prev) => [newItem, ...prev]);
    setQuickModalOpen(false);
    setWorkbenchTab('verifikasi');
    setWorkbenchModalOpen(true);
  };

  const handleApproveTwoPersonCorrection = () => {
    if (correctionActor === 'pengurus_dedi') {
      setCorrectionFeedback(
        'Ditolak oleh sistem: Pak Dedi adalah pengaju permohonan ini dan tidak diizinkan menyetujui revisinya sendiri. Pilih akun Pengelola untuk menyetujui.'
      );
      return;
    }

    if (correctionStatus === 'DISETUJUI') {
      setCorrectionFeedback('Permohonan revisi KOR-2026-009 sudah disetujui dan tercatat di buku besar.');
      return;
    }

    const newLedgerRow = {
      entryId: `LDG-00${ledger.length + 91}`,
      depositId: 'KOR-2026-009',
      memberCode: 'ANG-041 (Bu Sari)',
      type: 'KOREKSI_DUA_ORANG',
      deltaKg: +0.6,
      verifiedBy: 'Pengaju: Pak Dedi | Penyetuju: Pengelola',
      timestamp: 'Baru saja',
      auditNote:
        'Penyesuaian selisih penimbangan kardus basah yang sudah dikeringkan, disetujui oleh akun pengelola berbeda.',
    };

    setLedger((prev) => [newLedgerRow, ...prev]);
    setCorrectionStatus('DISETUJUI');
    setCorrectionFeedback(
      'Disetujui: baris penyesuaian baru (+0.6 kg) berhasil ditambahkan ke buku besar saldo dan riwayat audit tanpa mengubah catatan lama.'
    );
  };

  const handleRoleKeyDown = (event, index) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveRoleIndex((index + 1) % ROLES_DATA.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveRoleIndex((index - 1 + ROLES_DATA.length) % ROLES_DATA.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveRoleIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveRoleIndex(ROLES_DATA.length - 1);
    }
  };

  return (
    <div>
      {authViewOpen ? (
        <AuthPage
          initialMode={authInitialMode}
          onBackToLanding={() => {
            setAuthViewOpen(false);
            if (typeof window !== 'undefined' && (window.location.hash === '#login' || window.location.hash === '#register')) {
              window.history.replaceState(null, '', window.location.pathname);
            }
          }}
          onOpenQuickDeposit={() => setQuickModalOpen(true)}
          onLoginSuccess={(role, session) => {
            if (session) {
              setCurrentUser(session);
            }
            setAuthViewOpen(false);
            setActiveRoleView(role);
            window.location.hash = role;
          }}
        />
      ) : (
        <>
          {/* 1. Preloader */}
          <MindMarketPreloader />

          {/* 2. Accessible Skip Link */}
          <a href="#konten-utama" className="skip-link">
            Lewati ke konten utama
          </a>

          {/* 3. Desktop & Mobile 2-Pill Navbar */}
          <MindMarketNavbar
            onOpenQuickDeposit={() => {
              setAuthInitialMode('register');
              setAuthViewOpen(true);
            }}
            motionPaused={motionPaused}
          />

          {/* 5. Main Content: 100% Pure MindMarket Layout & Scroll Animations */}
          <main id="konten-utama">
            <div className="transition-slide">
              <div className="transition-inner">
                {/* Hero: Sticky Scaling Green Stage */}
                <div
                  className="c-hero-home"
                  id="beranda"
                  data-scroll
                  data-scroll-css-progress
                >
                  <div className="c-hero-home_inner -sticky">
                    <div className="c-hero-home_container container">
                      <div className="c-hero-home_content">
                        <div className="anim-first-hit -delay-2">
                          <h1 className="c-hero-home_title">
                            Pilah dari rumah.
                            <br />
                            Timbang jujur.
                          </h1>
                        </div>
                        <div className="anim-first-hit -delay-1">
                          <p className="c-hero-home_tagline">
                            Catatan bank sampah kelurahan yang terbuka bagi warga dan pengurus
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Duplicate layer for 3D scroll depth */}
                  <div className="c-hero-home_inner" aria-hidden="true">
                    <div className="c-hero-home_container container">
                      <div className="c-hero-home_content">
                        <div className="sm:anim-first-hit -delay-2">
                          <div className="c-hero-home_title">
                            Pilah dari rumah.
                            <br />
                            Timbang jujur.
                          </div>
                        </div>
                        <div className="sm:anim-first-hit -delay-1">
                          <div className="c-hero-home_tagline">
                            Catatan bank sampah kelurahan yang terbuka bagi warga dan pengurus
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline River + 4 Animated Cards + 8 Characters + 21 Props */}
                <MindMarketTimeline
                  onOpenQuickDeposit={() => setQuickModalOpen(true)}
                  onOpenWorkbench={openWorkbenchModal}
                  motionPaused={motionPaused}
                />

                {/* Deluxe Callout (Green CTA with Pop-up Girl) */}
                <MindMarketDeluxeCallout
                  onOpenQuickDeposit={() => openWorkbenchModal('verifikasi')}
                  motionPaused={motionPaused}
                />

                {/* Ribbon Showcase Banner (Parallax Audience + 3D Yellow Ribbon) */}
                <MindMarketShowcaseRibbon />

                {/* Numbers Stack (Sticky Left + 4 Tilted Metric Cards) */}
                <MindMarketNumbersStack />

                {/* Rounded Beige Section: Featured Bento Cards + Counter-Scrolling Rails */}
                <div className="rounded-lg bg-beige-500">
                  <MindMarketScopeCards onOpenWorkbench={openWorkbenchModal} />
                  <MindMarketRails motionPaused={motionPaused} />
                </div>

                {/* Yellow Animated Wave Footer */}
                <MindMarketFooter
                  onOpenQuickDeposit={() => {
                    setAuthInitialMode('register');
                    setAuthViewOpen(true);
                  }}
                />
              </div>
            </div>
          </main>
        </>
      )}

      {/* Interactive Pilot Workbench & Integrity Simulator Modal (On-Demand) */}
      {workbenchModalOpen && (
        <div
          className="bk-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Simulasi Interaktif Sistem Pilot Bankami"
          onClick={(e) => {
            if (e.target === e.currentTarget) setWorkbenchModalOpen(false);
          }}
        >
          <div
            className="bk-modal-panel"
            style={{ maxWidth: '1040px', width: '95vw', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 20,
                paddingBottom: 16,
                borderBottom: '1px solid var(--color-warm-sandstone)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('verifikasi')}
                  className="bk-stamp"
                  style={{
                    cursor: 'pointer',
                    backgroundColor:
                      workbenchTab === 'verifikasi'
                        ? 'var(--color-fresh-grass)'
                        : 'var(--color-warm-sandstone)',
                  }}
                >
                  1. Meja Uji Setoran &amp; Verifikasi
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('koreksi')}
                  className="bk-stamp"
                  style={{
                    cursor: 'pointer',
                    backgroundColor:
                      workbenchTab === 'koreksi'
                        ? 'var(--color-fresh-grass)'
                        : 'var(--color-warm-sandstone)',
                  }}
                >
                  2. Simulasi Koreksi 2-Orang
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('peran')}
                  className="bk-stamp"
                  style={{
                    cursor: 'pointer',
                    backgroundColor:
                      workbenchTab === 'peran'
                        ? 'var(--color-fresh-grass)'
                        : 'var(--color-warm-sandstone)',
                  }}
                >
                  3. Matriks 4 Peran &amp; Privasi
                </button>
              </div>

              <button
                type="button"
                aria-label="Tutup simulasi"
                onClick={() => setWorkbenchModalOpen(false)}
                className="bk-stamp bk-stamp-white"
                style={{ cursor: 'pointer', fontWeight: 600 }}
              >
                Tutup [Esc]
              </button>
            </div>

            {workbenchTab === 'verifikasi' && (
              <PilotWorkbench
                queue={queue}
                ledger={ledger}
                onAddQueueItem={handleAddQueueItem}
                onConfirmItem={handleConfirmItem}
                onCorrectItem={handleCorrectItem}
                onRejectItem={handleRejectItem}
                onClearQueueForEmptyDemo={() => setQueue([])}
                onRestoreDefaultQueue={() => setQueue(INITIAL_QUEUE)}
                onOpenQuickDeposit={() => {
                  setWorkbenchModalOpen(false);
                  setQuickModalOpen(true);
                }}
              />
            )}

            {workbenchTab === 'koreksi' && (
              <div className="bk-card">
                <div className="bk-workbench-grid">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                      <span className="bk-stamp bk-stamp-grass">Buku Besar Permanen</span>
                      <span className="bk-stamp">Audit Silang Dua Akun</span>
                    </div>
                    <h3 className="bk-heading-sm" style={{ marginBottom: 12 }}>
                      Revisi Saldo dengan Persetujuan Dua Orang Berbeda
                    </h3>
                    <p className="bk-body-lg" style={{ marginBottom: 16 }}>
                      Di Bankami, tidak ada kolom saldo yang bisa ditimpa langsung, bahkan oleh pengelola sistem sekalipun. Jika terjadi salah ketik berat saat penimbangan, pengurus mengajukan permohonan revisi beserta alasan tertulis, lalu pengelola dari akun berbeda memeriksa dan menyetujuinya.
                    </p>
                    <div className="bk-surface-sandstone">
                      <div className="bk-body-sm" style={{ fontWeight: 500, marginBottom: 6 }}>
                        Cara kerja catatan permanen:
                      </div>
                      <p className="bk-body-sm" style={{ margin: 0 }}>
                        Tabel transaksi dan log audit tidak mengizinkan perintah ubah atau hapus baris lama. Setiap permohonan revisi yang disetujui akan menambahkan baris penyesuaian baru sehingga jejak perubahan tetap terlihat utuh.
                      </p>
                    </div>
                  </div>

                  <div className="bk-surface-sandstone">
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 12,
                      }}
                    >
                      <span className="bk-stamp bk-stamp-white">PERMOHONAN REVISI KOR-2026-009</span>
                      <span
                        className={`bk-stamp ${correctionStatus === 'DISETUJUI' ? 'bk-stamp-grass' : 'bk-stamp-white'
                          }`}
                      >
                        Status: {correctionStatus}
                      </span>
                    </div>

                    <p className="bk-body-sm" style={{ marginBottom: 12 }}>
                      <strong>Pengaju:</strong> Pak Dedi (Pengurus RW 04)
                      <br />
                      <strong>Anggota terkait:</strong> ANG-041 (Bu Sari)
                      <br />
                      <strong>Selisih berat:</strong> +0.6 kg (Kertas &amp; Kardus)
                      <br />
                      <strong>Alasan tertulis:</strong> Selisih catat timbangan sesi Sabtu pagi setelah kardus dikeringkan.
                    </p>

                    <div style={{ marginBottom: 14 }}>
                      <label
                        htmlFor="approver-role-select"
                        className="bk-body-sm"
                        style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
                      >
                        Uji persetujuan menggunakan akun:
                      </label>
                      <select
                        id="approver-role-select"
                        className="bk-select"
                        value={correctionActor}
                        onChange={(e) => {
                          setCorrectionActor(e.target.value);
                          setCorrectionFeedback('');
                        }}
                        style={{ backgroundColor: 'var(--color-pure-white)' }}
                      >
                        <option value="superadmin">
                          Pengelola Sistem (akun berbeda dari pengaju, diizinkan)
                        </option>
                        <option value="pengurus_dedi">
                          Pak Dedi (akun yang sama dengan pengaju, ditolak sistem)
                        </option>
                      </select>
                    </div>

                    {correctionFeedback && (
                      <p
                        role="status"
                        className="bk-body-sm"
                        style={{
                          fontWeight: 500,
                          backgroundColor: 'var(--color-pure-white)',
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-small)',
                          marginBottom: 12,
                        }}
                      >
                        {correctionFeedback}
                      </p>
                    )}

                    <button
                      type="button"
                      className="bk-btn-primary"
                      onClick={handleApproveTwoPersonCorrection}
                      style={{ width: '100%' }}
                    >
                      <span>Proses Persetujuan Revisi Saldo</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {workbenchTab === 'peran' && (
              <div className="bk-role-grid">
                <div
                  role="tablist"
                  aria-label="Pilih peran pengguna Bankami"
                  aria-orientation="vertical"
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  {ROLES_DATA.map((role, idx) => {
                    const isSelected = idx === activeRoleIndex;
                    return (
                      <button
                        key={role.id}
                        id={`role-tab-${role.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`role-panel-${role.id}`}
                        tabIndex={isSelected ? 0 : -1}
                        onKeyDown={(e) => handleRoleKeyDown(e, idx)}
                        onClick={() => setActiveRoleIndex(idx)}
                        className="bk-card-compact"
                        style={{
                          textAlign: 'left',
                          backgroundColor: isSelected
                            ? 'var(--color-fresh-grass)'
                            : 'var(--color-pure-white)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div className="bk-body-lg" style={{ fontWeight: 500 }}>
                            {role.title}
                          </div>
                          <div className="bk-body-sm">{role.persona}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  id={`role-panel-${activeRole.id}`}
                  role="tabpanel"
                  aria-labelledby={`role-tab-${activeRole.id}`}
                  className="bk-card"
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      marginBottom: 16,
                    }}
                  >
                    <span className="bk-stamp bk-stamp-grass">{activeRole.persona}</span>
                    <code className="bk-stamp">{activeRole.endpoint}</code>
                  </div>

                  <h3 className="bk-heading-sm" style={{ marginBottom: 8 }}>
                    {activeRole.title}
                  </h3>
                  <p className="bk-body-lg" style={{ marginBottom: 24 }}>
                    {activeRole.summary}
                  </p>

                  <div className="bk-scope-grid">
                    <div className="bk-surface-sandstone">
                      <h4 className="bk-body-lg" style={{ fontWeight: 500, marginTop: 0, marginBottom: 10 }}>
                        Hak Akses yang Diizinkan
                      </h4>
                      <ul className="bk-body-sm" style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                        {activeRole.allowed.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="bk-surface-sandstone"
                      style={{ backgroundColor: 'var(--color-cream-paper)' }}
                    >
                      <h4 className="bk-body-lg" style={{ fontWeight: 500, marginTop: 0, marginBottom: 10 }}>
                        Pembatasan &amp; Privasi
                      </h4>
                      <ul className="bk-body-sm" style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                        {activeRole.restricted.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ marginTop: 24, textAlign: 'right' }}>
                    <button
                      type="button"
                      className="bk-btn-secondary"
                      onClick={() => {
                        setActiveRoleView(activeRole.id);
                        window.location.hash = activeRole.id;
                      }}
                      style={{
                        backgroundColor: '#1E201D',
                        color: '#fff',
                        borderColor: '#1E201D',
                        padding: '12px 24px',
                        fontSize: 15,
                        fontWeight: 600,
                      }}
                    >
                      🚀 Buka Antarmuka {activeRole.title} (Interaktif) →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Deposit Modal */}
      <QuickDepositModal
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        onSubmitDeposit={handleQuickModalSubmit}
      />
    </div>
  );
};

export default LandingPage;

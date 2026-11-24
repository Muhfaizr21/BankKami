import React, { useEffect, useRef, useState } from 'react';
import { Rive } from '@rive-app/canvas';
import AuthStudioIllustration from '../components/auth/AuthStudioIllustration';
import AuthInputField from '../components/auth/AuthInputField';
import AuthDropdown from '../components/auth/AuthDropdown';
import AuthSocialAndRoleButtons from '../components/auth/AuthSocialAndRoleButtons';
import {
  AUTH_CONFIG,
  DEMO_ROLE_ACCOUNTS,
  WASTE_BANK_UNITS,
} from '../constants/authConstants';
import {
  validateLoginForm,
  validateRegisterForm,
} from '../utils/authValidation';

  /**
 * AnimatedBlueFaceBadge
 * Menampilkan tombol pill "Setor Uji" dengan wajah biru animasi Rive
   */
const AnimatedBlueFaceBadge = ({ label = 'Setor Uji', onClick }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let riveInstance = null;
    try {
      riveInstance = new Rive({
        src: '/rive/mindmarket_cursor_crop.riv',
        canvas,
        stateMachines: 'State Machine 1',
        autoplay: true,
        autoBind: true,
        onLoad: () => {
          riveInstance?.resizeDrawingSurfaceToCanvas();
          const smileInput = riveInstance
            ?.stateMachineInputs('State Machine 1')
            ?.find((t) => t.name === 'isSmiling');
          if (smileInput) smileInput.value = true;
        },
                        });
    } catch {
      // Fallback gracefully
        }

    return () => {
      riveInstance?.cleanup();
};
  }, []);

  return (
                <button
                  type="button"
      onClick={onClick}
                  style={{
                  display: 'inline-flex',
                  alignItems: 'center',
        gap: 10,
                        backgroundColor: '#ffffff',
                    color: '#1e241b',
                    border: 'none',
        borderRadius: 16,
        padding: '7px 10px 7px 16px',
        fontFamily: 'var(--font-inter)',
                        fontSize: 13.5,
                    fontWeight: 600,
        boxShadow: '0 8px 22px rgba(27, 67, 35, 0.14)',
        transition: 'transform 140ms ease',
                  }}
                  onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
      <span>{label}</span>
              <span
                  style={{
          width: 28,
          height: 28,
                  borderRadius: '50%',
        overflow: 'hidden',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
          backgroundColor: '#2490ff',
          flexShrink: 0,
                  }}
                >
        <canvas
          ref={canvasRef}
          width={56}
          height={56}
          style={{ width: 28, height: 28, display: 'block' }}
              />
              </span>
                </button>
  );
};

  /**
 * AuthPage — Full-Screen 100vw x 100vh Split-Screen Studio Login & Register
   */
const AuthPage = ({
  initialMode = 'register',
  onBackToLanding,
  onOpenQuickDeposit,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState(initialMode);
  const [selectedRole, setSelectedRole] = useState('anggota');

  // Form states
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [wasteBankId, setWasteBankId] = useState(WASTE_BANK_UNITS[0].id);

 // Validation & security states
  const [errors, setErrors] = useState({});
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(null);
  const [statusBanner, setStatusBanner] = useState(null);
  const [authenticatedSession, setAuthenticatedSession] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeRoleObj =
    DEMO_ROLE_ACCOUNTS.find((item) => item.role === selectedRole) ||
    DEMO_ROLE_ACCOUNTS[0];

  /**
   * navigateToDashboard
   * Mengarahkan langsung pengguna ke dashboard role terkait tanpa jeda atau konfirmasi manual tambahan
   */
  const navigateToDashboard = (sessionData) => {
    try {
      localStorage.setItem('bankami_session', JSON.stringify(sessionData));
    } catch {
      // Abaikan jika localStorage tidak tersedia
        }

        if (onLoginSuccess) {
      onLoginSuccess(sessionData.role, sessionData);
        } else if (onBackToLanding) {
          onBackToLanding();
        }
};

  // Auto-redirect jika ada authenticatedSession (mencegah user tertahan di layar manual)
  useEffect(() => {
    if (authenticatedSession) {
      const targetRole = authenticatedSession.role;
                    const sessionToPass = { ...authenticatedSession };
      const timer = setTimeout(() => {
        if (onLoginSuccess) {
          onLoginSuccess(targetRole, sessionToPass);
        } else if (onBackToLanding) {
          onBackToLanding();
        }
      }, 50);
      return () => clearTimeout(timer);
        }
  }, [authenticatedSession, onLoginSuccess, onBackToLanding]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setStatusBanner(null);
};

  const handleSelectQuickRole = (account) => {
    setSelectedRole(account.role);
    setFullName(account.fullName);
    setIdentifier(account.username);
    setPassword(account.password);
    setErrors({});
                        setStatusBanner({
                          type: 'info',
      text: `Data ${account.label} (${account.fullName}) telah diisi otomatis. Klik tombol hijau untuk masuk.`,
                        });
};

  const handleQuickProviderClick = (providerName) => {
    handleSelectQuickRole(activeRoleObj);
                        setStatusBanner({
      type: 'success',
      text: `Terhubung melalui ${providerName} sebagai ${activeRoleObj.fullName}. Mengalihkan ke dashboard...`,
                        });
    const chosenUnit =
      WASTE_BANK_UNITS.find((u) => u.id === wasteBankId) || WASTE_BANK_UNITS[0];
          const sessionData = {
            mode: 'login',
      role: activeRoleObj.role,
      roleLabel: activeRoleObj.label,
      fullName: activeRoleObj.fullName,
      identifier: activeRoleObj.username,
 memberCode: activeRoleObj.role === 'anggota' ? 'ANG-041' : null,
 bankSampahId: chosenUnit.id,
      unitName: chosenUnit.name,
      sidebarMenus: activeRoleObj.sidebarPreview,
      token: `provider-${providerName.toLowerCase().replace(/\s+/g, '-')}-token`,
};
          navigateToDashboard(sessionData);
};

  const handleSimulateFailedLogin = () => {
    const nextCount = failedAttempts + 1;
    setFailedAttempts(nextCount);
    if (nextCount >= AUTH_CONFIG.MAX_LOGIN_ATTEMPTS) {
      const unlockTime = new Date(
        Date.now() + AUTH_CONFIG.LOCKOUT_DURATION_MINUTES * 60 * 1000
  );
      setLockedUntil(unlockTime);
                        setStatusBanner({
              type: 'error',
 text: `Keamanan Aktif: Akun dikunci selama ${AUTH_CONFIG.LOCKOUT_DURATION_MINUTES} menit karena 5x gagal login berturut-turut.`,
                        });
          } else {
                        setStatusBanner({
              type: 'error',
        text: `Percobaan login gagal (${nextCount}/${AUTH_CONFIG.MAX_LOGIN_ATTEMPTS}). Sisa ${
          AUTH_CONFIG.MAX_LOGIN_ATTEMPTS - nextCount
 } percobaan sebelum akun dikunci 15 menit.`,
                        });
        }
};

  const handleSubmit = async (event) => {
    if (event) event.preventDefault();

    if (lockedUntil && new Date() < lockedUntil) {
                        setStatusBanner({
              type: 'error',
 text: 'Akun masih terkunci selama 15 menit sesuai aturan keamanan sistem.',
                        });
          return;
        }

    const validation =
      mode === 'register'
        ? validateRegisterForm({ fullName, identifier, password, wasteBankId })
        : validateLoginForm({ identifier, password });

    if (!validation.isValid) {
      setErrors(validation.errors);
          return;
        }

    setErrors({});
    setIsSubmitting(true);

    // Proses registrasi atau login ke backend Go
    try {
      if (mode === 'register') {
        const res = await fetch('http://localhost:8080/api/v1/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nama_lengkap: fullName.trim(),
            username: identifier.trim(),
            password: password,
            bank_sampah_id: wasteBankId,
            role: selectedRole || 'anggota',
          }),
                        });

        if (res.ok) {
          const resData = await res.json();
                        setFailedAttempts(0);
          const user = resData.data.user;
          const roleMatch =
            DEMO_ROLE_ACCOUNTS.find((a) => a.role === user.role) || activeRoleObj;

          const sessionData = {
            mode: 'register',
            id: user.id,
            memberCode: user.kode_anggota || null,
 bankSampahId: user.bank_sampah_id || wasteBankId,
            role: user.role,
            roleLabel: roleMatch.label,
            fullName: user.nama_lengkap,
            identifier: user.username,
            unitName:
              user.nama_bank_sampah ||
              (user.wilayah_rw ? `Wilayah ${user.wilayah_rw}` : 'Bank Sampah Pilot'),
            sidebarMenus: roleMatch.sidebarPreview,
            token: 'jwt-auth-session',
};

    setIsSubmitting(false);
          navigateToDashboard(sessionData);
          return;
          } else {
    setIsSubmitting(false);
          const errData = await res.json().catch(() => ({}));
                        setStatusBanner({
              type: 'error',
            text: errData.error || 'Pendaftaran gagal. Periksa data yang Anda masukkan.',
                        });
          return;
        }
          } else {
        // Mode Login
        const res = await fetch('http://localhost:8080/api/v1/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: identifier.trim(),
            password: password,
          }),
                        });

        if (res.ok) {
          const resData = await res.json();
                        setFailedAttempts(0);
                        setLockedUntil(null);
          const user = resData.data.user;
          const roleMatch =
            DEMO_ROLE_ACCOUNTS.find((a) => a.role === user.role) || activeRoleObj;

          const sessionData = {
            mode: 'login',
            id: user.id,
            memberCode: user.kode_anggota || null,
 bankSampahId: user.bank_sampah_id || null,
            role: user.role,
            roleLabel: roleMatch.label,
            fullName: user.nama_lengkap,
            identifier: user.username,
            unitName:
              user.nama_bank_sampah ||
              (user.wilayah_rw ? `Wilayah ${user.wilayah_rw}` : 'Bank Sampah Pilot'),
            sidebarMenus: roleMatch.sidebarPreview,
            token: 'jwt-auth-session',
};

    setIsSubmitting(false);
          navigateToDashboard(sessionData);
          return;
          } else {
    setIsSubmitting(false);
          const errData = await res.json().catch(() => ({}));
          if (res.status === 423) {
            setLockedUntil(new Date(Date.now() + 15 * 60 * 1000));
                        setStatusBanner({
              type: 'error',
 text: errData.error || 'Akun dikunci selama 15 menit karena 5 kali gagal login.',
                        });
          } else {
            const nextAttempts = failedAttempts + 1;
            setFailedAttempts(nextAttempts);
                        setStatusBanner({
              type: 'error',
              text: errData.error || 'Autentikasi gagal. Periksa username dan password.',
                        });
        }
          return;
        }
        }
    } catch {
      // Fallback mulus jika server backend offline saat pengujian frontend mandiri
        }

                        setFailedAttempts(0);

    const chosenUnit =
      WASTE_BANK_UNITS.find((u) => u.id === wasteBankId) || WASTE_BANK_UNITS[0];

    const fallbackSession = {
      mode,
      role: activeRoleObj.role,
      roleLabel: activeRoleObj.label,
      fullName: mode === 'register' ? fullName.trim() : activeRoleObj.fullName,
      identifier: identifier.trim(),
      unitName: chosenUnit.name,
      sidebarMenus: activeRoleObj.sidebarPreview,
      token: 'demo-offline-session',
};

    setIsSubmitting(false);
    navigateToDashboard(fallbackSession);
};

  return (
          <div
      className="bk-auth-fullscreen-stage"
                  style={{
              position: 'relative',
          minHeight: '100vh',
        width: '100vw',
        backgroundColor: '#b7e778',
        backgroundImage:
          'linear-gradient(125deg, #9dd75b 0%, #c6f08e 48%, #dff9b4 100%)',
        overflow: 'hidden',
        display: 'grid',
        fontFamily: 'var(--font-inter)',
                  }}
                >
      {/* Seamless Edge-to-Edge Deep Forest Green Studio Floor across entire viewport */}
          <div
        aria-hidden="true"
                  style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '33vh',
          background: 'linear-gradient(180deg, #2d683e 0%, #1e4b2b 100%)',
          borderTop: '3px solid #235431',
          clipPath: 'polygon(0 12%, 100% 0%, 100% 100%, 0% 100%)',
          zIndex: 1,
          pointerEvents: 'none',
                  }}
              />

      {/* Left Side: Full-Height 3D Character Studio Illustration */}
      <div style={{ position: 'relative', zIndex: 3 }}>
        <AuthStudioIllustration
                activeMode={mode}
          selectedRoleLabel={activeRoleObj.label}
          onBackToLanding={onBackToLanding}
              />
    </div>

      {/* Right Side: Floating Pure White Rounded Form Card */}
          <div
                  style={{
              position: 'relative',
          zIndex: 5,
              display: 'flex',
            flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
          padding: 'clamp(18px, 3vw, 42px)',
          minHeight: '100vh',
                  }}
                >
          <div
                  style={{
                    width: '100%',
            maxWidth: 480,
            minHeight: 'min(88vh, 690px)',
                        backgroundColor: '#ffffff',
            borderRadius: 36,
            padding: 'clamp(28px, 3.8vw, 46px) clamp(26px, 4vw, 52px)',
            boxShadow: '0 26px 68px rgba(17, 45, 23, 0.2)',
              display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
                  alignItems: 'center',
                  }}
                >
          {/* 1. Brand Logo Header ("bankami" matching "messimo" badge) */}
          <div
                  style={{
                    width: '100%',
              display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
              position: 'relative',
              marginBottom: 8,
                  }}
                >
          <div
                  style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                gap: 8,
                  }}
                >
              <span
                  style={{
                  width: 24,
                  height: 20,
                    backgroundColor: '#9be15d',
                  borderRadius: '6px 6px 6px 2px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  }}
                >
              <span
                  style={{
                    width: 8,
                    height: 8,
                  borderRadius: '50%',
                        backgroundColor: '#ffffff',
                  }}
              />
              </span>
              <span
                  style={{
                  fontSize: 20,
                    fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: '#1e221d',
                  }}
                >
                bankami
              </span>
    </div>
    </div>

          {/* 2. Main Content: Authenticated Session Preview OR Form */}
          {authenticatedSession ? (
          <div
                  style={{
                    width: '100%',
              textAlign: 'center',
                margin: 'auto 0',
                  }}
                >
          <div
                  style={{
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  backgroundColor: '#ebf7df',
                  color: '#4a931f',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
    </div>

              <h2
                  style={{
                  fontSize: 26,
                    fontWeight: 700,
                        color: '#222522',
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  margin: '0 0 8px',
                  }}
                >
                Mengalihkan ke Dashboard...
              </h2>

              <p
                  style={{
                    fontSize: 13,
                  color: '#5c615b',
                  margin: '0 0 16px',
                  }}
                >
                Masuk sebagai <strong>{authenticatedSession.fullName}</strong> (
                {authenticatedSession.roleLabel}) • {authenticatedSession.unitName}
              </p>

              {/* Pratinjau Sidebar Role sesuai FITUR.md */}
          <div
                  style={{
                  backgroundColor: '#f7faf4',
                  border: '1px solid #dfead5',
                  borderRadius: 20,
                  padding: 16,
                  textAlign: 'left',
                  marginBottom: 18,
                  }}
                >
          <div
                  style={{
                  fontSize: 11,
                    fontWeight: 700,
                    color: '#518c28',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    marginBottom: 10,
                  }}
                >
                  Akses Menu Sidebar ({authenticatedSession.roleLabel})
    </div>
                <div style={{ display: 'grid', gap: 7 }}>
                  {authenticatedSession.sidebarMenus.map((item) => (
          <div
                      key={item}
                  style={{
                        backgroundColor: '#ffffff',
                        padding: '8px 12px',
                        borderRadius: 12,
                    fontSize: 12.5,
                    fontWeight: 600,
                        color: '#222522',
                        border: '1px solid #e9efe3',
                  }}
                >
                      {item}
    </div>
                      ))}
    </div>
    </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <button
                  type="button"
                      onClick={() => {
                    const sessionToPass = { ...authenticatedSession };
                    setAuthenticatedSession(null);
                    navigateToDashboard(sessionToPass);
                  }}
                  style={{
                    width: '100%',
                        height: 46,
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: '#9be15d',
                    color: '#1e241b',
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Masuk Sekarang &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => setAuthenticatedSession(null)}
                  style={{
                    width: '100%',
                    height: 40,
                    borderRadius: 9999,
                    border: '1px solid #dce2d9',
                        backgroundColor: '#ffffff',
                    color: '#4b504a',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Ganti Akun / Role Lain
                </button>
    </div>
    </div>
            ) : (
            <div style={{ width: '100%', maxWidth: 340 }}>
              {/* Stacked Display Title matching "Create account" */}
              <h1
                  style={{
                  fontSize: 'clamp(32px, 3.4vw, 40px)',
                    fontWeight: 700,
                  color: '#262925',
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
              textAlign: 'center',
                  margin: '4px 0 22px',
                  }}
                >
            {mode === 'register' ? (
              <>
                    Create
                    <br />
                    account
              </>
            ) : (
              <>
                    Welcome
                    <br />
                    back
              </>
            )}
              </h1>

              {/* Status / Lockout Feedback Alert */}
              {statusBanner && (
          <div
                  role="status"
                  style={{
                    backgroundColor:
                      statusBanner.type === 'error'
                        ? '#fdf2f2'
                        : statusBanner.type === 'success'
                        ? '#eef9e5'
                        : '#f5f8f2',
                    border:
                      statusBanner.type === 'error'
                        ? '1px solid #f5c6c6'
                        : '1px solid #cfe8b7',
                    color:
                      statusBanner.type === 'error' ? '#a92c28' : '#2b5416',
                    borderRadius: 14,
                    padding: '9px 13px',
                        fontSize: 11.5,
              fontWeight: 500,
                    marginBottom: 14,
                    lineHeight: 1.4,
                  }}
                >
                  {statusBanner.text}
    </div>
            )}

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate>
 {/* Professional Dropdown di Mode Login: Akses Peran Akun */}
              {mode === 'login' && (
 <AuthDropdown
 id="auth-login-role"
 value={selectedRole}
 onChange={(val) => {
 setSelectedRole(val);
 const acc = DEMO_ROLE_ACCOUNTS.find((a) => a.role === val);
 if (acc) {
 handleSelectQuickRole(acc);
        }
                  }}
 options={[
 {
 id: 'anggota',
 name: 'Warga / Nasabah (Bu Sari)',
 description: 'sari.warga@bankami.id • Pos RW 04',
 badge: 'Warga',
        },
 {
 id: 'pengurus',
 name: 'Pengurus Pos (Pak Dedi)',
 description: 'dedi.pengurus@bankami.id • Pos RW 04',
 badge: 'Pengurus',
        },
 {
 id: 'koordinator',
 name: 'Koordinator RT/RW (Pak Hadi)',
 description: 'hadi.rw04@bankami.id • Wilayah RW 04',
 badge: 'RT / RW',
        },
 {
 id: 'superadmin',
 name: 'Admin Kelurahan (Tim Sukamaju)',
 description: 'admin@bankami.id • Sukamaju Central',
 badge: 'Admin',
        },
 ]}
 iconType="role"
 placeholder="Pilih Peran Akun Masuk"
                  disabled={Boolean(lockedUntil)}
              />
            )}

                {mode === 'register' && (
                <AuthInputField
                    id="auth-fullname"
                    name="fullName"
                  type="text"
 placeholder="Nama lengkap pendaftar"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    error={errors.fullName}
                    autoComplete="name"
                  disabled={Boolean(lockedUntil)}
              />
            )}

                <AuthInputField
                  id="auth-identifier"
                  name="identifier"
                  type="text"
                  placeholder="Email address / username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  error={errors.identifier}
                  autoComplete="username"
                  disabled={Boolean(lockedUntil)}
              />

 {/* Professional Dropdowns di Mode Register: Peran & Pos Bank Sampah */}
                {mode === 'register' && (
              <>
 <AuthDropdown
 id="auth-register-role"
 value={selectedRole}
 onChange={(val) => setSelectedRole(val)}
 options={[
 {
 id: 'anggota',
 name: 'Warga / Nasabah Setoran',
 description: 'Menyetor sampah pilah dari rumah & kelola saldo',
 badge: 'Warga',
        },
 {
 id: 'pengurus',
 name: 'Pengurus Pos RW',
 description: 'Memverifikasi timbangan fisik & input setoran pos',
 badge: 'Pengurus',
        },
 {
 id: 'koordinator',
 name: 'Koordinator RT / RW',
 description: 'Pemantauan agregat wilayah & rekapitulasi data',
 badge: 'RT / RW',
        },
 {
 id: 'superadmin',
 name: 'Admin / Pengelola Kelurahan',
 description: 'Otorisasi koreksi saldo 2-orang & audit sistem',
 badge: 'Admin',
        },
 ]}
 iconType="role"
 placeholder="Pilih Peran Akun"
                  disabled={Boolean(lockedUntil)}
              />

 <AuthDropdown
                      id="auth-wastebank"
                      value={wasteBankId}
 onChange={(val) => setWasteBankId(val)}
 options={WASTE_BANK_UNITS.map((unit) => ({
 id: unit.id,
 name: unit.name,
 description: `${unit.kelurahan} • ${unit.schedule}`,
 badge: unit.id === 'pos-rw-04' ? 'Pos Utama' : 'Pos Satelit',
 }))}
 iconType="bank"
 placeholder="Pilih Pos Bank Sampah"
                  disabled={Boolean(lockedUntil)}
              />
              </>
            )}

                <AuthInputField
                  id="auth-password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                  autoComplete={
                    mode === 'register' ? 'new-password' : 'current-password'
        }
                  disabled={Boolean(lockedUntil)}
              />

                {/* Primary Lime-Green Pill Submit Button */}
                <button
                  type="submit"
                  disabled={Boolean(lockedUntil) || isSubmitting}
                  style={{
                    width: '100%',
                    height: 48,
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor:
                      lockedUntil || isSubmitting ? '#c5d6b8' : '#9be15d',
                    color: '#1e241b',
                    fontSize: 14.5,
                    fontWeight: 700,
                    marginTop: 4,
                    cursor:
                      lockedUntil || isSubmitting ? 'not-allowed' : 'pointer',
                    transition:
                      'background-color 150ms ease, transform 120ms ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!lockedUntil && !isSubmitting) {
                      e.currentTarget.style.backgroundColor = '#8ed462';
        }
                  }}
                  onMouseLeave={(e) => {
                    if (!lockedUntil && !isSubmitting) {
                      e.currentTarget.style.backgroundColor = '#9be15d';
        }
                  }}
                >
                  {isSubmitting
                    ? 'Mengalihkan ke Dashboard...'
                    : mode === 'register'
                    ? 'Create account'
                    : selectedRole
                    ? `Masuk sebagai ${activeRoleObj.label} →`
                    : 'Log in'}
                </button>
              </form>

              {/* Quick Social & 4-Role Selector */}
              <AuthSocialAndRoleButtons
                activeMode={mode}
                selectedRole={selectedRole}
                onSelectQuickRole={handleSelectQuickRole}
                onQuickProviderClick={handleQuickProviderClick}
              />

 {/* Security Lockout Test Helper */}
              {mode === 'login' && (
                <div style={{ textAlign: 'center', marginBottom: 10 }}>
                  {lockedUntil ? (
                <button
                  type="button"
                      onClick={() => {
                        setLockedUntil(null);
                        setFailedAttempts(0);
                        setStatusBanner({
                          type: 'info',
 text: 'Simulasi kunci akun 15 menit telah direset.',
                        });
                  }}
                  style={{
                    border: 'none',
                    background: 'transparent',
                        color: '#5ea832',
                        fontSize: 11.5,
                    fontWeight: 600,
                        textDecoration: 'underline',
                  }}
                >
 Reset Simulasi Kunci 15 Menit
                </button>
            ) : (
                <button
                  type="button"
                      onClick={handleSimulateFailedLogin}
                  style={{
                    border: 'none',
                    background: 'transparent',
                        color: '#7c827a',
                  fontSize: 11,
                        textDecoration: 'underline',
                  }}
                >
 Uji gagal login ({failedAttempts}/5 sebelum kunci 15 mnt)
                </button>
            )}
    </div>
            )}

              {/* Terms & Privacy Policy Text matching reference */}
              <p
                  style={{
                  fontSize: 11,
                  color: '#6e736c',
              textAlign: 'center',
                  lineHeight: 1.45,
                  margin: '0 0 12px',
                  }}
                >
                Dengan melanjutkan, Anda menyetujui{' '}
                <a
                  href="#ketentuan"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    color: '#6AB836',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Terms of Services
                </a>{' '}
                dan{' '}
                <a
                  href="#privasi"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    color: '#6AB836',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Privacy Policy (Retensi 90 Hari)
                </a>
                .
              </p>
    </div>
            )}

          {/* 3. Footer Switch Mode ("Have an account? Log in") */}
          <div
                  style={{
                    fontSize: 12.5,
              color: '#343833',
              fontWeight: 500,
              textAlign: 'center',
              paddingTop: 4,
                  }}
                >
            {mode === 'register' ? (
              <>
                Have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#6AB836',
                    fontWeight: 700,
                    padding: 0,
                    fontSize: 12.5,
                  }}
                >
                  Log in
                </button>
              </>
            ) : (
              <>
                Belum punya akun warga?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#6AB836',
                    fontWeight: 700,
                    padding: 0,
                    fontSize: 12.5,
                  }}
                >
                  Create account
                </button>
              </>
            )}
    </div>
    </div>
    </div>

      {/* Responsive CSS Layout for Full-Screen Split Stage */}
      <style>{`
          .bk-auth-fullscreen-stage {
          grid-template-columns: 1fr;
        }
        @media (min-width: 960px) {
          .bk-auth-fullscreen-stage {
            grid-template-columns: 1.08fr 0.92fr;
        }
        }
      `}</style>
    </div>
  );
};

export default AuthPage;

import React from 'react';

/**
 * FloworaIcons - Custom Vector SVG Library & Persona Portraits
 * 100% Bebas Emoji Generik (Anti-Slop Compliant, High Craft UI/UX)
 */

export const SproutLogoIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="12" fill="url(#sproutGrad)" />
    <path
      d="M20 31V18M20 18C20 13.5 24.5 10 29.5 10C29.5 15 26 19.5 20 19.5M20 21C20 17 16 14 11.5 14C11.5 18.5 15 22 20 22"
      stroke="#ffffff"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="sproutGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#42b86b" />
        <stop offset="1" stopColor="#1e6b3a" />
      </linearGradient>
    </defs>
  </svg>
);

export const NavIcon = ({ name }) => {
  switch (name) {
    case 'home':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'tasks':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="4" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="4" rx="3" />
          <line x1="16" x2="16" y1="2" y2="6" />
          <line x1="8" x2="8" y1="2" y2="6" />
          <line x1="3" x2="21" y1="10" y2="10" />
        </svg>
      );
    case 'team':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'projects':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
        </svg>
      );
    case 'documents':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" x2="8" y1="13" y2="13" />
          <line x1="16" x2="8" y1="17" y2="17" />
        </svg>
      );
    case 'goals':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'reports':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" x2="18" y1="20" y2="10" />
          <line x1="12" x2="12" y1="20" y2="4" />
          <line x1="6" x2="6" y1="20" y2="14" />
        </svg>
      );
    case 'settings':
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
};

export const HeroPersonaPortrait = ({ role = 'anggota' }) => {
  const palette = {
    anggota: { shirt: '#2b6e44', hair: '#2a1d17', skin: '#f5cba7', accent: '#7bc96f' },
    pengurus: { shirt: '#1e5233', hair: '#22252a', skin: '#eeb993', accent: '#f59e0b' },
    koordinator: { shirt: '#254e6b', hair: '#31353b', skin: '#ecc19c', accent: '#38bdf8' },
    superadmin: { shirt: '#1f2937', hair: '#18181b', skin: '#f3c6a2', accent: '#10b981' },
  }[role] || { shirt: '#2b6e44', hair: '#2a1d17', skin: '#f5cba7', accent: '#7bc96f' };

  return (
    <svg width="132" height="132" viewBox="0 0 140 140" fill="none">
      {/* Soft Halo Backdrop */}
      <circle cx="70" cy="76" r="54" fill="#ffffff" fillOpacity="0.65" />
      <circle cx="70" cy="76" r="46" fill={palette.accent} fillOpacity="0.2" />
      {/* Shoulders & Cardigan/Blazer */}
      <path d="M24 140C24 111 43 96 70 96C97 96 116 111 116 140H24Z" fill={palette.shirt} />
      <path d="M54 96L70 124L86 96H54Z" fill="#ffffff" />
      {/* Neck & Head */}
      <rect x="61" y="76" width="18" height="24" rx="8" fill={palette.skin} />
      <circle cx="70" cy="56" r="24" fill={palette.skin} />
      {/* Hair */}
      {role === 'anggota' ? (
        <path
          d="M44 62C44 38 55 28 70 28C85 28 96 38 96 62C96 75 91 88 86 92C86 74 82 54 70 48C58 54 54 74 54 92C49 88 44 75 44 62Z"
          fill={palette.hair}
        />
      ) : (
        <path
          d="M46 54C46 36 56 28 70 28C84 28 94 36 94 54C90 44 82 40 70 40C58 40 50 44 46 54Z"
          fill={palette.hair}
        />
      )}
      {/* Eyes & Warm Smile */}
      <circle cx="62" cy="56" r="2.3" fill="#1f2937" />
      <circle cx="78" cy="56" r="2.3" fill="#1f2937" />
      <path d="M63 65C65.5 68 74.5 68 77 65" stroke="#b96b49" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tablet / Clipboard in hand */}
      <rect x="76" y="106" width="32" height="36" rx="5" transform="rotate(-10 76 106)" fill="#cbd5e1" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
};

export const SunCloudWeatherSvg = () => (
  <svg width="42" height="36" viewBox="0 0 48 40" fill="none">
    <circle cx="18" cy="17" r="10" fill="url(#sunGrad)" />
    <path
      d="M18 3V5M18 29V31M6 17H4M32 17H30M9.5 8.5L8 7M28 27L26.5 25.5M26.5 8.5L28 7M8 27L9.5 25.5"
      stroke="#f59e0b"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M22 33H37C40.866 33 44 29.866 44 26C44 22.35 41.2 19.35 37.65 19.03C36.65 14.45 32.58 11 27.7 11C22.07 11 17.5 15.57 17.5 21.2C17.5 21.45 17.52 21.7 17.55 21.95C15.02 22.6 13.15 24.9 13.15 27.65C13.15 30.6 15.55 33 18.5 33H22Z"
      fill="url(#cloudGrad)"
    />
    <defs>
      <linearGradient id="sunGrad" x1="8" y1="7" x2="28" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fde047" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="cloudGrad" x1="14" y1="12" x2="42" y2="33" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#bae6fd" />
      </linearGradient>
    </defs>
  </svg>
);

export const RobotAssistantSvg = () => (
  <svg width="78" height="72" viewBox="0 0 88 80" fill="none">
    {/* Outer Glow */}
    <circle cx="46" cy="42" r="34" fill="#38bdf8" fillOpacity="0.14" />
    {/* Antenna */}
    <line x1="46" y1="8" x2="46" y2="17" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
    <circle cx="46" cy="7" r="4" fill="#60a5fa" />
    {/* Head Shell */}
    <rect x="20" y="17" width="52" height="40" rx="18" fill="url(#botShell)" stroke="#e0f2fe" strokeWidth="1.5" />
    {/* Ears */}
    <rect x="14" y="30" width="6" height="14" rx="3" fill="#60a5fa" />
    <rect x="72" y="30" width="6" height="14" rx="3" fill="#60a5fa" />
    {/* Visor Screen */}
    <rect x="27" y="24" width="38" height="24" rx="11" fill="#0f172a" />
    {/* Glowing Cyan Eyes */}
    <circle cx="38" cy="35" r="4.2" fill="#38bdf8" />
    <circle cx="36.8" cy="33.8" r="1.3" fill="#ffffff" />
    <circle cx="54" cy="35" r="4.2" fill="#38bdf8" />
    <circle cx="52.8" cy="33.8" r="1.3" fill="#ffffff" />
    {/* Smile */}
    <path d="M43 41C44.5 42.6 47.5 42.6 49 41" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    {/* Floating Body */}
    <path d="M31 61C31 58 37 57 46 57C55 57 61 58 61 61V69C61 73 54 76 46 76C38 76 31 73 31 69V61Z" fill="url(#botShell)" />
    <defs>
      <linearGradient id="botShell" x1="20" y1="17" x2="72" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#bfdbfe" />
      </linearGradient>
    </defs>
  </svg>
);

export const AvatarCircle = ({ initials = 'BS', bg = '#277947', size = 28 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: bg,
      color: '#ffffff',
      fontSize: Math.round(size * 0.39),
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #ffffff',
      boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      flexShrink: 0,
    }}
  >
    {initials}
  </div>
);

export const BotanicalLeafArtSvg = () => (
  <svg width="96" height="96" viewBox="0 0 110 110" fill="none">
    <path
      d="M85 105C85 68 65 40 35 20"
      stroke="#23633b"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M58 46C48 30 58 14 75 12C77 28 69 42 58 46Z"
      fill="#2d824e"
    />
    <path
      d="M72 68C64 52 76 36 94 36C94 52 84 65 72 68Z"
      fill="#1e5c36"
    />
    <path
      d="M52 62C36 56 26 68 28 84C42 82 50 72 52 62Z"
      fill="#48a868"
    />
    <path
      d="M68 86C52 80 42 92 44 106C58 104 66 96 68 86Z"
      fill="#277344"
    />
  </svg>
);

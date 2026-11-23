import React from 'react';

/**
 * AuthStudioIllustration
 * Ilustrasi ruang kerja 3D full-bleed tanpa garis batas kotak (seamless wall & floor)
 */
const AuthStudioIllustration = ({
  activeMode = 'register',
  selectedRoleLabel = 'Warga',
  onBackToLanding,
}) => {
  return (
    <div
      className="bk-auth-stage-left"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Top Bar Inside Left Studio Stage: Back Button & Live Pilot Status Pill */}
      <div
        style={{
          position: 'relative',
          zIndex: 6,
          padding: '28px 36px 0',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={onBackToLanding}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#ffffff',
            color: '#1e241b',
            border: 'none',
            borderRadius: 9999,
            padding: '9px 18px',
            fontSize: 13.5,
            fontWeight: 600,
            boxShadow: '0 8px 22px rgba(27, 67, 35, 0.12)',
            transition: 'transform 140ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <span>←</span>
          <span>Kembali ke Beranda</span>
        </button>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.78)',
            backdropFilter: 'blur(8px)',
            color: '#1e241b',
            padding: '8px 16px',
            borderRadius: 9999,
            fontSize: 12.5,
            fontWeight: 600,
            letterSpacing: '-0.01em',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#5ec227',
              boxShadow: '0 0 0 3px rgba(94, 194, 39, 0.25)',
            }}
          />
          Bankami Pilot V1 •{' '}
          {activeMode === 'register'
            ? 'Registrasi Warga'
            : `Akses ${selectedRoleLabel}`}
        </span>
      </div>

      {/* 3D Studio Character & Props (Transparent SVG sitting seamlessly on the full-width floor) */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          width: '100%',
          flex: 1,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: '2vh',
        }}
      >
        <svg
          viewBox="0 0 720 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: '100%',
            maxWidth: 780,
            height: 'auto',
            maxHeight: '82vh',
            display: 'block',
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id="sweaterGrad" x1="250" y1="190" x2="365" y2="310" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A6ED5B" />
              <stop offset="55%" stopColor="#80D438" />
              <stop offset="100%" stopColor="#5AA91E" />
            </linearGradient>

            <linearGradient id="skinGrad" x1="275" y1="115" x2="330" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAD6C0" />
              <stop offset="100%" stopColor="#E6B295" />
            </linearGradient>

            <linearGradient id="hairGrad" x1="270" y1="95" x2="330" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#593B2B" />
              <stop offset="100%" stopColor="#3B2418" />
            </linearGradient>

            <linearGradient id="pantsGrad" x1="250" y1="315" x2="340" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2E5BB2" />
              <stop offset="100%" stopColor="#1C3C82" />
            </linearGradient>

            <linearGradient id="shoeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7238EB" />
              <stop offset="100%" stopColor="#4F1EC4" />
            </linearGradient>

            <linearGradient id="laptopGrad" x1="150" y1="210" x2="290" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D6DAD5" />
              <stop offset="50%" stopColor="#AEB4AD" />
              <stop offset="100%" stopColor="#888E87" />
            </linearGradient>

            <linearGradient id="tableTopGrad" x1="90" y1="285" x2="430" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2D6940" />
              <stop offset="100%" stopColor="#1D4B2B" />
            </linearGradient>

            <linearGradient id="leafGrad1" x1="560" y1="200" x2="560" y2="405" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7BA484" />
              <stop offset="100%" stopColor="#44694D" />
            </linearGradient>

            <linearGradient id="leafGrad2" x1="585" y1="220" x2="585" y2="405" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5F8B69" />
              <stop offset="100%" stopColor="#34563C" />
            </linearGradient>

            <linearGradient id="potGrad" x1="530" y1="385" x2="615" y2="475" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D5D7DA" />
              <stop offset="55%" stopColor="#B8BBC0" />
              <stop offset="100%" stopColor="#9599A0" />
            </linearGradient>

            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#13321B" floodOpacity="0.32" />
            </filter>

            <filter id="clockShadow" x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="-4" dy="6" stdDeviation="6" floodColor="#295218" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Floor ambient shadows */}
          <ellipse cx="285" cy="472" rx="195" ry="30" fill="#112E1A" opacity="0.52" />
          <ellipse cx="572" cy="462" rx="54" ry="15" fill="#112E1A" opacity="0.48" />

          {/* ==================== WALL CLOCK ==================== */}
          <g filter="url(#clockShadow)" transform="translate(410, 56)">
            <circle cx="30" cy="30" r="29" fill="#2A2E2B" />
            <circle cx="30" cy="30" r="24" fill="#F7F8F6" />
            <line x1="30" y1="9" x2="30" y2="12" stroke="#8C918D" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="51" y1="30" x2="48" y2="30" stroke="#8C918D" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="30" y1="51" x2="30" y2="48" stroke="#8C918D" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="9" y1="30" x2="12" y2="30" stroke="#8C918D" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="30" y1="30" x2="23" y2="17" stroke="#222623" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="30" y1="30" x2="37" y2="13" stroke="#222623" strokeWidth="2" strokeLinecap="round" />
            <circle cx="30" cy="30" r="2.6" fill="#222623" />
          </g>

          {/* ==================== LEFT WHITE CABINET & CACTUS ==================== */}
          <g transform="translate(14, 218)">
            <ellipse cx="42" cy="-6" rx="14" ry="4" fill="#B8BCC0" />
            <path d="M28 -6 L32 16 L52 16 L56 -6 Z" fill="#D5D8DC" />
            <path d="M42 -6 C42 -28 42 -42 42 -42" stroke="#5E8F72" strokeWidth="10" strokeLinecap="round" />
            <path d="M42 -18 C30 -18 28 -26 28 -33" stroke="#6EA384" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M42 -24 C53 -24 55 -30 55 -37" stroke="#4C7A5F" strokeWidth="7" strokeLinecap="round" fill="none" />
            <rect x="0" y="14" width="90" height="175" rx="8" fill="#F4F6F4" />
            <rect x="76" y="14" width="14" height="175" rx="4" fill="#DCE0DC" />
            <line x1="8" y1="56" x2="70" y2="56" stroke="#E1E5E1" strokeWidth="2" />
            <line x1="8" y1="98" x2="70" y2="98" stroke="#E1E5E1" strokeWidth="2" />
            <line x1="8" y1="140" x2="70" y2="140" stroke="#E1E5E1" strokeWidth="2" />
          </g>

          {/* ==================== OFFICE CHAIR (BEHIND CHARACTER) ==================== */}
          <g>
            <line x1="336" y1="375" x2="336" y2="436" stroke="#303431" strokeWidth="10" strokeLinecap="round" />
            <line x1="336" y1="432" x2="290" y2="446" stroke="#7A7F7B" strokeWidth="6" strokeLinecap="round" />
            <line x1="336" y1="432" x2="382" y2="446" stroke="#7A7F7B" strokeWidth="6" strokeLinecap="round" />
            <line x1="336" y1="432" x2="352" y2="456" stroke="#5A5F5B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="288" cy="452" r="8" fill="#1E221F" />
            <circle cx="384" cy="452" r="8" fill="#1E221F" />
            <circle cx="353" cy="462" r="8" fill="#1E221F" />
            <rect x="298" y="208" width="118" height="145" rx="42" fill="#8C8994" />
            <rect x="308" y="214" width="102" height="135" rx="38" fill="#A4A1AD" />
            <rect x="260" y="342" width="136" height="24" rx="12" fill="#7D7A85" />
          </g>

          {/* ==================== CHARACTER LEGS & PURPLE SNEAKERS ==================== */}
          <g>
            <path d="M260 335 C248 355 250 395 251 435" stroke="url(#pantsGrad)" strokeWidth="36" strokeLinecap="round" />
            <path d="M322 335 C324 358 324 398 324 440" stroke="url(#pantsGrad)" strokeWidth="36" strokeLinecap="round" />

            {/* Left Purple Sneaker */}
            <g transform="translate(212, 428)">
              <rect x="24" y="-8" width="22" height="14" rx="4" fill="#D5D9E0" />
              <path d="M4 22 C4 9 18 4 36 4 L52 4 C58 4 62 11 62 22 L62 28 C62 32 58 35 50 35 L12 35 C6 35 4 30 4 22 Z" fill="url(#shoeGrad)" />
              <rect x="3" y="28" width="60" height="8" rx="4" fill="#F7F9F7" />
              <line x1="20" y1="12" x2="34" y2="12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="17" y1="17" x2="32" y2="17" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="15" y1="22" x2="30" y2="22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Right Purple Sneaker */}
            <g transform="translate(292, 436)">
              <rect x="18" y="-8" width="22" height="14" rx="4" fill="#D5D9E0" />
              <path d="M4 24 C4 10 16 4 32 4 L48 4 C56 4 60 12 60 24 L60 30 C60 34 55 37 48 37 L12 37 C6 37 4 32 4 24 Z" fill="url(#shoeGrad)" />
              <rect x="3" y="30" width="58" height="8" rx="4" fill="#F7F9F7" />
              <line x1="21" y1="13" x2="37" y2="13" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="20" y1="18" x2="36" y2="18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="19" y1="23" x2="35" y2="23" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* ==================== CHARACTER TORSO & HEAD ==================== */}
          <g filter="url(#softShadow)">
            <path d="M256 202 C256 186 276 176 310 176 C346 176 370 188 374 212 L380 292 C381 306 368 315 350 315 L268 315 C254 315 248 302 250 286 Z" fill="url(#sweaterGrad)" />
            <path d="M288 174 C296 188 328 188 336 174 L330 166 L294 166 Z" fill="#6236CC" />
            <path d="M264 196 C242 215 238 248 248 270" stroke="#7AD032" strokeWidth="26" strokeLinecap="round" fill="none" />
            <rect x="298" y="154" width="28" height="24" rx="10" fill="#E3AE91" />
            <rect x="278" y="92" width="66" height="76" rx="30" fill="url(#skinGrad)" />
            <circle cx="278" cy="132" r="8" fill="#E6B295" />
            <circle cx="344" cy="132" r="8" fill="#E6B295" />
            <path d="M276 122 C272 96 288 78 314 80 C328 76 348 86 348 108 C348 116 345 124 342 128 C340 110 330 102 310 104 C290 106 282 112 276 122 Z" fill="url(#hairGrad)" />
            <path d="M282 92 C294 82 320 80 334 92" stroke="#6E4B38" strokeWidth="6" strokeLinecap="round" />
            <path d="M287 116 Q295 112 302 116" stroke="#4A2E1B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M314 116 Q322 112 329 116" stroke="#4A2E1B" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="295" cy="125" r="3.2" fill="#231F20" />
            <circle cx="321" cy="125" r="3.2" fill="#231F20" />
            <circle cx="296" cy="124" r="1" fill="#FFFFFF" />
            <circle cx="322" cy="124" r="1" fill="#FFFFFF" />
            <rect x="283" y="118" width="23" height="15" rx="5" stroke="#2B2E2B" strokeWidth="2.2" fill="rgba(255,255,255,0.18)" />
            <rect x="310" y="118" width="23" height="15" rx="5" stroke="#2B2E2B" strokeWidth="2.2" fill="rgba(255,255,255,0.18)" />
            <line x1="306" y1="124" x2="310" y2="124" stroke="#2B2E2B" strokeWidth="2.2" />
            <line x1="333" y1="123" x2="343" y2="126" stroke="#2B2E2B" strokeWidth="2" />
            <path d="M307 125 L304 138 Q308 142 312 138" fill="#DFA585" />
            <path d="M280 136 C280 158 292 170 310 170 C328 170 340 158 340 136 C334 142 328 140 322 138 C314 136 304 136 296 138 C290 140 284 142 280 136 Z" fill="#4A2E1E" />
            <path d="M297 145 Q309 155 321 145 Z" fill="#FFFFFF" />
            <path d="M362 202 C382 228 376 264 326 274" stroke="url(#sweaterGrad)" strokeWidth="28" strokeLinecap="round" fill="none" />
            <ellipse cx="310" cy="275" rx="14" ry="8" fill="#F4C8AE" />
          </g>

          {/* ==================== GREEN WORK DESK & WHITE LEGS ==================== */}
          <g>
            <line x1="150" y1="305" x2="130" y2="485" stroke="#DCE0DC" strokeWidth="11" strokeLinecap="round" />
            <line x1="402" y1="305" x2="417" y2="475" stroke="#DCE0DC" strokeWidth="11" strokeLinecap="round" />
            <line x1="118" y1="312" x2="94" y2="515" stroke="#F5F7F5" strokeWidth="13" strokeLinecap="round" />
            <circle cx="93" cy="517" r="7.5" fill="#FFFFFF" />
            <line x1="348" y1="334" x2="361" y2="538" stroke="#F5F7F5" strokeWidth="13" strokeLinecap="round" />
            <circle cx="361" cy="540" r="7.5" fill="#FFFFFF" />

            <path d="M84 292 L298 268 C312 266 328 268 342 272 L454 300 C466 303 468 314 454 318 L258 344 C242 346 224 345 210 341 L82 308 C72 305 72 294 84 292 Z" fill="#194225" />
            <path d="M84 284 L298 260 C312 258 328 260 342 264 L454 292 C466 295 468 304 454 308 L258 334 C242 336 224 335 210 331 L82 298 C72 295 72 286 84 284 Z" fill="url(#tableTopGrad)" stroke="#3B7D50" strokeWidth="1.5" />

            <polygon points="88,292 141,285 158,300 102,307" fill="#F7F8F6" />
            <line x1="110" y1="296" x2="138" y2="292" stroke="#E5B822" strokeWidth="3.5" strokeLinecap="round" />

            <g filter="url(#softShadow)">
              <polygon points="201,286 298,274 322,286 224,300" fill="#9CA29B" />
              <path d="M160 212 C159 206 164 202 170 203 L264 212 C270 213 274 217 275 223 L282 288 L172 276 Z" fill="url(#laptopGrad)" stroke="#E2E6E1" strokeWidth="1.5" />
              <circle cx="221" cy="244" r="7" fill="#6F756E" />
            </g>

            <polygon points="280,298 312,292 322,299 290,305" fill="#232724" stroke="#9EA49F" strokeWidth="1.2" />
            <rect x="253" y="298" width="14" height="17" rx="5" fill="#1F2320" />

            <g transform="translate(338, 272)">
              <path d="M14 -6 Q10 -16 16 -24 Q22 -32 16 -40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M22 -2 Q26 -12 20 -20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.3" />
              <path d="M28 8 C36 8 36 22 28 22" stroke="#4D27B8" strokeWidth="4" fill="none" />
              <rect x="4" y="2" width="25" height="26" rx="5" fill="#5D32D1" />
              <ellipse cx="16.5" cy="3" rx="12.5" ry="3.5" fill="#7D56E8" />
            </g>
          </g>

          {/* ==================== RIGHT SNAKE PLANT IN GEOMETRIC POT ==================== */}
          <g filter="url(#softShadow)">
            <path d="M552 386 C538 325 544 255 556 194 C564 250 572 325 566 386 Z" fill="url(#leafGrad1)" />
            <path d="M568 388 C564 310 574 230 584 166 C596 230 602 310 588 388 Z" fill="url(#leafGrad2)" />
            <path d="M582 388 C592 332 606 276 614 234 C618 285 608 342 596 388 Z" fill="url(#leafGrad1)" />
            <path d="M546 386 C530 345 528 300 534 265 C544 302 552 346 556 386 Z" fill="#6A9674" />
            <polygon points="528,376 616,376 608,454 536,454" fill="url(#potGrad)" />
            <polygon points="528,376 554,376 558,454 536,454" fill="#E3E5E8" opacity="0.7" />
            <polygon points="590,376 616,376 608,454 586,454" fill="#8C9098" opacity="0.6" />
            <ellipse cx="572" cy="376" rx="44" ry="7" fill="#787C82" />
          </g>
        </svg>
      </div>

      {/* Bottom Subtle Caption */}
      <div
        style={{
          position: 'relative',
          zIndex: 6,
          padding: '0 36px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'rgba(255, 255, 255, 0.88)',
          fontSize: 12.5,
          fontWeight: 500,
        }}
      >
        <span>Ledger Append-Only • Verifikasi Timbangan Pos RW</span>
        <span>SIPSN 2025 Pilot</span>
      </div>
    </div>
  );
};

export default AuthStudioIllustration;

import React, { useState, useRef, useEffect } from 'react';
import { Camera, Search, Check, ChevronDown, ShieldCheck, AlertTriangle, Copy, Scale } from 'lucide-react';

/**
 * StaffVisuals.jsx - Komponen Visual Operasional, Enterprise Dropdown, Toggle Switch,
 * & Studio Pemeriksaan Bukti Foto Warga (100% Tailwind CSS & Palet Buku Kas Hijau).
 * Bebas dari class .stf-* yang sudah dihapus.
 */

export const QuickActionSvgIcon = ({ type }) => {
  switch (type) {
    case 'queue':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18" />
          <path d="M5 8h14" />
          <path d="M3 14l2-6 2 6a2 2 0 0 1-4 0Z" />
          <path d="M17 14l2-6 2 6a2 2 0 0 1-4 0Z" />
        </svg>
      );
    case 'manual':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'history':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'correction':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'members':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'report':
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
  }
};

/**
 * MaterialCategoryIcon - Ikon Vektor Spesifik untuk 4 Kategori Material Sampah Terpilah
 */
export const MaterialCategoryIcon = ({ code, color = '#26541a' }) => {
  const c = (code || '').toUpperCase();
  if (c.includes('PAP') || c.includes('KERTAS')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    );
  }
  if (c.includes('MET') || c.includes('KALENG')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    );
  }
  if (c.includes('GLS') || c.includes('KACA')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2h4" />
        <path d="M10 2v4.5L7 10.5V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.5l-3-4V2" />
        <path d="M7 15h10" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2h6v3H9z" />
      <path d="M8 8.5 9.5 5h5L16 8.5V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </svg>
  );
};

/**
 * EnterpriseDropdown - Custom Select Dropdown 100% Tailwind CSS
 */
export const EnterpriseDropdown = ({
  value,
  onChange,
  options = [],
  placeholder = 'Pilih opsi...',
  searchable = false,
  searchPlaceholder = 'Ketik untuk mencari...',
  headerLabel = '',
  compact = false,
  alignRight = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption =
    options.find((opt) => opt.value === value) ||
    options.find((opt) => String(opt.value).includes(String(value))) ||
    options[0];

  const filteredOptions = query.trim()
    ? options.filter((opt) => {
      const hay = `${opt.label || ''} ${opt.sublabel || ''} ${opt.badge || ''} ${opt.code || ''}`.toLowerCase();
      return hay.includes(query.trim().toLowerCase());
    })
    : options;

  const showSearch = searchable || options.length > 5;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen) setQuery('');
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-2.5 text-left rounded-xl border transition-all cursor-pointer ${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
          } ${isOpen
            ? 'bg-white border-[#26541a] ring-1 ring-[#26541a] shadow-xs'
            : 'bg-[#faf8f2] hover:bg-white border-[#d8d2c3] hover:border-[#26541a]'
          }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {selectedOption?.avatarText && (
            <span
              className="w-7 h-7 rounded-lg text-white text-[11px] font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: selectedOption.avatarBg || '#26541a' }}
            >
              {selectedOption.avatarText}
            </span>
          )}
          {selectedOption?.dotColor && !selectedOption?.avatarText && (
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: selectedOption.dotColor }}
            />
          )}
          {selectedOption?.code && !selectedOption?.avatarText && (
            <span
              className="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-extrabold shrink-0 border border-[#cde8c3]"
              style={{
                backgroundColor: selectedOption.codeBg || '#eff8eb',
                color: selectedOption.codeColor || '#26541a',
              }}
            >
              {selectedOption.code}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-[#2c2e2a] truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </div>
            {selectedOption?.sublabel && !compact && (
              <div className="text-[11px] text-[#686b63] truncate">{selectedOption.sublabel}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectedOption?.badge && (
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-bold border border-[#d8d2c3]"
              style={{
                backgroundColor: selectedOption.badgeBg || '#eff8eb',
                color: selectedOption.badgeColor || '#26541a',
              }}
            >
              {selectedOption.badge}
            </span>
          )}
          <ChevronDown
            size={15}
            className={`text-[#555850] transition-transform ${isOpen ? 'rotate-180 text-[#26541a]' : ''}`}
          />
        </div>
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-50 mt-1.5 w-full bg-white border border-[#ded8c8] rounded-xl shadow-lg overflow-hidden ${alignRight ? 'right-0' : 'left-0'
            }`}
        >
          {headerLabel && (
            <div className="px-3.5 py-2 bg-[#faf8f2] border-b border-[#ede7d8] text-[10.5px] font-extrabold uppercase tracking-wider text-[#686b63]">
              {headerLabel}
            </div>
          )}

          {showSearch && (
            <div className="p-2 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center gap-2">
              <Search size={13} className="text-[#686b63] ml-1.5 shrink-0" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="w-full bg-transparent text-xs font-semibold text-[#2c2e2a] outline-none placeholder:text-[#80827f]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-bold text-[#686b63] hover:text-[#2c2e2a] px-1 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          )}

          <div className="max-h-60 overflow-y-auto divide-y divide-[#f2ede1]">
            {filteredOptions.length === 0 ? (
              <div className="p-4 text-center text-xs text-[#686b63]">
                Tidak ada data yang cocok dengan "{query}"
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selectedOption?.value === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${isSelected ? 'bg-[#f4f9f0]' : 'bg-white hover:bg-[#faf8f2]'
                      }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      {opt.avatarText && (
                        <span
                          className="w-7 h-7 rounded-lg text-white text-[11px] font-extrabold flex items-center justify-center shrink-0"
                          style={{ backgroundColor: opt.avatarBg || '#26541a' }}
                        >
                          {opt.avatarText}
                        </span>
                      )}
                      {opt.dotColor && !opt.avatarText && (
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      {opt.code && !opt.avatarText && (
                        <span
                          className="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-extrabold shrink-0 border border-[#cde8c3]"
                          style={{
                            backgroundColor: opt.codeBg || '#eff8eb',
                            color: opt.codeColor || '#26541a',
                          }}
                        >
                          {opt.code}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-xs font-bold truncate ${isSelected ? 'text-[#26541a]' : 'text-[#2c2e2a]'
                            }`}
                        >
                          {opt.label}
                        </div>
                        {opt.sublabel && (
                          <div className="text-[11px] text-[#686b63] truncate">{opt.sublabel}</div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {opt.badge && (
                        <span
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                          style={{
                            backgroundColor: opt.badgeBg || '#eff8eb',
                            color: opt.badgeColor || '#26541a',
                          }}
                        >
                          {opt.badge}
                        </span>
                      )}
                      {isSelected && <Check size={14} className="text-[#26541a]" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * EnterpriseToggleSwitch - Kartu Switch Interaktif 100% Tailwind CSS
 */
export const EnterpriseToggleSwitch = ({
  checked,
  onChange,
  title,
  subtitle,
  badgeText,
  variant = 'green', // 'green' | 'danger'
}) => {
  const isDanger = variant === 'danger';
  return (
    <div
      role="switch"
      aria-checked={Boolean(checked)}
      tabIndex={0}
      onClick={() => onChange(!checked)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onChange(!checked);
        }
      }}
      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer select-none ${checked
        ? isDanger
          ? 'bg-white border-[#dc2626] ring-1 ring-[#dc2626]'
          : 'bg-[#f4f9f0] border-[#26541a]'
        : 'bg-[#faf8f2] border-[#ded8c8] hover:border-[#26541a]'
        }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-5.5 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${checked
            ? isDanger
              ? 'bg-[#dc2626] justify-end'
              : 'bg-[#26541a] justify-end'
            : 'bg-[#d0cbbe] justify-start'
            }`}
        >
          <div className="w-4.5 h-4.5 rounded-full bg-white shadow-xs" />
        </div>
        <div className="min-w-0">
          <div className="text-xs font-extrabold text-[#2c2e2a]">{title}</div>
          {subtitle && <div className="text-[11px] text-[#5d6058] leading-snug">{subtitle}</div>}
        </div>
      </div>
      {badgeText && (
        <span
          className={`px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold shrink-0 border ${checked
            ? isDanger
              ? 'bg-[#fef2f2] text-[#991b1b] border-[#fecaca]'
              : 'bg-[#eff8eb] text-[#22531c] border-[#c8e6bf]'
            : 'bg-white text-[#555850] border-[#ded8c8]'
            }`}
        >
          {badgeText}
        </span>
      )}
    </div>
  );
};

export const WasteIllustrationSvg = ({ category, isManual }) => {
  if (isManual) {
    return (
      <svg width="96" height="80" viewBox="0 0 120 96" fill="none">
        <rect x="18" y="64" width="84" height="16" rx="4" fill="#26541a" stroke="#8ed462" strokeWidth="1.5" />
        <rect x="34" y="24" width="52" height="40" rx="6" fill="#eff8eb" stroke="#26541a" strokeWidth="1.8" />
        <circle cx="60" cy="44" r="13" fill="#ffffff" stroke="#26541a" strokeWidth="1.8" />
        <line x1="60" y1="44" x2="68" y2="36" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
        <text x="60" y="75" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">TIMBANGAN POS</text>
      </svg>
    );
  }

  const catLower = (category || '').toLowerCase();
  if (catLower.includes('kertas') || catLower.includes('kardus')) {
    return (
      <svg width="104" height="82" viewBox="0 0 120 96" fill="none">
        <path d="M24 58L60 74L96 58L60 42L24 58Z" fill="#b45309" fillOpacity="0.35" stroke="#b45309" strokeWidth="1.6" />
        <path d="M24 44L60 60L96 44L60 28L24 44Z" fill="#d97706" fillOpacity="0.55" stroke="#92400e" strokeWidth="1.6" />
        <path d="M28 32L60 46L92 32L60 18L28 32Z" fill="#f59e0b" fillOpacity="0.8" stroke="#78350f" strokeWidth="1.6" />
        <line x1="42" y1="24" x2="78" y2="54" stroke="#78350f" strokeWidth="1.6" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (catLower.includes('kaleng') || catLower.includes('logam') || catLower.includes('aluminium')) {
    return (
      <svg width="104" height="82" viewBox="0 0 120 96" fill="none">
        <rect x="28" y="26" width="28" height="46" rx="6" fill="#64748b" stroke="#334155" strokeWidth="1.6" />
        <ellipse cx="42" cy="28" rx="13" ry="4" fill="#cbd5e1" />
        <rect x="62" y="32" width="28" height="42" rx="6" fill="#475569" stroke="#1e293b" strokeWidth="1.6" />
        <ellipse cx="76" cy="34" rx="13" ry="4" fill="#e2e8f0" />
      </svg>
    );
  }
  if (catLower.includes('kaca') || catLower.includes('beling')) {
    return (
      <svg width="104" height="82" viewBox="0 0 120 96" fill="none">
        <path d="M42 20H50V32L56 42V74H36V42L42 32V20Z" fill="#185e33" fillOpacity="0.65" stroke="#26541a" strokeWidth="1.6" />
        <path d="M70 24H78V36L83 45V74H65V45L70 36V24Z" fill="#26541a" fillOpacity="0.8" stroke="#14330e" strokeWidth="1.6" />
      </svg>
    );
  }

  return (
    <svg width="104" height="82" viewBox="0 0 120 96" fill="none">
      <rect x="33" y="28" width="22" height="46" rx="7" fill="#0284c7" fillOpacity="0.3" stroke="#0369a1" strokeWidth="1.6" />
      <rect x="40" y="20" width="8" height="7" rx="2" fill="#0284c7" />
      <rect x="64" y="32" width="22" height="42" rx="7" fill="#0369a1" fillOpacity="0.45" stroke="#075985" strokeWidth="1.6" />
      <rect x="71" y="24" width="8" height="7" rx="2" fill="#0369a1" />
    </svg>
  );
};

/**
 * DepositPhotoPreview - Kartu Inspeksi Bukti Foto Warga & Forensik pHash Terstruktur (Executive Ledger Style)
 * 100% Tailwind CSS — Merapikan layout bukti foto & 4 kotak forensik AI yang sebelumnya pecah karena CSS dihapus.
 */
export const DepositPhotoPreview = ({ item }) => {
  if (!item) return null;

  const confPct = Math.round((item.confidence || 0) * 100);
  const isLowConf = (item.confidence || 0) < 0.7;

  return (
    <div className="bg-[#faf8f2] border border-[#ded8c8] rounded-xl overflow-hidden">
      {/* Top Bar Bukti Foto */}
      <div className="px-4 py-2.5 bg-[#f2ede1] border-b border-[#ded8c8] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Camera size={14} className="text-[#26541a] shrink-0" />
          <span className="text-xs font-extrabold text-[#2c2e2a] truncate">
            {item.isManual
              ? 'Pencatatan Fisik Meja Timbang Pos'
              : `Bukti Foto Warga: ${item.photoName || 'setoran_warga.jpg'}`}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`px-2.5 py-0.5 rounded-md text-[10.5px] font-extrabold border ${item.isDuplicate
              ? 'bg-[#fee2e2] text-[#991b1b] border-[#fecaca]'
              : isLowConf
                ? 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]'
                : 'bg-[#eff8eb] text-[#22531c] border-[#c8e6bf]'
              }`}
          >
            {item.isManual ? 'Timbangan Fisik (100%)' : `Skor AI: ${confPct}% (Ambang 70%)`}
          </span>
        </div>
      </div>

      {/* Body: Kiri Bingkai Ilustrasi Foto + Kanan Grid 2x2 Metrik Forensik AI */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Kiri (4 Kolom): Frame Visualisasi Bukti Foto */}
        <div className="md:col-span-4 bg-white border border-[#ded8c8] rounded-xl p-3 flex flex-col items-center justify-center relative min-h-[132px]">
          <WasteIllustrationSvg category={item.category} isManual={item.isManual} />
          <div
            className={`mt-1.5 px-2.5 py-0.5 rounded-md text-[10.5px] font-extrabold border ${item.isDuplicate
              ? 'bg-[#fef2f2] text-[#991b1b] border-[#fecaca]'
              : isLowConf
                ? 'bg-[#faf6eb] text-[#92400e] border-[#e9d8a6]'
                : 'bg-[#eff8eb] text-[#22531c] border-[#c8e6bf]'
              }`}
          >
            {item.category} • {confPct}%
          </div>
        </div>

        {/* Kanan (8 Kolom): 4 Kotak Parameter Forensik AI & pHash */}
        <div className="md:col-span-8 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white border border-[#e3decb] rounded-xl p-3">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                Prediksi CNN (TrashNet-FT)
              </div>
              <div className="text-xs sm:text-[13px] font-extrabold text-[#26541a] mt-0.5 truncate">
                {item.category}
              </div>
            </div>

            <div className="bg-white border border-[#e3decb] rounded-xl p-3">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                Estimasi Berat AI
              </div>
              <div className="text-xs sm:text-[13px] font-extrabold text-[#2c2e2a] mt-0.5 tabular-nums">
                {item.estimatedWeightKg} kg
              </div>
            </div>

            <div className="bg-white border border-[#e3decb] rounded-xl p-3">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                Forensik pHash & Blacklist
              </div>
              <div
                className={`text-xs font-extrabold mt-0.5 truncate ${item.isDuplicate ? 'text-[#dc2626]' : 'text-[#185e33]'
                  }`}
              >
                {item.pHashDistance} • Lolos Blacklist
              </div>
            </div>

            <div className="bg-white border border-[#e3decb] rounded-xl p-3">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7a7d75]">
                Sidik Kriptografi SHA-256
              </div>
              <div className="text-xs font-mono font-bold text-[#555850] mt-0.5 truncate">
                {item.sha256 ? item.sha256.slice(0, 18) : 'e3b0c44298fc...114a'}
              </div>
            </div>
          </div>

          {item.isDuplicate && (
            <div className="bg-[#fef2f2] border border-[#fecaca] rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#991b1b]">
              <span>
                <strong>Komparasi Duplikat:</strong> Identik 98% dengan arsip <code className="font-mono font-bold">SET-2026-004</code> (14 hari lalu).
              </span>
              <span className="font-extrabold text-[#dc2626]">Jarak Hamming: 2</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

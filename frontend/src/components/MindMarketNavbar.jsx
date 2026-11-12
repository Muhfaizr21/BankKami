import React, { useEffect, useRef, useState } from 'react';
import { Rive } from '@rive-app/canvas';

const CURSOR_BASE_X = -34;
const CURSOR_BASE_Y = -15;

const LogoSquiggle = () => (
  <span className="c-icon" aria-hidden="true">
    <svg
      width="1.2em"
      height="1em"
      viewBox="0 0 36 30"
      className="svg-logo-icon"
      focusable="false"
      data-icon="logo-icon"
    >
      <g fill="none">
        <path
          stroke="#8ED462"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M3.837 28.21C-3.478 6.354 15.187-1.665 16.235 10.905c.923 11.079-5.601 12.732-5.601 7.213s5.178-11.663 10.613-9.455c6.044 2.455 3.98 17.044-.55 15.424-3.305-1.182-.106-9.393 4.63-11.685 6.551-3.17 12.139 4.752 4.934 15.81"
        />
        <path
          fill="#8ED462"
          d="M22.502 5.518a2.68 2.68 0 1 0 0-5.359 2.68 2.68 0 0 0 0 5.359"
        />
        <path
          stroke="url(#nav-logo-grad-a)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M12.988 21.127c1.764-.463 3.79-3.718 3.247-10.223a11 11 0 0 0-.218-1.46"
          opacity=".5"
        />
        <path
          stroke="#8ED462"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M13.815 20.71c-1.525 1.148-3.18.188-3.18-2.593 0-5.68 5.177-11.663 10.612-9.455 6.044 2.455 3.98 17.044-.55 15.424-3.304-1.182-.106-9.393 4.63-11.685 6.552-3.17 12.14 4.752 4.934 15.81"
        />
        <path
          stroke="url(#nav-logo-grad-b)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M24.574 13.08c1.336 5.053-.641 12.164-3.877 11.006"
          opacity=".5"
        />
        <path
          stroke="#8ED462"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M25.328 12.4c6.551-3.168 12.138 4.753 4.933 15.81"
        />
        <path
          stroke="#8ED462"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.336"
          d="M20.697 24.086c-3.305-1.182-.106-9.394 4.63-11.685 6.551-3.17 12.139 4.752 4.934 15.809"
        />
        <defs>
          <linearGradient
            id="nav-logo-grad-a"
            x1="16.35"
            x2="15.661"
            y1="18.015"
            y2="10.005"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8ED462" />
            <stop offset="1" stopColor="#368D32" />
          </linearGradient>
          <linearGradient
            id="nav-logo-grad-b"
            x1="25.354"
            x2="24.614"
            y1="23.015"
            y2="13.372"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8ED462" />
            <stop offset="1" stopColor="#368D32" />
          </linearGradient>
        </defs>
      </g>
    </svg>
  </span>
);

const ChevronDownIcon = () => (
  <span className="c-menu-desktop_chevron" aria-hidden="true">
    <span className="c-icon">
      <svg
        width="1.67em"
        height="1em"
        viewBox="0 0 10 6"
        className="svg-chevron-down"
        focusable="false"
        data-icon="chevron-down"
      >
        <path fill="none" d="m1 1 4 4 4-4" />
      </svg>
    </span>
  </span>
);

const ArrowSmallIcon = () => (
  <div className="c-menu-desktop_dropdown_cta_icon" aria-hidden="true">
    <span className="c-icon">
      <svg
        width="1em"
        height="1em"
        viewBox="0 0 20 20"
        className="svg-arrow-right"
        focusable="false"
        data-icon="arrow-right"
      >
        <path fill="none" d="m8 14 4-4-4-4" />
      </svg>
    </span>
  </div>
);

const ButtonQuoteEye = ({ onClick, motionPaused = false }) => {
  const canvasRef = useRef(null);
  const btnRef = useRef(null);
  const riveRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const btn = btnRef.current;
    if (!canvas || !btn) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let riveInstance = null;
    try {
      riveInstance = new Rive({
        src: '/rive/mindmarket_cursor_crop.riv',
        canvas,
        stateMachines: 'State Machine 1',
        autoplay: !prefersReduced && !motionPaused,
        autoBind: true,
        onLoad: () => {
          if (!riveInstance) return;
          riveInstance.resizeDrawingSurfaceToCanvas();
          const smileInput = riveInstance
            .stateMachineInputs('State Machine 1')
            ?.find((t) => t.name === 'isSmiling');

          const vm = riveInstance.viewModelInstance;
          const posX = vm?.number('posx');
          const posY = vm?.number('posy');

          if (posX) posX.value = CURSOR_BASE_X;
          if (posY) posY.value = CURSOR_BASE_Y;

          const lerp = (a, b, n) => a + (b - a) * n;
          const resetSmooth = () => {
            if (!posX || !posY) return;
            const curX = posX.value;
            const curY = posY.value;
            if (
              Math.abs(curX - CURSOR_BASE_X) < 0.5 &&
              Math.abs(curY - CURSOR_BASE_Y) < 0.5
            ) {
              posX.value = CURSOR_BASE_X;
              posY.value = CURSOR_BASE_Y;
              rafIdRef.current = null;
              return;
            }
            posX.value = lerp(curX, CURSOR_BASE_X, 0.1);
            posY.value = lerp(curY, CURSOR_BASE_Y, 0.1);
            rafIdRef.current = requestAnimationFrame(resetSmooth);
          };

          const handleMouseMove = (e) => {
            if (prefersReduced || motionPaused) return;
            if (rafIdRef.current) {
              cancelAnimationFrame(rafIdRef.current);
              rafIdRef.current = null;
            }
            const rect = canvas.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const relY = e.clientY - rect.top;
            const mappedX = -90 + (relX / Math.max(1, rect.width)) * 110;
            const mappedY = -90 + (relY / Math.max(1, rect.height)) * 110;
            if (posX) posX.value = mappedX;
            if (posY) posY.value = mappedY;
          };

          const handleMouseEnter = () => {
            if (smileInput) smileInput.value = true;
          };
          const handleMouseLeave = () => {
            if (smileInput) smileInput.value = false;
            resetSmooth();
          };

          window.addEventListener('mousemove', handleMouseMove);
          btn.addEventListener('mouseenter', handleMouseEnter);
          btn.addEventListener('mouseleave', handleMouseLeave);
        },
      });
      riveRef.current = riveInstance;
    } catch {
      // Fallback if Rive fails to load
    }

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      riveRef.current?.cleanup();
      riveRef.current = null;
    };
  }, [motionPaused]);

  return (
    <button
      ref={btnRef}
      type="button"
      className="c-button-quote c-menu-desktop_contact"
      onClick={onClick}
      aria-label="Catat Setoran Uji ke Antrean"
    >
      <span className="c-button-quote_label" style={{ whiteSpace: 'nowrap' }}>Setor Uji</span>
      <span className="c-button-quote_icon" aria-hidden="true">
        <canvas ref={canvasRef} className="c-button-quote_icon_canvas" />
      </span>
    </button>
  );
};

const MindMarketNavbar = ({ onOpenQuickDeposit, motionPaused = false }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordions, setMobileAccordions] = useState({});
  const navRef = useRef(null);

  useEffect(() => {
    const handleDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          document.documentElement.classList.remove('has-menu-mobile-open');
        }
      }
    };
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const handleLinkClick = () => {
    setActiveDropdown(null);
    if (mobileOpen) {
      setMobileOpen(false);
      document.documentElement.classList.remove('has-menu-mobile-open');
    }
  };

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('has-menu-mobile-open');
      } else {
        document.documentElement.classList.remove('has-menu-mobile-open');
      }
      return next;
    });
  };

  const toggleAccordion = (key) => {
    setMobileAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Desktop Floating Menu Bar */}
      <div ref={navRef}>
        <nav className="c-menu-desktop" aria-label="Navigasi Utama Bankami">
          <div className="c-menu-desktop_bar">
            <a className="c-menu-desktop_logo" href="#beranda" onClick={handleLinkClick}>
              <span className="sr-only">Bankami Beranda</span>
              <LogoSquiggle />
              <span className="bk-wordmark ml-2">Bankami</span>
            </a>

            <div className="c-menu-desktop_inner">
              <ul className="c-menu-desktop_list">
                {/* 1. Direct Link: Alur */}
                <li className="c-menu-desktop_item" data-has-children="false">
                  <a href="#alur-sungai" className="c-menu-desktop_link" onClick={handleLinkClick}>
                    <span className="c-menu-desktop_link_label">Alur</span>
                  </a>
                </li>

                {/* 2. Dropdown: Verifikasi */}
                <li
                  className={`c-menu-desktop_item ${activeDropdown === 'pilot' ? 'active' : ''}`}
                  data-has-children="true"
                  onMouseEnter={() => setActiveDropdown('pilot')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href="#simulasi-pilot"
                    className="c-menu-desktop_link"
                    data-dropdown-trigger
                    aria-expanded={activeDropdown === 'pilot'}
                    onClick={(e) => {
                      if (window.innerWidth >= 1000) {
                        e.preventDefault();
                        toggleDropdown('pilot');
                      }
                    }}
                  >
                    <span className="c-menu-desktop_link_label">Verifikasi</span>
                    <ChevronDownIcon />
                  </a>
                  <div className="c-menu-desktop_dropdown">
                    <div className="c-menu-desktop_dropdown_inner">
                      <a
                        href="#simulasi-pilot"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-grass/20 flex items-center justify-center p-6">
                          <div className="text-center">
                            <span className="bk-stamp bk-stamp-grass mb-2">Meja Pos RW</span>
                            <p className="heading-xs text-charcoal">Antrean Verifikasi Fisik</p>
                          </div>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Buka Simulasi</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                      <div className="c-menu-desktop_dropdown_wrap">
                        <ul className="c-menu-desktop_dropdown_list">
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 0 }}>
                            <a
                              href="#simulasi-pilot"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Botol plastik PET bersih
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 1 }}>
                            <a
                              href="#simulasi-pilot"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Kardus lipat di teras teduh
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 2 }}>
                            <a
                              href="#simulasi-pilot"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Penolakan gambar unduhan internet
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 3 }}>
                            <a
                              href="#simulasi-pilot"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Pengalihan otomatis ke timbangan manual
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 4 }}>
                            <button
                              type="button"
                              className="c-menu-desktop_dropdown_link text-left w-full cursor-pointer"
                              onClick={() => {
                                handleLinkClick();
                                onOpenQuickDeposit();
                              }}
                            >
                              Formulir tambah setoran baru
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>

                {/* 3. Dropdown: Integritas Data */}
                <li
                  className={`c-menu-desktop_item ${activeDropdown === 'integrity' ? 'active' : ''}`}
                  data-has-children="true"
                  onMouseEnter={() => setActiveDropdown('integrity')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href="#integritas-data"
                    className="c-menu-desktop_link"
                    data-dropdown-trigger
                    aria-expanded={activeDropdown === 'integrity'}
                    onClick={(e) => {
                      if (window.innerWidth >= 1000) {
                        e.preventDefault();
                        toggleDropdown('integrity');
                      }
                    }}
                  >
                    <span className="c-menu-desktop_link_label">Integritas</span>
                    <ChevronDownIcon />
                  </a>
                  <div className="c-menu-desktop_dropdown">
                    <div className="c-menu-desktop_dropdown_inner">
                      <a
                        href="#integritas-data"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-blue/10 flex items-center justify-center p-6">
                          <div className="text-center">
                            <span className="bk-stamp bk-stamp-white mb-2">Catatan Permanen</span>
                            <p className="heading-xs text-charcoal">Buku Besar Digital</p>
                          </div>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Uji Revisi Dua Akun</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                      <div className="c-menu-desktop_dropdown_wrap">
                        <ul className="c-menu-desktop_dropdown_list">
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 0 }}>
                            <a
                              href="#integritas-data"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Persetujuan revisi oleh dua orang berbeda
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 1 }}>
                            <a
                              href="#integritas-data"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Pemeriksaan foto empat lapis
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 2 }}>
                            <a
                              href="#integritas-data"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Daftar blokir foto arsip publik
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 3 }}>
                            <a
                              href="#integritas-data"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Label perkiraan awal dan batas bacaan 0.70
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>

                {/* 4. Dropdown: Peran & Privasi */}
                <li
                  className={`c-menu-desktop_item ${activeDropdown === 'roles' ? 'active' : ''}`}
                  data-has-children="true"
                  onMouseEnter={() => setActiveDropdown('roles')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href="#peran-akses"
                    className="c-menu-desktop_link"
                    data-dropdown-trigger
                    aria-expanded={activeDropdown === 'roles'}
                    onClick={(e) => {
                      if (window.innerWidth >= 1000) {
                        e.preventDefault();
                        toggleDropdown('roles');
                      }
                    }}
                  >
                    <span className="c-menu-desktop_link_label">Peran</span>
                    <ChevronDownIcon />
                  </a>
                  <div className="c-menu-desktop_dropdown">
                    <div className="c-menu-desktop_dropdown_inner">
                      <a
                        href="#peran-akses"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-sandstone flex items-center justify-center p-6">
                          <div className="text-center">
                            <span className="bk-stamp bk-stamp-grass mb-2">4 Hak Akses Terpisah</span>
                            <p className="heading-xs text-charcoal">Privasi Wilayah Agregat</p>
                          </div>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Periksa Matriks Peran</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                      <div className="c-menu-desktop_dropdown_wrap">
                        <ul className="c-menu-desktop_dropdown_list">
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 0 }}>
                            <a
                              href="#peran-akses"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Anggota: Bu Sari (Setor Foto &amp; Saldo Pribadi)
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 1 }}>
                            <a
                              href="#peran-akses"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Pengurus: Pak Dedi (Verifikasi &amp; Timbangan)
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 2 }}>
                            <a
                              href="#peran-akses"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Koordinator RT/RW: Pak Hadi (Hanya Agregat)
                            </a>
                          </li>
                          <li className="c-menu-desktop_dropdown_item" style={{ '--index': 3 }}>
                            <a
                              href="#peran-akses"
                              className="c-menu-desktop_dropdown_link"
                              onClick={handleLinkClick}
                            >
                              Superadmin: Kelola Master &amp; Log Audit
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>

                {/* 5. Direct Link: Metrik & Lingkup */}
                <li className="c-menu-desktop_item" data-has-children="false">
                  <a href="#metrik-pilot" className="c-menu-desktop_link" onClick={handleLinkClick}>
                    <span className="c-menu-desktop_link_label">Metrik</span>
                  </a>
                </li>

                {/* 6. Burger Circle Toggle with 3 Visual Cards */}
                <li
                  className={`c-menu-desktop_item -buger-menu ${
                    activeDropdown === 'quick' ? 'active' : ''
                  }`}
                  data-has-children="true"
                >
                  <div className="relative">
                    <button
                      type="button"
                      className="c-menu-desktop_button"
                      data-dropdown-trigger
                      aria-expanded={activeDropdown === 'quick'}
                      aria-label={activeDropdown === 'quick' ? 'Tutup navigasi ringkas' : 'Buka navigasi ringkas'}
                      onClick={() => toggleDropdown('quick')}
                    >
                      <span className="sr-only">Menu Cepat</span>
                      <span className="c-icon c-menu-desktop_button_icon -open" aria-hidden="true">
                        <svg
                          width="1em"
                          height="1em"
                          viewBox="0 0 22 22"
                          className="svg-menu-burger"
                          focusable="false"
                        >
                          <path fill="currentColor" d="M3 7h16M3 14h16" />
                        </svg>
                      </span>
                      <span className="c-icon c-menu-desktop_button_icon -close" aria-hidden="true">
                        <svg
                          width="1em"
                          height="1em"
                          viewBox="0 0 22 22"
                          className="svg-menu-chevron"
                          focusable="false"
                        >
                          <path fill="none" d="m4.8 7.9 6.2 6.2 6.2-6.2" />
                        </svg>
                      </span>
                    </button>
                  </div>
                  <div className="c-menu-desktop_dropdown">
                    <div className="c-menu-desktop_dropdown_inner">
                      <a
                        href="#simulasi-pilot"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-grass/20 flex items-center justify-center p-4">
                          <p className="heading-xs text-charcoal">Meja Simulasi</p>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Antrean Verifikasi</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                      <a
                        href="#lingkup-pilot"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-yellow/30 flex items-center justify-center p-4">
                          <p className="heading-xs text-charcoal">Lingkup Pilot</p>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Batasan Versi 1</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                      <a
                        href="#hubungi-kami"
                        className="c-menu-desktop_dropdown_cta"
                        onClick={handleLinkClick}
                      >
                        <div className="c-menu-desktop_dropdown_visual bg-pink/20 flex items-center justify-center p-4">
                          <p className="heading-xs text-charcoal">Pos Timbang</p>
                        </div>
                        <div className="c-menu-desktop_dropdown_cta_content">
                          <span className="c-menu-desktop_dropdown_cta_label">Jadwal Sesi Kelurahan</span>
                          <ArrowSmallIcon />
                        </div>
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Separate Pill: Setor Uji + Animated Eye Face */}
          <div>
            <ButtonQuoteEye onClick={onOpenQuickDeposit} motionPaused={motionPaused} />
          </div>
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      <div className="c-menu-mobile" data-lenis-prevent="true">
        <div className="c-menu-mobile_bar">
          <a className="c-menu-mobile_logo" href="#beranda" onClick={handleLinkClick}>
            <span className="sr-only">Bankami Beranda</span>
            <LogoSquiggle />
            <span className="bk-wordmark ml-2">Bankami</span>
          </a>

          <div className="c-menu-mobile_cta">
            <div>
              <button
                type="button"
                className="c-menu-mobile_contact max-2xs:hidden"
                onClick={onOpenQuickDeposit}
              >
                Catat Setoran
              </button>
            </div>
            <div className="relative">
              <button
                type="button"
                className="c-menu-mobile_burger"
                data-menu-mobile-toggler
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Tutup navigasi mobile' : 'Buka navigasi mobile'}
                onClick={toggleMobileMenu}
              >
                <span className="sr-only">Navigasi Ponsel</span>
                <span className="c-menu-mobile_burger_icon -default">
                  <span className="c-menu-mobile_burger_icon_line" />
                  <span className="c-menu-mobile_burger_icon_line" />
                </span>
                <span className="c-menu-mobile_burger_icon -close">
                  <span className="c-menu-mobile_burger_icon_line" />
                  <span className="c-menu-mobile_burger_icon_line" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <nav className="c-menu-mobile_nav" aria-hidden={!mobileOpen}>
          <div className="c-menu-mobile_nav_inner">
            <ul className="c-menu-mobile_list">
              <li className="c-menu-mobile_list_item" style={{ '--index': 0 }}>
                <a
                  href="#alur-sungai"
                  className="c-menu-mobile_nav_link"
                  onClick={handleLinkClick}
                >
                  <span className="c-menu-mobile_nav_label">Alur Sungai</span>
                </a>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 1 }}>
                <div className={`c-menu-mobile_accordion ${mobileAccordions.pilot ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="c-menu-mobile_accordion_button"
                    aria-expanded={Boolean(mobileAccordions.pilot)}
                    onClick={() => toggleAccordion('pilot')}
                  >
                    <span className="c-menu-mobile_nav_label">Meja Uji Pilot</span>
                    <span>
                      <span className="c-icon c-menu-mobile_accordion_button_icon">
                        <svg
                          width="1.67em"
                          height="1em"
                          viewBox="0 0 10 6"
                          className="svg-chevron-down"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path fill="none" d="m1 1 4 4 4-4" />
                        </svg>
                      </span>
                    </span>
                  </button>
                  <div
                    className="c-menu-mobile_accordion_content"
                    style={{
                      display: mobileAccordions.pilot ? 'block' : 'none',
                    }}
                  >
                    <ul className="c-menu-mobile_accordion_list">
                      <li>
                        <a
                          href="#simulasi-pilot"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Botol plastik PET bersih
                        </a>
                      </li>
                      <li>
                        <a
                          href="#simulasi-pilot"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Kardus lipat di teras teduh
                        </a>
                      </li>
                      <li>
                        <a
                          href="#simulasi-pilot"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Penolakan gambar unduhan internet
                        </a>
                      </li>
                      <li>
                        <a
                          href="#simulasi-pilot"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Pengalihan otomatis ke timbangan manual
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 2 }}>
                <div
                  className={`c-menu-mobile_accordion ${
                    mobileAccordions.integrity ? 'is-open' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="c-menu-mobile_accordion_button"
                    aria-expanded={Boolean(mobileAccordions.integrity)}
                    onClick={() => toggleAccordion('integrity')}
                  >
                    <span className="c-menu-mobile_nav_label">Buku Besar Digital</span>
                    <span>
                      <span className="c-icon c-menu-mobile_accordion_button_icon">
                        <svg
                          width="1.67em"
                          height="1em"
                          viewBox="0 0 10 6"
                          className="svg-chevron-down"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path fill="none" d="m1 1 4 4 4-4" />
                        </svg>
                      </span>
                    </span>
                  </button>
                  <div
                    className="c-menu-mobile_accordion_content"
                    style={{
                      display: mobileAccordions.integrity ? 'block' : 'none',
                    }}
                  >
                    <ul className="c-menu-mobile_accordion_list">
                      <li>
                        <a
                          href="#integritas-data"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Persetujuan revisi dua akun berbeda
                        </a>
                      </li>
                      <li>
                        <a
                          href="#integritas-data"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Pemeriksaan foto empat lapis
                        </a>
                      </li>
                      <li>
                        <a
                          href="#integritas-data"
                          className="c-menu-mobile_accordion_link"
                          onClick={handleLinkClick}
                        >
                          Label perkiraan awal kamera
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 3 }}>
                <a
                  href="#peran-akses"
                  className="c-menu-mobile_nav_link"
                  onClick={handleLinkClick}
                >
                  <span className="c-menu-mobile_nav_label">Pembagian Peran</span>
                </a>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 4 }}>
                <a
                  href="#metrik-pilot"
                  className="c-menu-mobile_nav_link"
                  onClick={handleLinkClick}
                >
                  <span className="c-menu-mobile_nav_label">Standar Layanan</span>
                </a>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 5 }}>
                <a
                  href="#lingkup-pilot"
                  className="c-menu-mobile_nav_link"
                  onClick={handleLinkClick}
                >
                  <span className="c-menu-mobile_nav_label">Panduan Lapangan</span>
                </a>
              </li>

              <li className="c-menu-mobile_list_item" style={{ '--index': 6 }}>
                <a
                  href="#hubungi-kami"
                  className="c-menu-mobile_nav_link"
                  onClick={handleLinkClick}
                >
                  <span className="c-menu-mobile_nav_label">Pos Timbang</span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              className="c-menu-mobile_nav_contact w-full text-left"
              onClick={() => {
                handleLinkClick();
                onOpenQuickDeposit();
              }}
            >
              <span className="c-menu-mobile_nav_label c-menu-mobile_nav_contact_label">
                Catat Setoran Uji
              </span>
              <span className="c-menu-mobile_nav_contact_icon" aria-hidden="true">
                <span className="c-icon">
                  <svg
                    width="1.01em"
                    height="1em"
                    viewBox="0 0 20 20"
                    className="svg-arrow-right"
                    focusable="false"
                  >
                    <path fill="none" stroke="currentColor" strokeWidth="2" d="m8 14 4-4-4-4" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};

export default MindMarketNavbar;


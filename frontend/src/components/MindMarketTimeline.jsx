import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MindMarketButton from './MindMarketButton';
import RiveCanvas from './RiveCanvas';

const MindMarketTimeline = ({ onOpenQuickDeposit, onOpenWorkbench, motionPaused = false }) => {
  const desktopSvgRef = useRef(null);
  const mobileSvgRef = useRef(null);
  const mainPathRef = useRef(null);
  const secondaryPathRef = useRef(null);
  const shadowPathRef = useRef(null);
  const mobileMainPathRef = useRef(null);
  const mobileShadowPathRef = useRef(null);
  const mobileOverlapEndRef = useRef(null);

  const desktopLengthsRef = useRef({ main: 0, secondary: 0 });
  const mobileLengthsRef = useRef({ main: 0, overlap: 0 });
  const masterTimelineRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const setupPathDrawing = () => {
      masterTimelineRef.current?.kill();

      const mainPath = mainPathRef.current;
      const secondaryPath = secondaryPathRef.current;
      const shadowPath = shadowPathRef.current;
      const mobileMainPath = mobileMainPathRef.current;
      const mobileShadowPath = mobileShadowPathRef.current;
      const mobileOverlapEnd = mobileOverlapEndRef.current;

      if (!mainPath || !secondaryPath || !mobileMainPath || !mobileOverlapEnd) return;

      const dMainLen = mainPath.getTotalLength();
      const dSecLen = secondaryPath.getTotalLength();
      desktopLengthsRef.current = { main: dMainLen, secondary: dSecLen };

      mainPath.style.strokeDasharray = `${dMainLen}`;
      mainPath.style.strokeDashoffset = `${dMainLen * 0.95}`; // Start at 5%
      secondaryPath.style.strokeDasharray = `${dSecLen}`;
      secondaryPath.style.strokeDashoffset = `${dSecLen}`;
      if (shadowPath) shadowPath.style.opacity = '0';

      const mMainLen = mobileMainPath.getTotalLength();
      const mOverLen = mobileOverlapEnd.getTotalLength();
      mobileLengthsRef.current = { main: mMainLen, overlap: mOverLen };

      mobileMainPath.style.strokeDasharray = `${mMainLen}`;
      mobileMainPath.style.strokeDashoffset = `${mMainLen * 0.999}`; // Start at 0.1%
      mobileOverlapEnd.style.strokeDasharray = `${mOverLen}`;
      mobileOverlapEnd.style.strokeDashoffset = `${mOverLen}`;
      if (mobileShadowPath) mobileShadowPath.style.opacity = '0';

      const tl = gsap.timeline({ paused: true });

      if (window.innerWidth >= 1000) {
        // Desktop timeline (total duration 1.9)
        const proxy = { mainProgress: 0.05, secProgress: 0, shadowOp: 0 };
        tl.to(
          proxy,
          {
            mainProgress: 1,
            duration: 0.9,
            ease: 'power2.inOut',
            onUpdate: () => {
              mainPath.style.strokeDashoffset = `${dMainLen * (1 - proxy.mainProgress)}`;
            },
          },
          0
        )
          .to(
            proxy,
            {
              secProgress: 1,
              duration: 1.0,
              ease: 'none',
              onUpdate: () => {
                secondaryPath.style.strokeDashoffset = `${dSecLen * (1 - proxy.secProgress)}`;
              },
            },
            0.9
          )
          .to(
            proxy,
            {
              shadowOp: 1,
              duration: 0.15,
              ease: 'none',
              onUpdate: () => {
                if (shadowPath) shadowPath.style.opacity = String(proxy.shadowOp);
              },
            },
            0.95
          );
      } else {
        // Mobile timeline (total duration 2.0)
        const proxy = { mainProgress: 0.001, overlapProgress: 0, shadowOp: 0 };
        tl.to(
          proxy,
          {
            mainProgress: 1,
            duration: 1.0,
            ease: 'power1.in',
            onUpdate: () => {
              mobileMainPath.style.strokeDashoffset = `${mMainLen * (1 - proxy.mainProgress)}`;
            },
          },
          0
        )
          .to(
            proxy,
            {
              overlapProgress: 1,
              duration: 1.0,
              ease: 'none',
              onUpdate: () => {
                mobileOverlapEnd.style.strokeDashoffset = `${mOverLen * (1 - proxy.overlapProgress)}`;
              },
            },
            1.0
          )
          .to(
            proxy,
            {
              shadowOp: 1,
              duration: 0.15,
              ease: 'none',
              onUpdate: () => {
                if (mobileShadowPath) mobileShadowPath.style.opacity = String(proxy.shadowOp);
              },
            },
            1.05
          );
      }

      masterTimelineRef.current = tl;
    };

    setupPathDrawing();

    const handlePathProgress = (e) => {
      const p = e.detail?.progress;
      if (typeof p === 'number' && masterTimelineRef.current) {
        masterTimelineRef.current.progress(p);
      }
    };

    window.addEventListener('pathProgress', handlePathProgress);
    window.addEventListener('resize', setupPathDrawing);

    return () => {
      window.removeEventListener('pathProgress', handlePathProgress);
      window.removeEventListener('resize', setupPathDrawing);
      masterTimelineRef.current?.kill();
    };
  }, []);

  return (
    <div id="alur-sungai" className="c-homepage-timeline">
      {/* 1. Intro Section with Sticky Characters Illustration */}
      <div
        className="c-homepage-timeline_intro"
        data-scroll
        data-scroll-css-progress
        data-scroll-offset="0,100%"
      >
        <div className="c-homepage-timeline_intro_illustration_wrap">
          <div className="c-homepage-timeline_intro_illustration_sticky">
            <div className="c-homepage-timeline_intro_illustration transform-element">
              <div className="c-homepage-timeline_intro_illustration_inner">
                <RiveCanvas
                  src="/rive/hero_animation.riv"
                  reveal={true}
                  revealDelay={0.15}
                  revealDelayWithPreloader={true}
                  revealTranslateX="0%"
                  wrapperClassName="c-homepage-timeline_intro_illustration_canvas"
                  motionPaused={motionPaused}
                />
                <img
                  src="/timeline/hero-background-illustration.svg"
                  alt=""
                  className="c-homepage-timeline_intro_illustration_background"
                  width="971"
                  height="540"
                  aria-hidden="true"
                  fetchpriority="high"
                />
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="c-homepage-timeline_intro_path max-md:hidden"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 824.5 590.8"
                >
                  <path
                    fill="none"
                    stroke="#8ED462"
                    strokeLinecap="round"
                    strokeWidth="500"
                    d="M549.4,251c-48.6,7.1-94.8,16.2-138.5,27.3-52.2,13.2-100.9,29.1-146,47.4"
                  />
                </svg>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="c-homepage-timeline_intro_path md:hidden"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 477.7 350.6"
                >
                  <path
                    fill="none"
                    stroke="#8ED462"
                    strokeLinecap="round"
                    strokeWidth="250"
                    d="M344.2,131.1c-87.3,2.2-154.5,26.3-204.3,66.8"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="container relative z-[1]">
          <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
            <div className="col-span-full md:col-start-2 md:col-span-14">
              <div className="grid md:grid-cols-14">
                <div className="flex flex-col gap-9 md:col-start-1 md:col-end-8 md:max-w-175">
                  <p className="md:heading-xs max-md:heading-sm text-balance">
                    Warga memotret sampah yang sudah dipilah dari rumah, lalu pengurus menimbang fisik di pos RW sebelum saldo masuk ke buku besar digital. Tidak ada buku tulis yang terselip, dan tidak ada angka yang bisa diubah diam-diam.
                  </p>
                  <div>
                    <MindMarketButton
                      onClick={() => (onOpenWorkbench ? onOpenWorkbench('verifikasi') : onOpenQuickDeposit?.())}
                      variant="button-green button-secondary"
                    >
                      Buka Meja Verifikasi
                    </MindMarketButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="c-homepage-timeline_intro_ghost" />
      </div>

      {/* 2. Main River + 4 Animated Cards + 8 Rive Characters + 21 Timeline Props */}
      <div className="relative overflow-hidden">
        {/* Card 1: Red - Alur Setoran */}
        <div className="c-homepage-timeline-cards" data-scroll data-scroll-speed="0.1">
          <div className="c-tile-animated" data-scroll data-scroll-offset="20%">
            <div className="c-tile-animated_bg -colored" style={{ '--color-bg': 'var(--color-red)' }} />
            <div className="c-tile-animated_bg -white" />
            <div className="c-tile-animated_inner">
              <h3 className="c-tile-animated_title">Catat setoran dari rumah atau pos.</h3>
              <p className="c-tile-animated_description">
                Warga dapat memotret pilahan botol, kardus, atau kaleng hingga ukuran berkas 5 MB sebelum dibawa ke pos RW. Bagi warga yang tidak membawa ponsel, pengurus tetap mencatat langsung dari meja timbang.
              </p>
              <div className="c-tile-animated_cta">
                <MindMarketButton
                  onClick={() => (onOpenWorkbench ? onOpenWorkbench('setoran') : onOpenQuickDeposit?.())}
                  variant="button-red button-primary"
                >
                  Coba Formulir Setoran
                </MindMarketButton>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Yellow - Meja Verifikasi Pengurus */}
        <div id="simulasi-pilot" className="c-homepage-timeline-cards" data-scroll data-scroll-speed="0.1">
          <div className="c-tile-animated" data-scroll data-scroll-offset="20%">
            <div className="c-tile-animated_bg -colored" style={{ '--color-bg': 'var(--color-yellow)' }} />
            <div className="c-tile-animated_bg -white" />
            <div className="c-tile-animated_inner">
              <h3 className="c-tile-animated_title">Timbangan fisik sebagai penentu.</h3>
              <p className="c-tile-animated_description">
                Bacaan kamera hanya memberi perkiraan awal dalam 30 detik untuk mempercepat antrean. Saldo warga baru bertambah setelah pengurus memeriksa barang dan mengonfirmasi berat aktual di timbangan duduk.
              </p>
              <div className="c-tile-animated_cta">
                <MindMarketButton
                  onClick={() => (onOpenWorkbench ? onOpenWorkbench('verifikasi') : onOpenQuickDeposit?.())}
                  variant="button-yellow button-primary"
                >
                  Buka Meja Verifikasi
                </MindMarketButton>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Blue - Koreksi Saldo 2-Akun */}
        <div id="integritas-data" className="c-homepage-timeline-cards" data-scroll data-scroll-speed="0.1">
          <div className="c-tile-animated" data-scroll data-scroll-offset="20%">
            <div className="c-tile-animated_bg -colored" style={{ '--color-bg': 'var(--color-blue)' }} />
            <div className="c-tile-animated_bg -white" />
            <div className="c-tile-animated_inner">
              <h3 className="c-tile-animated_title">Revisi saldo wajib dua akun.</h3>
              <p className="c-tile-animated_description">
                Setiap transaksi yang sudah masuk ke buku besar tidak dapat dihapus atau ditimpa. Apabila ada salah ketik berat, pengurus mengajukan revisi beserta alasan tertulis untuk disetujui oleh akun pengelola berbeda.
              </p>
              <div className="c-tile-animated_cta">
                <MindMarketButton
                  onClick={() => (onOpenWorkbench ? onOpenWorkbench('koreksi') : onOpenQuickDeposit?.())}
                  variant="button-blue button-primary"
                >
                  Uji Persetujuan Revisi
                </MindMarketButton>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Pink - 4 Peran & Privasi 90 Hari */}
        <div id="peran-akses" className="c-homepage-timeline-cards" data-scroll data-scroll-speed="0.1">
          <div className="c-tile-animated" data-scroll data-scroll-offset="20%">
            <div className="c-tile-animated_bg -colored" style={{ '--color-bg': 'var(--color-pink)' }} />
            <div className="c-tile-animated_bg -white" />
            <div className="c-tile-animated_inner">
              <h3 className="c-tile-animated_title">Empat peran dengan batas privasi jelas.</h3>
              <p className="c-tile-animated_description">
                Warga melihat tabungan miliknya sendiri, pengurus mengelola antrean pos, dan koordinator RT/RW memantau total berat wilayah tanpa melihat nama atau foto rumah warga. Berkas foto dihapus otomatis setelah 90 hari.
              </p>
              <div className="c-tile-animated_cta">
                <MindMarketButton
                  onClick={() => (onOpenWorkbench ? onOpenWorkbench('peran') : onOpenQuickDeposit?.())}
                  variant="button-pink button-primary"
                >
                  Lihat Pembagian Peran
                </MindMarketButton>
              </div>
            </div>
          </div>
        </div>

        {/* All 8 Rive Characters along the river */}
        <RiveCanvas
          src="/rive/climber.riv"
          wrapperClassName="absolute z-10 aspect-[1000/1225] max-md:top-[2.8%] max-md:left-[-16%] max-md:w-[68%] md:top-[10%] md:left-[-3.2%] md:w-[43%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/shrug.riv"
          wrapperClassName="absolute z-10 aspect-[1153/1188] max-md:top-[20%] max-md:right-[-3%] max-md:w-[72%] max-sm:right-[-6.5%] md:top-[19%] md:right-[5%] md:w-[45%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/composer.riv"
          wrapperClassName="absolute z-[3] aspect-[1000/1151] max-md:top-[35.5%] max-md:right-[-15.5%] max-md:w-[68%] md:top-[32%] md:right-[-5%] md:w-[40%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/trumpeter_1.riv"
          wrapperClassName="pointer-events-none absolute z-10 aspect-[808/738] max-md:top-[38%] max-md:left-[-7%] max-md:w-[56%] md:top-[33.4%] md:left-[14%] md:w-[32%] xl:w-[29%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/trumpeter_2.riv"
          wrapperClassName="absolute z-above aspect-square max-md:top-[41.5%] max-md:left-[-4%] max-md:w-[54%] md:top-[35.5%] md:left-[-2%] md:w-[32%] xl:w-[29%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/gamer.riv"
          wrapperClassName="absolute z-10 aspect-square max-md:top-[55.5%] max-md:left-[-3%] max-md:w-[72%] md:top-[45.35%] md:left-[11.5%] md:w-[31%] xl:top-[44.7%] xl:left-[10%] xl:w-[33.5%]"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/scientist.riv"
          wrapperClassName="absolute right-[0] z-above aspect-[1000/1271] max-md:top-[61%] max-md:w-[68%] md:top-[53%] md:w-[34%]"
          revealTranslateX="10%"
          motionPaused={motionPaused}
        />
        <RiveCanvas
          src="/rive/soccer.riv"
          wrapperClassName="absolute z-above aspect-[1789/1438] max-md:top-[81%] max-md:right-[-5%] max-md:w-[100%] md:top-[63%] md:left-[-3.5%] md:w-[56.5%]"
          motionPaused={motionPaused}
        />

        {/* 21 SVG Timeline Parallax Props */}
        <img
          src="/timeline/clock.svg"
          alt=""
          className="absolute z-above max-md:top-[1.5%] max-md:left-[15%] max-md:hidden max-md:w-[16%] max-md:transform-none! md:top-[5%] md:left-[13%] md:w-[10%]"
          width="203"
          height="210"
          aria-hidden="true"
          data-scroll
          data-scroll-speed="0.05"
        />
        <img
          src="/timeline/clock-shape.svg"
          alt=""
          className="absolute top-[2%] left-[8%] z-10 w-[30%] max-md:hidden"
          width="533"
          height="537"
          aria-hidden="true"
        />
        <img
          src="/timeline/clock-shape-mobile.svg"
          alt=""
          className="absolute top-[1%] left-[8%] z-10 hidden w-[40%]"
          width="222"
          height="190"
          aria-hidden="true"
        />
        <img
          src="/timeline/folder.svg"
          alt=""
          className="absolute z-above max-md:top-[20%] max-md:left-[16%] max-md:w-[20%] max-md:transform-none! md:top-[22%] md:left-[40%] md:w-[12%]"
          width="256"
          height="215"
          data-scroll
          data-scroll-speed="0.02"
          aria-hidden="true"
        />
        <img
          src="/timeline/folder-shape.svg"
          alt=""
          className="absolute z-above max-md:top-[17%] max-md:left-[-18%] max-md:w-[42%] md:top-[15%] md:left-[19%] md:w-[25%]"
          width="209"
          height="445"
          aria-hidden="true"
        />
        <img
          src="/timeline/plane-1.svg"
          alt=""
          className="transform-element absolute z-10 max-md:top-[4.5%] max-md:left-[50%] max-md:w-[12%] max-md:transform-none! md:top-[11%] md:left-[31%] md:w-[6%]"
          width="137"
          height="173"
          data-scroll
          data-scroll-css-progress
          style={{
            '--tx-start': '-10px',
            '--tx-end': '10px',
            '--ty-start': '-10px',
            '--ty-end': '60px',
            '--rot-start': '-10deg',
            '--rot-end': '10deg',
          }}
          aria-hidden="true"
        />
        <img
          src="/timeline/plane-2.svg"
          alt=""
          className="transform-element absolute z-above max-md:top-[8.5%] max-md:right-[1%] max-md:w-[16%] max-md:transform-none! md:top-[19%] md:left-[46%] md:w-[8%]"
          width="178"
          height="122"
          data-scroll
          data-scroll-css-progress
          style={{
            '--tx-start': '-30px',
            '--tx-end': '40px',
            '--ty-start': '-40px',
            '--ty-end': '40px',
            '--rot-start': '10deg',
            '--rot-end': '-10deg',
          }}
          aria-hidden="true"
        />
        <img
          src="/timeline/plane-trace.svg"
          alt=""
          className="absolute z-10 max-md:top-[2.9%] max-md:left-[28%] max-md:w-[50%] md:top-[9%] md:left-[22%] md:w-[23%]"
          width="430"
          height="542"
          aria-hidden="true"
        />
        <img
          src="/timeline/sheet.svg"
          alt=""
          className="absolute z-above max-md:top-[19%] max-md:left-[2%] max-md:w-[18%] max-md:transform-none! md:top-[20%] md:left-[32%] md:w-[10%]"
          width="213"
          height="167"
          data-scroll
          data-scroll-speed="0.05"
          aria-hidden="true"
        />
        <img
          src="/timeline/composer-shape.svg"
          alt=""
          className="absolute top-[26%] right-[9%] z-10 w-[38%] max-md:hidden max-md:transform-none!"
          width="751"
          height="515"
          data-scroll
          data-scroll-speed="0.15"
          aria-hidden="true"
        />
        <img
          src="/timeline/composer-shape-2.svg"
          alt=""
          className="absolute top-[26%] right-[9%] z-above w-[38%] max-md:hidden max-md:transform-none!"
          width="751"
          height="515"
          aria-hidden="true"
        />
        <img
          src="/timeline/music-note-1.svg"
          alt=""
          className="pointer-events-none absolute max-md:top-[36.5%] max-md:left-[16%] max-md:w-[12%] max-md:transform-none! md:top-[34%] md:left-[9%] md:w-[5%] xl:w-[6.5%]"
          width="113"
          height="97"
          data-scroll
          data-scroll-speed="0.05"
          aria-hidden="true"
        />
        <img
          src="/timeline/music-note-2.svg"
          alt=""
          className="absolute z-above max-md:top-[40%] max-md:left-[46%] max-md:w-[14%] max-md:transform-none! md:top-[38%] md:left-[48%] md:w-[6%] xl:w-[7%]"
          width="141"
          height="172"
          data-scroll
          data-scroll-speed="0.08"
          aria-hidden="true"
        />
        <img
          src="/timeline/music-note-3.svg"
          alt=""
          className="absolute z-above max-md:top-[43%] max-md:left-[52%] max-md:w-[13.5%] max-md:transform-none! md:top-[42%] md:left-[52%] md:w-[6%] xl:w-[7.3%]"
          width="157"
          height="179"
          data-scroll
          data-scroll-speed="0.15"
          aria-hidden="true"
        />
        <img
          src="/timeline/trumper-shape.svg"
          alt=""
          className="absolute z-above max-md:top-[45%] max-md:right-[10%] max-md:w-[25%] md:top-[42%] md:left-[28%] md:w-[12%]"
          width="301"
          height="73"
          aria-hidden="true"
        />
        <img
          src="/timeline/gamer-shape.svg"
          alt=""
          className="absolute z-above max-md:top-[57.5%] max-md:left-[-5%] max-md:w-[24%] md:top-[47%] md:left-[4%] md:w-[10%]"
          width="194"
          height="434"
          aria-hidden="true"
        />
        <img
          src="/timeline/joystick.svg"
          alt=""
          className="pointer-events-none absolute z-10 max-md:top-[53%] max-md:right-[2%] max-md:w-[18%] max-md:transform-none! md:top-[55.5%] md:left-[40%] md:w-[7%]"
          width="154"
          height="192"
          data-scroll
          data-scroll-speed="0.15"
          aria-hidden="true"
        />
        <img
          src="/timeline/joystick-shape.svg"
          alt=""
          className="absolute z-above max-md:top-[56%] max-md:right-[-2%] max-md:w-[26%] md:top-[55%] md:left-[53%] md:w-[11%]"
          width="237"
          height="229"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-circle.svg"
          alt=""
          className="absolute z-above max-md:top-[78%] max-md:right-[28%] max-md:w-[9%] max-md:transform-none! md:top-[66%] md:right-[18%] md:w-[3%]"
          width="83"
          height="83"
          data-scroll
          data-scroll-speed="0.15"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-shape-1.svg"
          alt=""
          className="absolute z-above max-md:top-[68%] max-md:right-[50%] max-md:w-[4%] md:top-[60%] md:right-[33%] md:w-[1.5%]"
          width="31"
          height="76"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-shape-2.svg"
          alt=""
          className="absolute z-above max-md:hidden max-md:transform-none! md:top-[64%] md:right-[44%] md:w-[8%]"
          width="160"
          height="148"
          data-scroll
          data-scroll-speed="0.07"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-shape-3.svg"
          alt=""
          className="absolute z-above max-md:top-[78.5%] max-md:right-[51%] max-md:w-[16%] md:top-[66.5%] md:right-[41%] md:w-[7%]"
          width="184"
          height="211"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-shape-4.svg"
          alt=""
          className="absolute z-above max-md:top-[87.75%] max-md:right-[18%] max-md:w-[27%] md:top-[76%] md:right-[62%] md:w-[12%]"
          width="292"
          height="184"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-trace.svg"
          alt=""
          className="absolute z-above max-md:top-[83.5%] max-md:right-[-5%] max-md:w-[44%] md:top-[69%] md:right-[49%] md:w-[18%]"
          width="409"
          height="432"
          aria-hidden="true"
        />
        <img
          src="/timeline/soccer-circle-2.svg"
          alt=""
          className="absolute z-above max-md:top-[84%] max-md:left-[45%] max-md:w-[3%] max-md:transform-none! md:top-[70%] md:left-[19%] md:w-[1%]"
          width="31"
          height="75"
          data-scroll
          data-scroll-speed="0.1"
          aria-hidden="true"
        />

        {/* 3. The Green River SVG Path Drawing Container */}
        <div
          className="c-homepage-timeline_path md:aspect-[1944.2/6151.5]"
          data-scroll="true"
          data-scroll-event-progress="pathProgress"
          data-scroll-offset="-27%,100%"
        >
          {/* Desktop SVG Path */}
          <svg
            ref={desktopSvgRef}
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1944.2 6151.5"
            className="absolute inset-0 h-full w-full max-md:hidden"
            id="desktop-svg"
            preserveAspectRatio="none"
          >
            <path
              ref={mainPathRef}
              fill="none"
              stroke="#8ED462"
              strokeLinecap="round"
              strokeWidth="500"
              d="M1085 250c-868 126.5-961 907-29.5 1453S1397 3353 733 3318s-606-718-53.6-808"
              id="main-path"
            />
            <linearGradient
              id="path-gradient"
              x1="1020.4"
              x2="1550.5"
              y1="2766.3"
              y2="3624.5"
              gradientTransform="matrix(1 0 0 -1 -242 5807.4)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#8ED462" />
              <stop offset=".3" stopColor="#378e43" />
              <stop offset=".7" stopColor="#439745" />
              <stop offset="1" stopColor="#8ED462" />
            </linearGradient>
            <path
              ref={shadowPathRef}
              fill="none"
              stroke="url(#path-gradient)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="500"
              d="M1055.5 1703C1987 2249 1397 3353 733 3318"
              opacity="0"
              id="shadow-path"
            />
            <path
              ref={secondaryPathRef}
              fill="none"
              stroke="#8ED462"
              strokeLinecap="round"
              strokeWidth="500"
              d="M679.3 2510c552.3-90 1689.3 743.4 475.6 1689-985 767.5-234 1313-234 1702.5"
              id="secondary-path"
              style={{ zIndex: 3 }}
            />
          </svg>

          {/* Mobile SVG Path */}
          <svg
            ref={mobileSvgRef}
            aria-hidden="true"
            focusable="false"
            id="mobile-svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 847.9 4471"
            preserveAspectRatio="none"
            className="mr-[-64%] ml-[-50%] max-md:block max-md:aspect-[847/4471] sm:mr-[-54%] sm:ml-[-45%] md:hidden"
          >
            <path
              ref={mobileMainPathRef}
              id="mobile-main-path"
              style={{
                fill: 'none',
                stroke: '#8ED462',
                strokeWidth: 250,
                strokeLinecap: 'round',
              }}
              d="M508,131.1c-474,11.9-357.9,671.3-49,1079.1,308.8,407.8,263,1206.2-79.6,1206.2s-335.9-596.5-5.8-603.4"
            />
            <linearGradient
              id="mobile_shadow_gradient"
              gradientUnits="userSpaceOnUse"
              x1="208.1258"
              y1="2481.6191"
              x2="627.7878"
              y2="2783.1492"
              gradientTransform="matrix(1 0 0 -1 0 4470.0039)"
            >
              <stop offset="0" style={{ stopColor: '#8ED462' }} />
              <stop offset="0.3317" style={{ stopColor: '#368D32' }} />
              <stop offset="0.7356" style={{ stopColor: '#439739' }} />
              <stop offset="1" style={{ stopColor: '#8ED462' }} />
            </linearGradient>
            <path
              ref={mobileShadowPathRef}
              id="mobile-shadow-path"
              style={{
                opacity: 0,
                fill: 'none',
                stroke: 'url(#mobile_shadow_gradient)',
                strokeWidth: 250,
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
              }}
              d="M459,1210.2c308.8,407.8,265.5,1206.2-81.5,1206.2"
            />
            <path
              ref={mobileOverlapEndRef}
              id="mobile-overlap-end"
              style={{
                fill: 'none',
                stroke: '#8ED462',
                strokeWidth: 250,
                strokeLinecap: 'round',
              }}
              d="M373.6,1813 c1.9,0,3.9-0.1,5.8-0.1c335.8,0,514.9,555.2,112.5,1261.5c-326.6,573.2-77.6,980.7-77.6,1271.6"
            />
          </svg>
        </div>

        {/* 4. Timeline End Area: Binoculars, Unicycle, Basketball Player, Clouds & Green Hills */}
        <div className="c-homepage-timeline_end" data-scroll data-scroll-css-progress>
          <RiveCanvas
            src="/rive/binoculars.riv"
            wrapperClassName="absolute z-10 aspect-[1789/1438] max-md:right-[-16%] max-md:bottom-[2%] max-md:w-[73%] md:right-[-8.5%] md:bottom-[2%] md:w-[60%]"
            motionPaused={motionPaused}
          />
          <RiveCanvas
            src="/rive/unicycle.riv"
            wrapperClassName="absolute z-10 aspect-[1694/1594] max-md:bottom-[8%] max-md:left-[16%] max-md:w-[70%] md:bottom-[5%] md:left-[22%] md:w-[54%]"
            motionPaused={motionPaused}
          />
          <RiveCanvas
            src="/rive/basketball_player.riv"
            wrapperClassName="absolute z-10 aspect-[1608/1608] max-md:bottom-[4%] max-md:left-[-15%] max-md:w-[58%] md:bottom-[10%] md:left-[-5%] md:w-[44%]"
            motionPaused={motionPaused}
          />

          <img
            src="/timeline/timeline_end_cloud_1.svg"
            alt=""
            className="c-homepage-timeline_end_cloud_1"
            width="517"
            height="104"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline_end_cloud_2.svg"
            alt=""
            className="c-homepage-timeline_end_cloud_2"
            width="247"
            height="58"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline_end_cloud_3.svg"
            alt=""
            className="c-homepage-timeline_end_cloud_3"
            width="372"
            height="75"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline_end_cloud_4.svg"
            alt=""
            className="c-homepage-timeline_end_cloud_4"
            width="173"
            height="40"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline_end_cloud_5.svg"
            alt=""
            className="c-homepage-timeline_end_cloud_5"
            width="108"
            height="34"
            aria-hidden="true"
          />

          <img
            src="/timeline/timeline-end-green-back.svg"
            alt=""
            className="c-homepage-timeline_end_green_back z-0 max-md:transform-none!"
            width="1512"
            height="432"
            data-scroll
            data-scroll-speed="-0.15"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline-end-green-middle.svg"
            alt=""
            className="c-homepage-timeline_end_green_middle z-20 max-md:transform-none!"
            width="1512"
            height="215"
            data-scroll
            data-scroll-speed="-0.075"
            aria-hidden="true"
          />
          <img
            src="/timeline/timeline-end-green-front.svg"
            alt=""
            className="c-homepage-timeline_end_green_front z-30"
            width="1512"
            height="285"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};

export default MindMarketTimeline;


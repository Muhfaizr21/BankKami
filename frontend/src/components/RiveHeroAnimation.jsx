import React, { useEffect, useRef, useState } from 'react';
import { Rive, Layout, Fit, Alignment } from '@rive-app/canvas';
import MindMarketHeroArt from './MindMarketHeroArt';

/**
 * RiveHeroAnimation
 * Renders the live animated characters from MindMarket's /rive/hero_animation.riv
 * and background /timeline/hero-background-illustration.svg.
 * Instant SVG fallback prevents any flash while Rive compiles WebGL/canvas shaders.
 */
const RiveHeroAnimation = ({ className = '' }) => {
  const canvasRef = useRef(null);
  const [riveLoaded, setRiveLoaded] = useState(false);
  const [riveError, setRiveError] = useState(false);

  useEffect(() => {
    let riveInstance = null;
    let isMounted = true;

    const initRive = () => {
      if (!canvasRef.current) return;

      try {
        const canvas = canvasRef.current;
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = (rect.width || 800) * dpr;
        canvas.height = (rect.height || 540) * dpr;

        riveInstance = new Rive({
          src: '/rive/hero_animation.riv',
          canvas,
          autoplay: true,
          layout: new Layout({
            fit: Fit.Contain,
            alignment: Alignment.BottomCenter,
          }),
          onLoad: () => {
            if (isMounted) {
              setRiveLoaded(true);
              riveInstance?.resizeDrawingSurfaceToCanvas();
            }
          },
          onLoadError: (err) => {
            console.warn('Rive load error, using high-fidelity SVG fallback:', err);
            if (isMounted) setRiveError(true);
          },
        });
      } catch (err) {
        console.warn('Rive initialization exception:', err);
        if (isMounted) setRiveError(true);
      }
    };

    initRive();

    const handleResize = () => {
      if (riveInstance && canvasRef.current) {
        const canvas = canvasRef.current;
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = (rect.width || 800) * dpr;
        canvas.height = (rect.height || 540) * dpr;
        riveInstance.resizeDrawingSurfaceToCanvas();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      isMounted = false;
      window.removeEventListener('resize', handleResize);
      try {
        riveInstance?.cleanup();
      } catch (e) {
        // safe cleanup
      }
    };
  }, []);

  return (
    <div
      className={`c-homepage-timeline_intro_illustration transform-element ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 960,
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
      }}
    >
      <div
        className="c-homepage-timeline_intro_illustration_canvas"
        style={{
          width: '100%',
          aspectRatio: '1430 / 1022',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        {/* Background clouds & yellow noodle squiggle from MindMarket */}
        <img
          src="/timeline/hero-background-illustration.svg"
          alt=""
          className="c-homepage-timeline_intro_illustration_background"
          width="971"
          height="540"
          aria-hidden="true"
          fetchpriority="high"
          style={{
            position: 'absolute',
            top: '0%',
            left: '2%',
            width: '94%',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Live Rive Animated Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Animasi karakter warga bank sampah Bankami"
          style={{
            width: '100%',
            height: '100%',
            display: riveError ? 'none' : 'block',
            position: 'relative',
            zIndex: 3,
            opacity: riveLoaded ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* High-fidelity SVG Fallback rendered instantly if Rive is loading or unavailable */}
        {(!riveLoaded || riveError) && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              zIndex: 2,
            }}
          >
            <MindMarketHeroArt />
          </div>
        )}
      </div>
    </div>
  );
};

export default RiveHeroAnimation;

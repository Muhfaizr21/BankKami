import React, { useEffect, useRef } from 'react';
import { Rive } from '@rive-app/canvas';
import gsap from 'gsap';

if (Rive) {
  try {
    Rive.suppressDeprecationWarnings = ['state-machines-param', 'state-machine-inputs', 'default-state-machine'];
  } catch {
    // ignore
  }
}

const RiveCanvas = ({
  src,
  wrapperClassName = '',
  reveal = true,
  revealDelay = 0.15,
  revealDelayWithPreloader = false,
  revealTranslateX = '0%',
  motionPaused = false,
}) => {
  const canvasRef = useRef(null);
  const innerRef = useRef(null);
  const riveRef = useRef(null);
  const isInViewRef = useRef(false);
  const hasRevealedRef = useRef(false);
  const isReadyToRevealRef = useRef(false);
  const timelineRef = useRef(null);
  const motionPausedRef = useRef(motionPaused);

  motionPausedRef.current = motionPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const inner = innerRef.current;
    if (!canvas || !inner || !src) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const computedDelay = revealDelayWithPreloader && !prefersReduced
      ? revealDelay + (window.innerWidth >= 1000 ? 1.1 : 0.1)
      : revealDelay;

    if (reveal && !prefersReduced) {
      gsap.set(inner, { opacity: 0, scale: 0.75, y: 100, x: revealTranslateX });
      timelineRef.current = gsap
        .timeline({
          paused: true,
          delay: computedDelay,
          onStart: () => {
            hasRevealedRef.current = true;
          },
        })
        .fromTo(
          inner,
          { scale: 0.75, y: 100 },
          { scale: 1, y: 0, duration: 1.75, ease: 'elastic.out(1, 0.3)' }
        )
        .fromTo(
          inner,
          { x: revealTranslateX },
          { x: '0%', duration: 1.75, ease: 'power3.inOut' },
          0
        )
        .fromTo(
          inner,
          { opacity: 0 },
          { opacity: 1, duration: 0.15, ease: 'power1.out' },
          0
        );
    } else {
      hasRevealedRef.current = true;
      gsap.set(inner, { opacity: 1, scale: 1, y: 0, x: '0%' });
    }

    let riveInstance = null;
    try {
      riveInstance = new Rive({
        src,
        canvas,
        autoplay: !prefersReduced && !motionPausedRef.current,
        onLoad: () => {
          if (!riveInstance) return;
          riveInstance.resizeDrawingSurfaceToCanvas();
          if (reveal && isReadyToRevealRef.current && !hasRevealedRef.current && !prefersReduced) {
            timelineRef.current?.play();
          }
          if (prefersReduced || motionPausedRef.current || !isInViewRef.current) {
            riveInstance.stopRendering();
          } else {
            riveInstance.startRendering();
          }
        },
      });
      riveRef.current = riveInstance;
    } catch {
      gsap.set(inner, { opacity: 1, scale: 1, y: 0, x: '0%' });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!prefersReduced && !motionPausedRef.current) {
              riveRef.current?.startRendering();
            }
            if (reveal && !hasRevealedRef.current) {
              isReadyToRevealRef.current = true;
              timelineRef.current?.play();
            }
          } else {
            riveRef.current?.stopRendering();
          }
        });
      },
      { rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(canvas);

    const handleResize = () => {
      riveRef.current?.resizeDrawingSurfaceToCanvas();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      timelineRef.current?.kill();
      timelineRef.current = null;
      riveRef.current?.cleanup();
      riveRef.current = null;
    };
  }, [src, reveal, revealDelay, revealDelayWithPreloader, revealTranslateX]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!riveRef.current) return;
    if (motionPaused || prefersReduced || !isInViewRef.current) {
      riveRef.current.stopRendering();
    } else {
      riveRef.current.startRendering();
    }
  }, [motionPaused]);

  return (
    <div className={`pointer-events-none ${wrapperClassName}`} aria-hidden="true">
      <div ref={innerRef} className="h-full w-full">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </div>
  );
};

export default RiveCanvas;


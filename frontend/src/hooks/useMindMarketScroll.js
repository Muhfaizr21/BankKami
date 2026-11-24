import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export const scrollStore = {
  scroll: 0,
  velocity: 0,
  direction: 1,
  progress: 0,
};

function mapRange(inMin, inMax, outMin, outMax, value) {
  if (inMax === inMin) return outMin;
  return outMin + (((value - inMin) / (inMax - inMin)) * (outMax - outMin) || 0);
}

function parseOffsetToken(token, windowHeight) {
  const clean = (token || '0').trim();
  if (clean.includes('%')) {
    return windowHeight * (Number.parseFloat(clean.replace('%', '').trim()) || 0) * 0.01;
  }
  return Number.parseFloat(clean) || 0;
}

export default function useMindMarketScroll(motionPaused = false, isActive = true) {
  const lenisRef = useRef(null);
  const pausedRef = useRef(motionPaused);
  pausedRef.current = motionPaused;

  useEffect(() => {
    if (typeof window === 'undefined' || !isActive) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateViewportVars = () => {
      const vw = document.documentElement.clientWidth * 0.01;
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vw', `${vw}px`);
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    updateViewportVars();
    document.documentElement.setAttribute('data-scroll-orientation', 'vertical');

    const isTouchDevice =
      'ontouchstart' in window || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

    let lenis = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        smoothWheel: true,
        lerp: 0.1,
        anchors: { offset: -20 },
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ({ scroll, velocity, direction, progress }) => {
        scrollStore.scroll = scroll;
        scrollStore.velocity = velocity;
        scrollStore.direction = direction || 1;
        scrollStore.progress = progress;
      });
    }

    const trackedMap = new Map();

    const setInview = (item) => {
      if (item.isInview) return;
      item.isInview = true;
      item.$el.classList.add(item.scrollClass);
    };

    const setOutOfView = (item) => {
      if (!item.isInview || !item.scrollRepeat) return;
      item.isInview = false;
      item.$el.classList.remove(item.scrollClass);
    };

    const ioObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const item = trackedMap.get(entry.target);
          if (!item) return;
          if (entry.isIntersecting) {
            setInview(item);
          } else {
            setOutOfView(item);
          }
        });
      },
      { rootMargin: '-1px -1px -1px -1px' }
    );

    const buildItem = ($el) => {
      const ds = $el.dataset;
      return {
        $el,
        scrollClass: ds.scrollClass || 'is-inview',
        scrollOffset: ds.scrollOffset || '0,0',
        scrollPosition: ds.scrollPosition || 'start,end',
        scrollCssProgress: ds.scrollCssProgress !== undefined,
        scrollEventProgress: ds.scrollEventProgress || null,
        scrollSpeed:
          ds.scrollSpeed !== undefined && !Number.isNaN(Number.parseFloat(ds.scrollSpeed))
            ? Number.parseFloat(ds.scrollSpeed)
            : null,
        scrollRepeat: ds.scrollRepeat !== undefined,
        scrollIgnoreFold: ds.scrollIgnoreFold !== undefined,
        scrollEnableTouchSpeed: ds.scrollEnableTouchSpeed !== undefined,
        offsetStart: 0,
        height: 0,
        start: 0,
        end: 1,
        isInFold: false,
        translateValue: 0,
        lastProgress: null,
        isInview: false,
      };
    };

    const measureAll = () => {
      updateViewportVars();
      const currentScroll = lenis ? lenis.scroll : window.scrollY;
      const windowHeight = window.innerHeight;

      const nodes = document.querySelectorAll('[data-scroll]');
      nodes.forEach(($el) => {
        if (!trackedMap.has($el)) {
          const newItem = buildItem($el);
          trackedMap.set($el, newItem);
          ioObserver.observe($el);
        }
      });

      trackedMap.forEach((item, $el) => {
        if (!document.body.contains($el)) {
          ioObserver.unobserve($el);
          trackedMap.delete($el);
          return;
        }

        const isSticky = window.getComputedStyle($el).position === 'sticky';
        const prevInlinePos = $el.style.position;
        if (isSticky) {
          $el.style.position = 'relative';
        }
        const rect = $el.getBoundingClientRect();
        if (isSticky) {
          $el.style.position = prevInlinePos;
        }
        item.height = rect.height;
        item.offsetStart = currentScroll + rect.top - item.translateValue;
        item.isInFold = item.offsetStart < windowHeight && !item.scrollIgnoreFold;

        const offsetParts = item.scrollOffset.split(',');
        const startOffsetPx = parseOffsetToken(offsetParts[0] || '0', windowHeight);
        const endOffsetPx = parseOffsetToken(offsetParts[1] || '0', windowHeight);

        const posParts = item.scrollPosition.split(',');
        let startPos = (posParts[0] || 'start').trim();
        const endPos = (posParts[1] || 'end').trim();

        if (item.isInFold) {
          startPos = 'fold';
        }

        if (startPos === 'fold') {
          item.start = 0;
        } else if (startPos === 'middle') {
          item.start = item.offsetStart - windowHeight + startOffsetPx + 0.5 * item.height;
        } else if (startPos === 'end') {
          item.start = item.offsetStart - windowHeight + startOffsetPx + item.height;
        } else {
          item.start = item.offsetStart - windowHeight + startOffsetPx;
        }

        if (endPos === 'start') {
          item.end = item.offsetStart - endOffsetPx;
        } else if (endPos === 'middle') {
          item.end = item.offsetStart - endOffsetPx + 0.5 * item.height;
        } else {
          item.end = item.offsetStart - endOffsetPx + item.height;
        }

        if (item.end <= item.start) {
          item.end = endPos === 'start' ? item.start + 1 : item.start + Math.max(1, item.height);
        }

        if (item.isInFold) {
          setInview(item);
        }
      });
    };

    const observeAll = () => {
      trackedMap.forEach((item) => {
        ioObserver.observe(item.$el);
        if (item.isInFold) {
          setInview(item);
        }
      });
    };

    const renderFrame = (time) => {
      if (lenis && !pausedRef.current && !prefersReduced) {
        lenis.raf(time);
      }

      const currentScroll = lenis && !pausedRef.current ? lenis.scroll : window.scrollY;
      scrollStore.scroll = currentScroll;
      const windowHeight = window.innerHeight;
      const allowSmoothSpeed =
        !isTouchDevice && window.innerWidth >= 1000 && !prefersReduced && !pausedRef.current;

      trackedMap.forEach((item) => {
        const raw = mapRange(item.start, item.end, 0, 1, currentScroll);
        const progress = raw < 0 ? 0 : raw > 1 ? 1 : raw;

        if (progress !== item.lastProgress) {
          item.lastProgress = progress;

          if (item.scrollCssProgress) {
            item.$el.style.setProperty('--progress', progress.toString());
          }

          if (item.scrollEventProgress) {
            window.dispatchEvent(
              new CustomEvent(item.scrollEventProgress, {
                detail: { target: item.$el, progress },
              })
            );
          }

          if (progress > 0 && progress < 1) {
            setInview(item);
          } else if (progress === 0 || progress === 1) {
            setOutOfView(item);
          }
        }

        if (item.scrollSpeed !== null) {
          if (item.scrollEnableTouchSpeed || allowSmoothSpeed) {
            const factor = item.isInFold
              ? Math.max(0, progress)
              : mapRange(0, 1, -1, 1, progress);
            item.translateValue = factor * windowHeight * item.scrollSpeed * -1;
            item.$el.style.transform = `translate3d(0, ${item.translateValue}px, 0)`;
          } else if (item.translateValue !== 0) {
            item.translateValue = 0;
            item.$el.style.transform = 'translate3d(0, 0, 0)';
          }
        }
      });

      rafId = window.requestAnimationFrame(renderFrame);
    };

    measureAll();
    observeAll();

    const delayedMeasure = window.setTimeout(() => {
      measureAll();
      observeAll();
    }, 350);

    const resizeObserver = new ResizeObserver(() => {
      measureAll();
    });
    resizeObserver.observe(document.body);

    window.addEventListener('resize', measureAll);

    let rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(delayedMeasure);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measureAll);
      resizeObserver.disconnect();
      ioObserver.disconnect();
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [isActive]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (motionPaused) {
      lenis.stop();
      // Keep native scrolling active when user pauses smooth motion
      document.documentElement.style.removeProperty('overflow');
    } else {
      lenis.start();
    }
  }, [motionPaused]);

  return lenisRef;
}

'use client';

import {usePathname} from 'next/navigation';
import {useEffect} from 'react';

/**
 * The root layout survives client-side navigation, so scroll observers must be
 * recreated whenever the current route changes. Otherwise every new page is
 * rendered with data-appear elements still invisible until a full refresh.
 */
export default function MotionEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const main = document.getElementById('main-content');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet<Element>();
    let frame = 0;
    let resetFrame = 0;
    let afterResetFrame = 0;

    root.classList.add('motion-ready');

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).classList.add('seen');
            observer?.unobserve(entry.target);
          }
        }, {threshold: 0.08, rootMargin: '0px 0px -22px 0px'})
      : null;

    const register = (parent: ParentNode) => {
      parent.querySelectorAll<HTMLElement>('[data-appear]').forEach(element => {
        if (seen.has(element)) return;
        seen.add(element);
        if (reducedMotion.matches || !observer) {
          element.classList.add('seen');
        } else {
          observer.observe(element);
        }
      });
    };

    if (main) register(main);

    // Handles late-mounted elements (client components, streamed page content).
    const mutations = main && typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {if (main) register(main);})
      : null;
    if (main && mutations) mutations.observe(main, {childList: true, subtree: true});

    const updateParallax = () => {
      frame = 0;
      if (!main) return;
      const elements = main.querySelectorAll<HTMLElement>('[data-depth]');
      const height = window.innerHeight;
      elements.forEach(element => {
        if (reducedMotion.matches) {
          element.style.setProperty('--travel-px', '0px');
          return;
        }
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > height) return;
        const depth = Number(element.dataset.depth || '0.08');
        const distance = -(rect.top + rect.height / 2 - height / 2) * depth;
        element.style.setProperty('--travel-px', `${Math.max(-90, Math.min(90, distance)).toFixed(2)}px`);
      });
    };
    const scheduleParallax = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };

    const alignRoute = () => {
      const rawHash = window.location.hash.slice(1);
      let hash = rawHash;
      try { hash = decodeURIComponent(rawHash); } catch { /* use the original hash */ }
      if (hash) {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({block: 'start', behavior: 'instant'});
      } else {
        window.scrollTo({top: 0, left: 0, behavior: 'instant'});
      }
      scheduleParallax();
    };

    // Run after Next has committed the destination DOM. Also covers navigation
    // into the same path with a different hash.
    resetFrame = requestAnimationFrame(() => {
      afterResetFrame = requestAnimationFrame(alignRoute);
    });

    const onMotionChange = () => {
      if (main) {
        main.querySelectorAll<HTMLElement>('[data-appear]').forEach(element => {
          if (reducedMotion.matches) element.classList.add('seen');
        });
      }
      scheduleParallax();
    };

    window.addEventListener('scroll', scheduleParallax, {passive: true});
    window.addEventListener('resize', scheduleParallax);
    window.addEventListener('hashchange', alignRoute);
    reducedMotion.addEventListener('change', onMotionChange);
    scheduleParallax();

    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resetFrame);
      cancelAnimationFrame(afterResetFrame);
      window.removeEventListener('scroll', scheduleParallax);
      window.removeEventListener('resize', scheduleParallax);
      window.removeEventListener('hashchange', alignRoute);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [pathname]);

  return null;
}

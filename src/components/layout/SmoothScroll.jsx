'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/**
 * Lenis smooth scrolling for the inner pages (the home page starts its own, tied to GSAP).
 * The instance is shared as window.__lenis so menus and buttons can pause it or scroll with it.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.6 });
    window.__lenis = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    let id = 0;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  /* a new page opens at its top: without this, a scroll still gliding on the old page carries on into the new one.
     Back and forward keep the place the browser restores. */
  const path = usePathname();
  const last = useRef(path);
  const back = useRef(false);
  useEffect(() => {
    const onBack = () => (back.current = true);
    addEventListener('popstate', onBack);
    return () => removeEventListener('popstate', onBack);
  }, []);
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    if (!back.current && !location.hash) window.__lenis?.scrollTo(0, { immediate: true, force: true });
    back.current = false;
  }, [path]);
  return null;
}

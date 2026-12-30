'use client';
import { useEffect } from 'react';

/**
 * The About page's scroll effects: the picture beside "Who we work for" follows the text being read, the brass road
 * draws itself, and the founders' portraits rise into view. Without it everything is simply shown.
 */
export default function AboutMotion() {
  useEffect(() => {
    const root = document.querySelector('.ab');
    if (!root) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const articles = [...root.querySelectorAll('.who-tx article')];
    const views = [...root.querySelectorAll('.who-im > div')];
    const road = root.querySelector('.road');

    let queued = false;
    let current = 0;
    const update = () => {
      queued = false;
      const v = innerHeight;
      /* on phones the picture sits above the text, so the reading line is lower */
      const line = innerWidth <= 760 ? v * 0.68 : v / 2;
      let best = 0;
      let gap = Infinity;
      articles.forEach((a, i) => {
        const r = a.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - line);
        if (d < gap) [gap, best] = [d, i];
      });
      if (best !== current) {
        current = best;
        [articles, views].forEach((list) => list.forEach((e, i) => e.classList.toggle('on', i === best)));
      }
      if (!calm) {
        const r = road.getBoundingClientRect();
        const d = (v * 0.92 - r.top) / (r.height + v * 0.12);
        road.style.setProperty('--d', Math.min(1, Math.max(0, d)).toFixed(4));
      }
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    update();

    let io;
    if (!calm) {
      root.classList.add('mo');
      io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            e.target.classList.add('seen');
          }),
        { threshold: 0.25 }
      );
      root.querySelectorAll('.fdr figure').forEach((f) => io.observe(f));
    }
    return () => {
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
      io?.disconnect();
    };
  }, []);
  return null;
}

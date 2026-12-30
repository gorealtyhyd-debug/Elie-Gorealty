'use client';
import { useEffect } from 'react';

/** Numbers marked data-num count up from 0 the first time they come into view ("100+"). */
export default function CountUp({ selector = '[data-num]' }) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const b = e.target;
          const to = +b.dataset.num;
          const comma = b.textContent.includes(',');
          const t0 = performance.now();
          const f = (t) => {
            const k = Math.min(1, (t - t0) / 1600);
            const n = Math.round(to * (1 - Math.pow(1 - k, 3)));
            b.textContent = (comma ? n.toLocaleString('en-IN') : n) + '+';
            if (k < 1) raf = requestAnimationFrame(f);
          };
          b.textContent = '0+';
          raf = requestAnimationFrame(f);
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll(selector).forEach((b) => io.observe(b));
    return () => (io.disconnect(), cancelAnimationFrame(raf));
  }, [selector]);
  return null;
}

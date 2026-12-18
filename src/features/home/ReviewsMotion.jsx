'use client';
import useBehaviour from '@/hooks/useBehaviour';

/**
 * Reviews drift sideways continuously, faster while the page scrolls, and ease to a stop under the pointer or focus.
 * Rows alternate direction. Nothing moves for reduced motion.
 */
function drift({ document, addEventListener, requestAnimationFrame, IntersectionObserver, on }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rows = [...document.querySelectorAll('.gr-row')].map((row, i) => {
    const s = { el: row.firstElementChild, x: 0, dir: i % 2 ? 1 : -1, sp: 0, hold: false, half: 0 };
    on(row, 'mouseenter', () => (s.hold = true));
    on(row, 'mouseleave', () => (s.hold = false));
    on(row, 'focusin', () => (s.hold = true));
    on(row, 'focusout', () => (s.hold = false));
    return s;
  });
  let last = scrollY;
  let vel = 0;
  const measure = () => rows.forEach((s) => (s.half = s.el.scrollWidth / 2));
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  let live = false;
  new IntersectionObserver((e) => (live = e[0].isIntersecting), { rootMargin: '200px' }).observe(
    document.querySelector('.gr-wrap')
  );
  const frame = () => {
    const y = scrollY;
    if (live) {
      vel += (y - last - vel) * 0.12;
      rows.forEach((s) => {
        if (!s.half) return;
        const target = s.hold ? 0 : 0.55 + Math.min(7, Math.abs(vel) * 0.22);
        s.sp += (target - s.sp) * 0.07;
        s.x += s.dir * s.sp;
        if (s.x <= -s.half) s.x += s.half;
        if (s.x > 0) s.x -= s.half;
        s.el.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0)`;
      });
    }
    last = y;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export default function ReviewsMotion() {
  useBehaviour(drift);
  return null;
}

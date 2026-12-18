'use client';
import { useEffect, useRef } from 'react';
import { filmUrl, poster } from '@/lib/media';

/**
 * A silent looping background film. The poster shows at once; the film is chosen for the screen (HD or ultra-HD)
 * and plays only while it is on screen. Nothing plays for visitors who ask for reduced motion.
 */
export default function Film({ film, className, threshold = 0.1, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.src = filmUrl(film);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      { threshold }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [film, threshold]);
  return (
    <video
      ref={ref}
      className={className}
      data-film={film}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster(film)}
      {...rest}
    />
  );
}

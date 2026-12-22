'use client';
import { useEffect, useRef } from 'react';
import { filmUrl } from '@/lib/media';
import Picture from '@/components/ui/Picture';

/** The hero's background film. It plays only while on screen, and not at all for reduced motion. */
export default function HeroFilm({ poster }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
      return;
    }
    v.src = filmUrl('project');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      { threshold: 0.02 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="media">
      <Picture className="poster" src={poster} alt="" aria-hidden="true" fetchPriority="high" />
      <video
        id="heroVid"
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        aria-label="Aerial film of luxury towers at dusk"
      />
    </div>
  );
}

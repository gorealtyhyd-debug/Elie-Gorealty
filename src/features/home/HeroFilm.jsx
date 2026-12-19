'use client';
import { useEffect, useRef, useState } from 'react';
import { filmUrl } from '@/lib/media';
import Picture from '@/components/ui/Picture';

const PLAY = <path d="M7 5v14l12-7z" />;
const PAUSE = (
  <>
    <rect x="6" y="5" width="4" height="14" />
    <rect x="14" y="5" width="4" height="14" />
  </>
);

/** The hero film with its pause button. It plays only while on screen, and not at all for reduced motion. */
export default function HeroFilm({ poster }) {
  const ref = useRef(null);
  const userPaused = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    v.src = filmUrl('project');
    if (reduce) {
      v.removeAttribute('autoplay');
      v.pause();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state, read after the static HTML loads
      setPaused(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => !userPaused.current && (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      { threshold: 0.02 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) {
      userPaused.current = false;
      v.play();
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <>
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
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
      </div>
      <div className="film-ctl">
        <span>Film</span>
        <button id="heroToggle" aria-label={paused ? 'Play background film' : 'Pause background film'} onClick={toggle}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            {paused ? PLAY : PAUSE}
          </svg>
        </button>
      </div>
    </>
  );
}

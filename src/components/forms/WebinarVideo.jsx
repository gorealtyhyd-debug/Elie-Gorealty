'use client';
import { useState } from 'react';
import { webinar } from '@/data/webinar';

/**
 * The webinar on YouTube: its own thumbnail (which has a play button drawn on it), and the video plays in the same
 * place once clicked.
 * Nothing from the player loads before that.
 */
export default function WebinarVideo() {
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState('maxresdefault');

  /* not every video has the large thumbnail; YouTube then sends a tiny grey picture */
  const check = (img) => img?.complete && img.naturalWidth && img.naturalWidth <= 120 && setSize('hqdefault');

  return (
    <div className="eqp-vd">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${webinar.video}?autoplay=1&playsinline=1&rel=0`}
          title={webinar.videoTitle}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play the webinar: ${webinar.videoTitle}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${webinar.video}/${size}.jpg`}
            alt=""
            ref={check}
            onLoad={(e) => check(e.currentTarget)}
            onError={() => setSize('hqdefault')}
          />
        </button>
      )}
    </div>
  );
}

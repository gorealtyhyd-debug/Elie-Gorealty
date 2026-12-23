'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Fragment, useRef, useState } from 'react';
import Picture from '@/components/ui/Picture';

/**
 * Project card (design C2): a photo carousel with a glass panel of facts.
 * The whole card opens the project page; a swipe on the photos does not.
 * `card` comes from cardItem() in lib/listings. `pre` starts it hidden for the reveal, `eager` loads the first photo at once.
 */
export default function ProjectCard({ card: c, pre = false, eager = false, style }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const swiped = useRef(0);
  const x0 = useRef(null);
  const n = c.photos.length;
  const go = (k) => setI(((k % n) + n) % n);
  const stop = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const open = (e) => {
    if (!c.href || e.target.closest('a,button') || Date.now() - swiped.current < 400) return;
    if (e.ctrlKey || e.metaKey) window.open(c.href, '_blank', 'noopener');
    else router.push(c.href);
  };

  const carousel =
    n > 1
      ? {
          tabIndex: 0,
          role: 'region',
          'aria-roledescription': 'carousel',
          'aria-label': `Photos of ${c.name}`,
          onPointerDown: (e) => (x0.current = e.clientX),
          onPointerUp: (e) => {
            if (x0.current === null) return;
            const dx = e.clientX - x0.current;
            x0.current = null;
            if (Math.abs(dx) > 10) swiped.current = Date.now();
            if (Math.abs(dx) > 36) go(i + (dx < 0 ? 1 : -1));
          },
          onPointerCancel: () => (x0.current = null),
          onKeyDown: (e) => {
            if (e.key === 'ArrowRight') go(i + 1);
            if (e.key === 'ArrowLeft') go(i - 1);
            if (e.key === 'Enter' && c.href && e.target === e.currentTarget) router.push(c.href);
          },
        }
      : {};

  return (
    <article
      className={`gc${pre ? ' pre' : ''}${c.href ? ' go' : ''}`}
      data-href={c.href || undefined}
      onClick={open}
      style={style}
    >
      <div className="gc-ph">
        <div className="gc-car" data-gc style={{ '--i': i }} {...carousel}>
          <div className="gc-track">
            {c.photos.map((src, j) => (
              <div className="gc-sl" key={src + j}>
                <Picture sizes="(max-width: 760px) 92vw, 440px" src={src} alt={j ? '' : c.name} loading={eager && !j ? 'eager' : 'lazy'} decoding="async" />
              </div>
            ))}
          </div>
        </div>
        {n > 1 && (
          <>
            <div className="gc-dots">
              {c.photos.map((_, j) => (
                <button
                  key={j}
                  type="button"
                  className={j === i ? 'on' : ''}
                  aria-label={`Photo ${j + 1} of ${n}`}
                  onClick={(e) => (stop(e), go(j))}
                />
              ))}
            </div>
            <button
              type="button"
              className="gc-arr pv"
              aria-label="Previous photo"
              onClick={(e) => (stop(e), go(i - 1))}
            >
              ‹
            </button>
            <button type="button" className="gc-arr nx" aria-label="Next photo" onClick={(e) => (stop(e), go(i + 1))}>
              ›
            </button>
          </>
        )}
      </div>
      <div className="gc-info">
        <div className="gc-bg" aria-hidden="true"></div>
        <h3 className="gc-nm" title={c.name}>
          {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
        </h3>
        {c.by && (
          <p className="gc-by" title={c.by}>
            {c.by.split(' · ').map((t, k) => (
              <span key={t}>{k ? `· ${t} ` : `${t} `}</span>
            ))}
          </p>
        )}
        <p className="gc-cf">{c.config}</p>
        {c.chips.length > 0 && (
          <div className="gc-chips">
            {c.chips.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}
        <div className="gc-ft">
          <span className="gc-rg">
            {c.reg.split(/(?<=,) /).map((t, k) => (
              <Fragment key={t}>
                {k > 0 && ' '}
                <span>{t}</span>
              </Fragment>
            ))}
          </span>
          {c.href ? (
            <Link className="gc-enq" href={c.href} aria-label={`Explore ${c.name}`}>
              Explore<i>→</i>
            </Link>
          ) : (
            <a
              className="gc-enq"
              href={c.ask}
              target="_blank"
              rel="noopener"
              aria-label={`Explore ${c.name}: ask on WhatsApp`}
            >
              Explore<i>→</i>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

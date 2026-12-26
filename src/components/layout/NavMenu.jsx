'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Picture from '@/components/ui/Picture';
import { menus } from '@/data/site';

/** A main menu item with a dropdown (Projects, Services). Opens on hover, click or focus; closes on Escape or a click outside. */
export default function NavMenu({ item, home, on, href }) {
  const ref = useRef(null);
  const timer = useRef(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    addEventListener('keydown', onKey);
    addEventListener('click', onClick);
    return () => {
      clearTimeout(timer.current);
      removeEventListener('keydown', onKey);
      removeEventListener('click', onClick);
    };
  }, []);
  const hover = (v) => {
    if (!matchMedia('(hover: hover)').matches) return;
    clearTimeout(timer.current);
    if (v) setOpen(true);
    else timer.current = setTimeout(() => setOpen(false), 180);
  };
  const label = (
    <>
      {item.label}
      <i aria-hidden="true"></i>
    </>
  );
  const button = { className: `dd-btn${on ? ' on' : ''}`, 'aria-haspopup': 'true', 'aria-expanded': open };

  return (
    <div
      ref={ref}
      className={`dd${open ? ' open' : ''}`}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
    >
      {home && item.home ? (
        <a {...button} href={href} onFocus={() => setOpen(true)}>
          {label}
        </a>
      ) : (
        <button type="button" {...button} onClick={() => setOpen((o) => !o)}>
          {label}
        </button>
      )}
      <div className="dd-panel">
        {menus[item.menu].map((p) => (
          <Link key={p.label} className="dd-row" href={home && p.home ? p.home : p.href} onClick={() => setOpen(false)}>
            <Picture sizes="128px" src={p.img} alt="" loading="lazy" />
            <b>
              {p.label}
              {p.note && <small>{p.note}</small>}
            </b>
            <i aria-hidden="true">→</i>
          </Link>
        ))}
      </div>
    </div>
  );
}

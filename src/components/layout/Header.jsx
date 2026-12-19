'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { nav, projectMenu, site } from '@/data/site';
import Picture from '@/components/ui/Picture';

/**
 * Site header: logo, main menu with the Projects dropdown, call button and Enquire.
 * On the home page (`home`) the links point to in-page anchors. The glass turns light over paper
 * sections and dark over areas marked data-dark (the home page runs its own version of this in its behaviour file).
 */
export default function Header({ home = false, active, onOpenMenu }) {
  const ref = useRef(null);
  const ddRef = useRef(null);
  const [open, setOpen] = useState(false);
  const href = (item) => (home && item.home ? item.home : item.href);

  /* glass theme on scroll: dark over the film and dark bands, light over paper */
  useEffect(() => {
    const hdr = ref.current;
    let queued = false;
    const update = () => {
      queued = false;
      const dark = [...document.querySelectorAll(home ? '.hero,.ribbon,#process,#enquire,[data-dark]' : '[data-dark]')];
      const top = document.querySelector(home ? '.hero' : '.lhero');
      hdr.classList.toggle('scr', top ? top.getBoundingClientRect().bottom < 90 : scrollY > 40);
      const y = hdr.offsetHeight - 22;
      hdr.classList.toggle(
        'lt',
        !dark.some((e) => {
          const r = e.getBoundingClientRect();
          return r.top <= y && r.bottom > y;
        })
      );
    };
    const req = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    addEventListener('load', update);
    update();
    return () => {
      removeEventListener('scroll', req);
      removeEventListener('resize', req);
      removeEventListener('load', update);
    };
  }, [home]);

  /* home page: the menu item of the section in view is marked */
  const [inView, setInView] = useState(null);
  useEffect(() => {
    if (!home) return;
    const ids = nav.map((n) => n.home && n.home.slice(1)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setInView(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    });
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [home]);
  const isOn = (item) => (home ? item.home === '#' + inView : active === item.id);

  /* Projects dropdown: hover, click, Escape, click outside */
  useEffect(() => {
    const dd = ddRef.current;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e) => {
      if (!dd.contains(e.target)) setOpen(false);
    };
    addEventListener('keydown', onKey);
    addEventListener('click', onClick);
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('click', onClick);
    };
  }, [home]);
  const timer = useRef(0);
  const hover = (v) => {
    if (!matchMedia('(hover: hover)').matches) return;
    clearTimeout(timer.current);
    if (v) setOpen(true);
    else timer.current = setTimeout(() => setOpen(false), 180);
  };

  return (
    <header className={home ? 'hdr' : 'hdr lt'} id="hdr" ref={ref}>
      <Link className="brand" href={home ? '#top' : '/'} aria-label="GoRealty Property Hub — home">
        <Picture sizes="200px" className="lw" src={site.logo.white} alt="GoRealty" />
        <Picture sizes="200px" className="ln" src={site.logo.navy} alt="" aria-hidden="true" />
      </Link>
      <nav className="nav hg" aria-label="Primary">
        {nav.map((item) =>
          item.dropdown ? (
            <div
              key={item.id}
              ref={ddRef}
              className={`dd${open ? ' open' : ''}`}
              onMouseEnter={() => hover(true)}
              onMouseLeave={() => hover(false)}
            >
              {home ? (
                <a
                  className={`dd-btn${isOn(item) ? ' on' : ''}`}
                  href={href(item)}
                  aria-haspopup="true"
                  aria-expanded={open}
                  onFocus={() => setOpen(true)}
                >
                  {item.label}
                  <i aria-hidden="true"></i>
                </a>
              ) : (
                <button
                  type="button"
                  className={`dd-btn${isOn(item) ? ' on' : ''}`}
                  aria-haspopup="true"
                  aria-expanded={open}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen((o) => !o);
                  }}
                >
                  {item.label}
                  <i aria-hidden="true"></i>
                </button>
              )}
              <div className="dd-panel">
                {projectMenu.map((p) => (
                  <Link
                    key={p.label}
                    className="dd-row"
                    href={home && p.home ? p.home : p.href}
                    onClick={() => setOpen(false)}
                  >
                    <Picture sizes="320px" src={p.img} alt="" loading="lazy" />
                    <span>
                      <b>{p.label}</b>
                      <small>{p.note}</small>
                    </span>
                    <i aria-hidden="true">→</i>
                  </Link>
                ))}
                <div className="dd-foot">
                  <span>Commercial</span>
                  <em>Coming soon</em>
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.id}
              href={href(item)}
              className={isOn(item) ? 'on' : undefined}
              aria-current={!home && active === item.id ? 'page' : undefined}
            >
              {item.label}
            </Link>
          )
        )}
      </nav>
      <div className="hdr-rt">
        <a className="hdr-ico hg" href={`tel:${site.phone}`} aria-label={`Call ${site.phoneLabel}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
          </svg>
        </a>
        <Link className="pill" href={home ? '#enquire' : '/#enquire'}>
          Enquire now
        </Link>
        <button className="menu-btn hg" id="openMenu" aria-label="Open menu" onClick={onOpenMenu}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M3 8h18M3 16h18" />
          </svg>
        </button>
      </div>
    </header>
  );
}

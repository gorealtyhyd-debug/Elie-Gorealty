'use client';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { menus, nav, site } from '@/data/site';
import Picture from '@/components/ui/Picture';

const ROWS = [
  { id: 'home', label: 'Home', href: '/', home: '#top', icon: 'home' },
  { id: 'projects', label: 'Projects', icon: 'grid', menu: 'projects' },
  { id: 'services', label: 'Services', icon: 'services', menu: 'services' },
  { id: 'journey', label: 'Our Journey', href: '/#process', home: '#process', icon: 'journey' },
  { id: 'faqs', label: 'FAQs', href: '/faqs', icon: 'faq' },
  { id: 'about', label: 'About us', href: '/about', icon: 'about' },
  { id: 'blogs', label: 'Blogs', href: '/blogs', icon: 'blog' },
  nav.find((n) => n.id === 'nri'),
];

/** Full-screen menu for phones and tablets. */
export default function MobileMenu({ open, onClose, home = false, active }) {
  const [subs, setSubs] = useState(null); // which group is open: projects, services or none
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const l = window.__lenis;
    if (l) open ? l.stop() : l.start();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open, onClose]);
  /* Projects and Services are closed each time the menu opens */
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setSubs(null);
  }
  const to = (r) => (home && r.home ? r.home : r.href);

  return (
    /* data-lenis-prevent: smooth scrolling is paused behind the menu and would otherwise block the menu's own scrolling */
    <div className={`sheet${open ? ' open' : ''}`} id="sheet" aria-hidden={!open} data-lenis-prevent>
      <div className="mn-top">
        <Link href={home ? '#top' : '/'} aria-label="GoRealty home" onClick={onClose}>
          <Picture sizes="200px" src={site.logo.navy} alt="GoRealty" />
        </Link>
        <button className="mn-x" id="closeMenu" aria-label="Close menu" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <nav className="mn-bd" aria-label="Menu">
        <div className="mn-k">Menu</div>
        {ROWS.map((r) =>
          r.menu ? (
            <Fragment key={r.id}>
              <button
                className={`mn-row mn-pj${active === r.id ? ' on' : ''}`}
                type="button"
                aria-expanded={subs === r.id}
                aria-controls={`mnSubs-${r.id}`}
                onClick={() => setSubs((v) => (v === r.id ? null : r.id))}
              >
                <span className="mn-ic">
                  <Icon name={r.icon} />
                </span>
                <b>{r.label}</b>
                <span className="cv">
                  <Icon name="chevronDown" />
                </span>
              </button>
              <div className="mn-subs" id={`mnSubs-${r.id}`}>
                <div>
                  {menus[r.menu].map((p) => (
                    <Link key={p.label} className="mn-sub" href={home && p.home ? p.home : p.href} onClick={onClose}>
                      <Icon name={p.icon} />
                      {p.label}
                    </Link>
                  ))}
                </div>
              </div>
            </Fragment>
          ) : (
            <Link key={r.id} className={`mn-row${active === r.id ? ' on' : ''}`} href={to(r)} onClick={onClose}>
              <span className="mn-ic">
                <Icon name={r.icon} />
              </span>
              <b>{r.label}</b>
              <span className="cv">
                <Icon name="chevronRight" />
              </span>
            </Link>
          )
        )}
        <div className="mn-blk">
          <h3>
            Looking for a home? <em>Talk to us.</em>
          </h3>
          <div className="mn-bt">
            <a href={`tel:${site.phone}`}>
              <Icon name="phone" />
              Call
            </a>
            <Link href={home ? '#enquire' : '/#enquire'} onClick={onClose}>
              <Icon name="mail" />
              Enquire
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

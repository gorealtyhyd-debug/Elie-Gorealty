'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Picture from '@/components/ui/Picture';
import { menus } from '@/data/site';

/* The menu that is open now, as its function that closes it at once: only one is ever open. */
let closeCurrent = null;

/** A main menu item with a dropdown (Projects, Services, More). Opens on hover, click or focus; closes on Escape or a click outside.
 * Going from one menu straight to another swaps them at once, with no fade (class "swap"). */
export default function NavMenu({ item, home, on, href }) {
  const ref = useRef(null);
  const timer = useRef(0);
  const hovered = useRef(false); // opened by hovering: the first click then keeps it open
  const [open, setOpen] = useState(false);
  const [swap, setSwap] = useState(false);
  const closeNow = useCallback(() => {
    clearTimeout(timer.current);
    setSwap(true);
    setOpen(false);
  }, []);
  const show = () => {
    clearTimeout(timer.current);
    const other = closeCurrent && closeCurrent !== closeNow;
    if (other) closeCurrent();
    closeCurrent = closeNow;
    if (!open) setSwap(!!other);
    setOpen(true);
  };
  const hide = useCallback(() => {
    if (closeCurrent === closeNow) {
      closeCurrent = null;
      setSwap(false);
    }
    setOpen(false);
  }, [closeNow]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') hide();
    };
    const onClick = (e) => {
      if (!ref.current.contains(e.target)) hide();
    };
    addEventListener('keydown', onKey);
    addEventListener('click', onClick);
    return () => {
      clearTimeout(timer.current);
      if (closeCurrent === closeNow) closeCurrent = null;
      removeEventListener('keydown', onKey);
      removeEventListener('click', onClick);
    };
  }, [hide, closeNow]);
  const hover = (v) => {
    if (!matchMedia('(hover: hover)').matches) return;
    clearTimeout(timer.current);
    if (v) {
      if (!open) hovered.current = true;
      show();
    }
    else timer.current = setTimeout(hide, 120);
  };
  const click = () => {
    if (open && !hovered.current) return hide();
    hovered.current = false;
    show();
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
      className={`dd${open ? ' open' : ''}${swap ? ' swap' : ''}`}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
    >
      {home && item.home ? (
        <a {...button} href={href} onFocus={show}>
          {label}
        </a>
      ) : (
        <button type="button" {...button} onClick={click}>
          {label}
        </button>
      )}
      <div className="dd-panel">
        {menus[item.menu].map((p) => (
          <Link key={p.label} className="dd-row" href={home && p.home ? p.home : p.href} onClick={hide}>
            <Picture sizes="72px" src={p.img} alt="" loading="lazy" />
            <b>{p.label}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Drop-down for the Enquire now popup, in the same style as the country code list.
 * options: [{ value, label, side? }]; `side` is a short note on the right, such as a time.
 */
export default function FormSelect({ id, label, value, options, onChange, className = '' }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const list = useRef(null);
  const at = options.findIndex((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const away = (e) => !box.current.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = () => {
    const r = box.current.getBoundingClientRect();
    const need = Math.min(options.length * 44 + 32, 300);
    setUp(innerHeight - r.bottom < need && r.top > need);
    setActive(Math.max(at, 0));
    setOpen(true);
  };
  const pick = (o) => {
    onChange(o.value);
    setOpen(false);
  };
  const keys = (e) => {
    const last = options.length - 1;
    const move = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    if (!open) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      show();
    } else if (e.key in move) setActive(move[e.key]);
    else if (e.key === 'Enter' || e.key === ' ') pick(options[active]);
    else if (e.key === 'Escape') {
      e.stopPropagation();
      setOpen(false);
    } else {
      if (e.key === 'Tab') setOpen(false);
      return;
    }
    e.preventDefault(); // Escape closes the list, not the whole popup
  };

  return (
    <div className={`eqp-dd ${className}`.trim()} ref={box}>
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-label={`${label}: ${options[at]?.label}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={keys}
      >
        <span>{options[at]?.label}</span>
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          ref={list}
          className={`eqp-dl${up ? ' up' : ''}`}
          data-lenis-prevent
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === at}
              className={i === active ? 'on' : undefined}
              onClick={() => pick(o)}
            >
              {o.label}
              {o.side && <span>{o.side}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

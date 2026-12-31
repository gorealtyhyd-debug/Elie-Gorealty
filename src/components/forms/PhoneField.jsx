'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { countries } from '@/data/countries';

/** Other names people type for a country */
const ALSO = { AE: 'united arab emirates dubai abu dhabi', US: 'united states of america', GB: 'uk england britain' };

const EXAMPLE = { IN: '98765 43210', US: '201 555 0123', AE: '50 123 4567' };

/** Digits of the number without the country code, and without the 0 (or 1) people dial at home. */
export function nationalNumber(value, c) {
  const d = value.replace(/\D/g, '');
  const extra = c.trunk && d.startsWith(c.trunk) && (c.trunk === '0' || d.length > c.max);
  return extra ? d.slice(1) : d;
}

export const phoneOk = (value, c) => {
  const n = nationalNumber(value, c).length;
  return n >= c.min && n <= c.max;
};

export const phoneHint = (c) => {
  const digits = c.min === c.max ? `a ${c.min} digit` : `a ${c.min} to ${c.max} digit`;
  return `Please enter ${digits} number for ${c.name}.`;
};

export function Flag({ c }) {
  return (
    <i
      className="eqp-flag"
      aria-hidden="true"
      style={{ backgroundPosition: `${-(c.flag % 16) * 20}px ${-Math.floor(c.flag / 16) * 20}px` }}
    />
  );
}

/** Phone number with a searchable list of country codes in front. A pasted +971... number picks its own country. */
export default function PhoneField({
  id = 'eqp-phone', // another id when the page has two of these fields
  label = 'Phone / WhatsApp',
  value,
  onChange,
  country,
  onCountry,
  bad,
}) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [maxH, setMaxH] = useState(240);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const panel = useRef(null);
  const list = useRef(null);
  const search = useRef(null);
  const input = useRef(null);

  const found = useMemo(() => {
    const q = query
      .trim()
      .toLowerCase()
      .replace(/^\+|^00/, '');
    if (!q) return countries;
    if (/^\d+$/.test(q)) return countries.filter((c) => c.dial.startsWith(q));
    const starts = (c) => c.name.toLowerCase().startsWith(q) || c.iso.toLowerCase() === q;
    return countries
      .filter((c) => `${c.name} ${ALSO[c.iso] || ''}`.toLowerCase().includes(q) || starts(c))
      .sort((a, b) => starts(b) - starts(a));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    search.current.focus({ preventScroll: true });
    const away = (e) => !box.current.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  /* anywhere on the open list the wheel moves the countries, never the page behind */
  useEffect(() => {
    if (!open) return;
    const el = panel.current;
    const wheel = (e) => {
      if (e.ctrlKey) return; // zooming
      e.preventDefault();
      e.stopPropagation();
      list.current.scrollTop += e.deltaY * (e.deltaMode === 1 ? 20 : 1);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const toggle = () => {
    const r = box.current.getBoundingClientRect();
    /* the room between the header and the phone contact bar; the popup covers both */
    const page = !box.current.closest('dialog');
    const below = innerHeight - r.bottom - ((page && document.querySelector('.cbar')?.offsetHeight) || 0) - 20;
    const above = r.top - (page ? 90 : 20);
    const goUp = below < 310 && above > below;
    setUp(goUp);
    setMaxH(Math.max(132, Math.min(240, (goUp ? above : below) - 70)));
    setQuery('');
    setActive(countries.indexOf(country));
    setOpen(!open);
  };
  const pick = (c) => {
    onCountry(c);
    setOpen(false);
    input.current.focus({ preventScroll: true });
  };
  const keys = (e) => {
    if (e.key === 'ArrowDown') setActive(Math.min(active + 1, found.length - 1));
    else if (e.key === 'ArrowUp') setActive(Math.max(active - 1, 0));
    else if (e.key === 'Enter') found[active] && pick(found[active]);
    else if (e.key === 'Escape') {
      e.stopPropagation();
      setOpen(false);
      input.current.focus({ preventScroll: true });
    } else return;
    e.preventDefault(); // Escape closes the list, not the whole popup
  };

  const type = (v) => {
    const full = v.trim().replace(/^00/, '+');
    if (!full.startsWith('+')) return onChange(v);
    const d = full.replace(/\D/g, '');
    const c = d.startsWith(country.dial) ? country : countries.find((x) => d.startsWith(x.dial));
    if (!c) return onChange(v);
    onCountry(c);
    onChange(d.slice(c.dial.length));
  };

  return (
    <div className={`eqp-f${bad ? ' bad' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="eqp-ph" ref={box}>
        <button
          type="button"
          className="eqp-cc"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${country.name} +${country.dial}`}
          onClick={toggle}
        >
          <Flag c={country} />+{country.dial}
          <svg width="10" height="7" viewBox="0 0 12 8" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M1 1.5l5 5 5-5" strokeWidth="1.6" />
          </svg>
        </button>
        <input
          id={id}
          name="phone"
          type="tel"
          ref={input}
          autoComplete="tel"
          placeholder={EXAMPLE[country.iso] || 'Phone number'}
          value={value}
          onChange={(e) => type(e.target.value)}
          aria-invalid={bad || undefined}
          aria-describedby={bad ? `${id}-err` : undefined}
        />
        {open && (
          <div className={`eqp-cl${up ? ' up' : ''}`} data-lenis-prevent ref={panel}>
            <input
              ref={search}
              type="text"
              role="combobox"
              aria-label="Search country or code"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-activedescendant={found[active] ? `${id}-${found[active].iso}` : undefined}
              autoComplete="off"
              placeholder="Search country or code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={keys}
            />
            <ul id={`${id}-list`} role="listbox" aria-label="Country code" ref={list} style={{ maxHeight: maxH }}>
              {found.map((c, i) => (
                <li
                  key={c.iso}
                  id={`${id}-${c.iso}`}
                  role="option"
                  aria-selected={c === country}
                  className={i === active ? 'on' : undefined}
                  onClick={() => pick(c)}
                >
                  <Flag c={c} />
                  {c.name}
                  <span>+{c.dial}</span>
                </li>
              ))}
            </ul>
            {!found.length && <p>No country found.</p>}
          </div>
        )}
      </div>
      {bad && (
        <span className="eqp-err" id={`${id}-err`}>
          {phoneHint(country)}
        </span>
      )}
    </div>
  );
}

'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Glass drop-down used by the search bars (Location, Type, Budget ...).
 * options: [{ value, label, side?, group? }]. A `group` starts a new heading above that option.
 * The wheel or a finger over the open list scrolls the list, never the page, and the list is never taller
 * than the room it has (it opens upwards when there is more space above).
 * `chip`: a small one-line button that shows the label until something is chosen, then the choice.
 */
export default function SelectMenu({ label, value, options, onChange, display, ariaLabel, id, chip, className = '' }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [maxH, setMaxH] = useState();
  const box = useRef(null);
  const list = useRef(null);
  const btn = useRef(null);
  const current = options.find((o) => o.value === value);

  /* close on a click elsewhere or Escape */
  useEffect(() => {
    if (!open) return;
    const away = (e) => !box.current.contains(e.target) && setOpen(false);
    const key = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current.focus({ preventScroll: true });
      }
    };
    addEventListener('click', away);
    addEventListener('keydown', key);
    return () => {
      removeEventListener('click', away);
      removeEventListener('keydown', key);
    };
  }, [open]);

  /* fit the list to the room it has */
  useLayoutEffect(() => {
    if (!open) return;
    const fit = () => {
      let bottom = innerHeight - (document.querySelector('.cbar')?.offsetHeight || 0); // above the phone contact bar
      for (let p = box.current.parentElement; p && p !== document.body; p = p.parentElement)
        if (getComputedStyle(p).overflowY === 'hidden') bottom = Math.min(bottom, p.getBoundingClientRect().bottom);
      /* the box the list hangs from: the menu itself, or the whole row of chips on phones */
      const r = list.current.offsetParent.getBoundingClientRect();
      const below = bottom - r.bottom - 22;
      const above = r.top - 96;
      const goUp = below < 120 && above > below;
      setUp(goUp);
      setMaxH(Math.max(130, Math.min(380, goUp ? above : below)));
    };
    fit();
    addEventListener('resize', fit);
    const opts = [...list.current.querySelectorAll('[role=option]')];
    (opts.find((x) => x.getAttribute('aria-checked') === 'true') || opts[0])?.focus({ preventScroll: true });
    return () => removeEventListener('resize', fit);
  }, [open]);

  /* the wheel and touch scroll the list only */
  useEffect(() => {
    const menu = list.current;
    const stuck = (dy) => {
      const max = menu.scrollHeight - menu.clientHeight;
      return max <= 1 || (dy < 0 && menu.scrollTop <= 0) || (dy > 0 && menu.scrollTop >= max - 1);
    };
    let y0 = 0;
    const wheel = (e) => {
      e.stopPropagation();
      if (stuck(e.deltaY)) e.preventDefault();
    };
    const start = (e) => {
      y0 = e.touches[0].clientY;
      e.stopPropagation();
    };
    const move = (e) => {
      const y = e.touches[0].clientY;
      const dy = y0 - y;
      y0 = y;
      e.stopPropagation();
      if (e.cancelable && stuck(dy)) e.preventDefault();
    };
    menu.addEventListener('wheel', wheel, { passive: false });
    menu.addEventListener('touchstart', start, { passive: true });
    menu.addEventListener('touchmove', move, { passive: false });
    return () => {
      menu.removeEventListener('wheel', wheel);
      menu.removeEventListener('touchstart', start);
      menu.removeEventListener('touchmove', move);
    };
  }, []);

  const pick = (o) => {
    setOpen(false);
    btn.current.focus({ preventScroll: true });
    onChange(o.value, o);
  };
  const arrows = (e, i) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const opts = [...list.current.querySelectorAll('[role=option]')];
    opts[(i + d + opts.length) % opts.length].focus();
  };

  return (
    <div className={`hsel${open ? ' open' : ''}${up ? ' up' : ''} ${className}`.trim()} id={id} ref={box}>
      <button
        type="button"
        ref={btn}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={chip ? `${label}: ${current?.label}` : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {chip ? (
          <b data-v>{value === 'all' ? label : current?.label}</b>
        ) : (
          <>
            <small>{label}</small>
            <b data-v>{display ?? current?.label}</b>
          </>
        )}
      </button>
      <div
        className="hmenu"
        role="listbox"
        aria-label={ariaLabel || label}
        data-lenis-prevent
        ref={list}
        style={maxH ? { maxHeight: maxH } : undefined}
      >
        {options.map((o, i) => (
          <OptionRow
            key={o.value + i}
            o={o}
            checked={o.value === value}
            onPick={() => pick(o)}
            onKey={(e) => arrows(e, i)}
          />
        ))}
      </div>
    </div>
  );
}

function OptionRow({ o, checked, onPick, onKey }) {
  return (
    <>
      {o.group && <div className="grp">{o.group}</div>}
      <button type="button" role="option" data-v={o.value} aria-checked={checked} onClick={onPick} onKeyDown={onKey}>
        {o.label}
        {o.side !== undefined && <span>{o.side}</span>}
      </button>
    </>
  );
}

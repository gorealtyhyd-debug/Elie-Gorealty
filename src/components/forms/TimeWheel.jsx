'use client';
import { useEffect, useRef } from 'react';

const HOURS = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
const MINUTES = ['00', '15', '30', '45'];
const HALVES = ['AM', 'PM'];
const STEP = 60 / MINUTES.length;

/** 630 as '10:30 AM' */
export const timeText = (value) =>
  `${HOURS[Math.floor(value / 60) % 12]}:${MINUTES[(value % 60) / STEP]} ${HALVES[Math.floor(value / 720)]}`;

/** Any time of the day in steps of 15 minutes, on three wheels as on a phone. `value` is in minutes after midnight. */
export default function TimeWheel({ value, onChange, label }) {
  const half = Math.floor(value / 720);
  const hour = Math.floor(value / 60) % 12;
  const minute = (value % 60) / STEP;
  /* wheels can turn at the same moment, so each one changes the newest value */
  const now = useRef(value);
  useEffect(() => {
    now.current = value;
  }, [value]);
  const put = (part) => {
    const v = now.current;
    const p = { half: Math.floor(v / 720), hour: Math.floor(v / 60) % 12, minute: (v % 60) / STEP, ...part };
    now.current = p.half * 720 + p.hour * 60 + p.minute * STEP;
    onChange(now.current);
  };

  return (
    <div className="tw" role="group" aria-label={label}>
      <Wheel label="Hour" items={HOURS} index={hour} onPick={(i) => put({ hour: i })} loop />
      <Wheel label="Minutes" items={MINUTES} index={minute} onPick={(i) => put({ minute: i })} loop />
      <Wheel label="AM or PM" items={HALVES} index={half} onPick={(i) => put({ half: i })} />
    </div>
  );
}

/** One wheel: scroll, swipe, click a row, or use the arrow keys. A `loop` wheel repeats its rows and has no end. */
function Wheel({ label, items, index, onPick, loop }) {
  const ref = useRef(null);
  const shown = useRef(null); // the row this wheel last reported, so its own changes never move it again
  const rest = useRef(0);
  const n = items.length;
  const copies = loop ? 9 : 1;
  const home = Math.floor(copies / 2) * n;
  const row = () => ref.current.firstElementChild.offsetHeight;

  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    ref.current.scrollTop = (home + index) * row();
  }, [index, home]);
  useEffect(() => () => clearTimeout(rest.current), []);

  const onScroll = () => {
    const el = ref.current;
    const at = Math.max(0, Math.min(n * copies - 1, Math.round(el.scrollTop / row())));
    if (at % n !== shown.current) {
      shown.current = at % n;
      onPick(at % n);
    }
    clearTimeout(rest.current);
    /* once it rests, go back to the middle copy, which looks the same */
    if (loop)
      rest.current = setTimeout(() => {
        const to = (home + (at % n)) * row();
        if (Math.abs(el.scrollTop - to) > 1) el.scrollTop = to;
      }, 160);
  };
  const go = (at) => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ref.current.scrollTo({ top: at * row(), behavior: calm ? 'auto' : 'smooth' });
  };
  const onKeyDown = (e) => {
    const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = index + by;
    if (!loop && !items[next]) return;
    onPick((next + n) % n);
  };

  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={index}
      aria-valuemin={0}
      aria-valuemax={n - 1}
      aria-valuetext={items[index]}
      onScroll={onScroll}
      onKeyDown={onKeyDown}
      data-lenis-prevent
    >
      {Array.from({ length: n * copies }, (_, i) => (
        <span key={i} className={i % n === index ? 'on' : undefined} aria-hidden="true" onClick={() => go(i)}>
          {items[i % n]}
        </span>
      ))}
    </div>
  );
}

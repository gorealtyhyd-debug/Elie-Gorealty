'use client';
import { useState, useSyncExternalStore } from 'react';

const MONTHS_AHEAD = 2;
const noop = () => () => {};
/** Today at midnight in the visitor's browser. Unknown (null) in the built page, so a page built last week never shows last week. */
const useToday = () =>
  useSyncExternalStore(
    noop,
    () => new Date().setHours(0, 0, 0, 0),
    () => null
  );

export const dayLabel = (d) =>
  d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** One month at a time, from tomorrow until the end of the month after next. `value` is a Date or null. */
export default function DayPicker({ value, onChange, bad }) {
  const today = useToday();
  const [step, setStep] = useState(0);
  if (today === null) return <div className="hn-days" />;

  const now = new Date(today);
  /* on the last day of a month there is nothing left to choose in it */
  const skip = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getMonth() !== now.getMonth() ? 1 : 0;
  const first = new Date(now.getFullYear(), now.getMonth() + skip + step, 1);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: count }, (_, i) => new Date(first.getFullYear(), first.getMonth(), i + 1));

  return (
    <div className="hn-days" role="group" aria-label="Preferred date" aria-describedby={bad ? 'hn-missing' : undefined}>
      <div className="hn-month">
        <b aria-live="polite">{first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b>
        <button type="button" aria-label="Previous month" disabled={step === 0} onClick={() => setStep(step - 1)}>
          ‹
        </button>
        <button
          type="button"
          aria-label="Next month"
          disabled={step === MONTHS_AHEAD}
          onClick={() => setStep(step + 1)}
        >
          ›
        </button>
      </div>
      <div className="hn-grid">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <i key={i} aria-hidden="true">
            {d}
          </i>
        ))}
        {days.map((d, i) => (
          <button
            key={d.getTime()}
            type="button"
            style={i ? undefined : { gridColumnStart: ((d.getDay() + 6) % 7) + 1 }}
            disabled={d.getTime() <= today}
            aria-pressed={value?.getTime() === d.getTime()}
            aria-label={dayLabel(d)}
            onClick={() => onChange(d)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

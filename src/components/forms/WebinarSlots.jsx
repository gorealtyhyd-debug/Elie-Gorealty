'use client';
import { useState } from 'react';
import { country as byIso } from '@/data/countries';
import { INDIA, cityOf, clock, longDate, weekday } from '@/lib/webinar';
import { Flag } from '@/components/forms/PhoneField';
import FormSelect from '@/components/forms/FormSelect';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const pad = (n) => String(n).padStart(2, '0');
const monthName = (m) =>
  new Date(`${m}-01T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', month: 'long', year: 'numeric' });

/** One month at a time, with the open days to choose from: [{ date, times: [Date] }]. Without onDate it only shows. */
export function MonthCalendar({ days, date, onDate }) {
  const months = [...new Set(days.map((d) => d.date.slice(0, 7)))];
  const [month, setMonth] = useState(date?.slice(0, 7) || months[0]);
  const at = months.indexOf(month);
  /* a new date from outside, such as the time wheel moving on to tomorrow, brings its month */
  const [last, setLast] = useState(date);
  if (date !== last) {
    setLast(date);
    if (date) setMonth(date.slice(0, 7));
  }

  const [y, m] = month.split('-').map(Number);
  const blanks = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();

  return (
    <div className="eqp-cal">
      <div className="eqp-mh">
        <b aria-live="polite">{monthName(month)}</b>
        {onDate && (
          <>
            <button
              type="button"
              aria-label="Previous month"
              disabled={at <= 0}
              onClick={() => setMonth(months[at - 1])}
            >
              <Arrow d="m15 5-7 7 7 7" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              disabled={at >= months.length - 1}
              onClick={() => setMonth(months[at + 1])}
            >
              <Arrow d="m9 5 7 7-7 7" />
            </button>
          </>
        )}
      </div>
      <div className="eqp-mg">
        {DAYS.map((d) => (
          <small key={d} aria-hidden="true">
            {d}
          </small>
        ))}
        {Array.from({ length: count }, (_, i) => {
          const key = `${month}-${pad(i + 1)}`;
          const day = days.find((d) => d.date === key);
          const style = i ? undefined : { gridColumnStart: blanks + 1 };
          return day && onDate ? (
            <button
              key={key}
              type="button"
              style={style}
              aria-pressed={key === date}
              aria-label={longDate(day.times[0], INDIA)}
              onClick={() => onDate(key)}
            >
              {i + 1}
            </button>
          ) : (
            <span key={key} style={style} className={day ? 'on' : undefined}>
              {i + 1}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Month calendar with the open days, and the times on the chosen day in India and in the visitor's city. */
export default function WebinarSlots({ days, date, onDate, slot, onSlot, country, zone, onZone, bad }) {
  const times = days.find((d) => d.date === date)?.times || [];

  return (
    <div className="eqp-slots">
      <MonthCalendar days={days} date={date} onDate={onDate} />
      <div className={`eqp-tz${zone ? '' : ' one'}`}>
        <div className="eqp-tzh">
          <span>
            <Flag c={byIso('IN')} />
            India
          </span>
          {zone && (
            <span>
              <Flag c={country} />
              {country.zones.length > 1 ? (
                <FormSelect
                  id="eqp-city"
                  label="Your city"
                  value={zone}
                  onChange={onZone}
                  options={[...new Set([...country.zones, zone])].map((z) => ({
                    value: z,
                    label: cityOf(z),
                    side: times[0] && (slot || times[0]) && clock(slot || times[0], z),
                  }))}
                />
              ) : (
                cityOf(zone)
              )}
            </span>
          )}
        </div>
        <div role="radiogroup" aria-label="Webinar time" className="eqp-tl">
          {times.map((t) => (
            <label key={t.getTime()}>
              <input
                type="radio"
                name="slot"
                checked={slot?.getTime() === t.getTime()}
                onChange={() => onSlot(t)}
                aria-label={`${clock(t, INDIA)} in India${zone ? `, ${clock(t, zone)} in ${cityOf(zone)}` : ''}`}
              />
              <span>{clock(t, INDIA)}</span>
              {zone && (
                <span>
                  {clock(t, zone)}
                  {weekday(t, zone) !== weekday(t, INDIA) && <em> {weekday(t, zone)}</em>}
                </span>
              )}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="m6 12.5 4 4 8-9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </label>
          ))}
        </div>
        {bad && <span className="eqp-err">Please choose a webinar time.</span>}
      </div>
    </div>
  );
}

const Arrow = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path d={d} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

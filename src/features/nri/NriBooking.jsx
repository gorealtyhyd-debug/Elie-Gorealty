'use client';
import { useState } from 'react';
import Link from 'next/link';
import { nriInterest } from '@/data/home';
import { nriCities } from '@/data/nri';
import { webinar } from '@/data/webinar';
import { INDIA, clock, dateIn, longDate, momentIn, weekday } from '@/lib/webinar';
import { useCity } from '@/features/nri/NriClock';

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const pad = (n) => String(n).padStart(2, '0');
const addMonths = (month, n) => {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};
const label = (iso, options) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });

/** Any date and any time, in the visitor's own city. "Book this time" opens the NRI form with that time filled in. */
export default function NriBooking() {
  const { zone, setZone, city, now } = useCity();
  const [picked, setPicked] = useState(null);
  const [time, setTime] = useState('08:30');
  const [shown, setShown] = useState(null);
  if (!now) return <div className="nr-book" aria-busy="true" />;

  const today = dateIn(now, zone);
  const date = picked || dateIn(new Date(now.getTime() + 2 * 24 * 3600 * 1000), zone);
  const first = today.slice(0, 7);
  const last = addMonths(first, webinar.monthsAhead);
  const month = shown || date.slice(0, 7);
  const [y, m] = month.split('-').map(Number);
  const blanks = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();

  const slot = time ? momentIn(date, time, zone) : null;
  const tooSoon = slot && slot.getTime() < now.getTime() + webinar.noticeHours * 3600 * 1000;

  return (
    <div className="nr-book">
      <div className="nr-date" aria-hidden="true">
        {label(date, { weekday: 'long' })}
        <b>{Number(date.slice(8))}</b>
        {label(date, { month: 'long', year: 'numeric' })}
      </div>
      <div className="nr-cal">
        <div className="nr-mon">
          <button
            type="button"
            aria-label="Previous month"
            disabled={month <= first}
            onClick={() => setShown(addMonths(month, -1))}
          >
            ←
          </button>
          <b aria-live="polite">{label(`${month}-01`, { month: 'long', year: 'numeric' })}</b>
          <button
            type="button"
            aria-label="Next month"
            disabled={month >= last}
            onClick={() => setShown(addMonths(month, 1))}
          >
            →
          </button>
        </div>
        <div className="nr-days">
          {DAYS.map((d) => (
            <small key={d} aria-hidden="true">
              {d}
            </small>
          ))}
          {Array.from({ length: count }, (_, i) => {
            const day = `${month}-${pad(i + 1)}`;
            return (
              <button
                key={day}
                type="button"
                style={i ? undefined : { gridColumnStart: blanks + 1 }}
                aria-label={label(day, { weekday: 'long', day: 'numeric', month: 'long' })}
                aria-pressed={day === date}
                disabled={day < today}
                onClick={() => setPicked(day)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
      <div className="nr-when">
        <label>
          Your city
          <select value={zone} onChange={(e) => setZone(e.target.value)}>
            {nriCities.map(([name, z]) => (
              <option key={z} value={z}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Any time
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
        <p aria-live="polite">
          {!slot && 'Please choose a time.'}
          {tooSoon && `Please choose a time at least ${webinar.noticeHours} hours from now.`}
          {slot && !tooSoon && (
            <>
              {'You chose '}
              <b>
                {longDate(slot, zone)}, {clock(slot, zone)}
              </b>
              {` in ${city}. That is ${weekday(slot, INDIA)} ${clock(slot, INDIA)} in Hyderabad.`}
            </>
          )}
        </p>
        {slot && !tooSoon ? (
          <Link
            className="sv-btn nr-ink"
            href="/#enquire"
            data-project={nriInterest}
            data-slot={slot.toISOString()}
            data-zone={zone}
          >
            Book this time <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <button type="button" className="sv-btn nr-ink" disabled>
            Book this time
          </button>
        )}
      </div>
    </div>
  );
}

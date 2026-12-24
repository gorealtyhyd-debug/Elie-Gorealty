'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { deskHours, nriCities } from '@/data/nri';
import { INDIA, clock, openDays, visitorZone, weekday } from '@/lib/webinar';

const City = createContext(null);

/** Remembers the city chosen in the hero, so the webinar times further down follow it. */
export function NriCity({ children }) {
  const [zone, setZone] = useState(nriCities[0][1]);
  const [now, setNow] = useState(null); // set in the browser only: the page itself is built once, ahead of time
  useEffect(() => {
    const start = setTimeout(() => {
      const own = visitorZone();
      if (nriCities.some(([, z]) => z === own)) setZone(own);
      setNow(new Date());
    });
    const tick = setInterval(() => setNow(new Date()), 10000);
    return () => {
      clearTimeout(start);
      clearInterval(tick);
    };
  }, []);
  const city = nriCities.find(([, z]) => z === zone)[0];
  return <City.Provider value={{ zone, setZone, city, now }}>{children}</City.Provider>;
}

/** An India time of day ('09:00') on the India date of `now`. */
const indiaTime = (now, time) => {
  const date = new Date(now.getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  return new Date(`${date}T${time}:00+05:30`);
};

/** Two live clocks, the visitor's city and Hyderabad, and when the desk can be reached from there. */
export function NriClock() {
  const { zone, setZone, city, now } = useContext(City);
  const opens = now && indiaTime(now, deskHours.opens);
  const closes = now && indiaTime(now, deskHours.closes);
  const isOpen = now && now >= opens && now < closes;
  const face = (tz) => (now ? clock(now, tz) : '–:–');
  const day = (tz) => (now ? weekday(now, tz) : '\u00a0');
  return (
    <div className="nr-clk">
      <div className="nr-faces">
        <div>
          <span>{city}</span>
          <b>{face(zone)}</b>
          <small>{day(zone)}</small>
        </div>
        <div>
          <span>Hyderabad</span>
          <b>{face(INDIA)}</b>
          <small>{day(INDIA)}</small>
        </div>
        <p>
          <strong>{now ? (isOpen ? 'We are open now' : 'We are closed right now') : 'Open every day'}</strong>
          {now
            ? `Call or WhatsApp us from ${clock(opens, zone)} to ${clock(closes, zone)}, ${city} time, every day.`
            : 'Call or WhatsApp us at a time that suits you.'}
        </p>
      </div>
      <div className="nr-cities" role="group" aria-label="Your city">
        {nriCities.map(([name, z]) => (
          <button key={z} type="button" aria-pressed={z === zone} onClick={() => setZone(z)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** The next four webinars: each start time in the visitor's city, with India time beside it. */
export function NriSlots() {
  const { zone, city, now } = useContext(City);
  const next = now && openDays(now).flatMap((d) => d.times).slice(0, 4);
  if (now && !next.length) return <p className="nr-next">New dates are coming soon. Ask us for the next session.</p>;
  return (
    <div className="nr-slots">
      <div className="nr-sh">
        <span>{city}</span>
        <span>India</span>
      </div>
      <ul>
        {(next || [0, 1, 2, 3]).map((t, i) => (
          <li key={i}>
            <b>{next ? `${weekday(t, zone)} ${clock(t, zone)}` : '–'}</b>
            <span>{next ? `${weekday(t, INDIA)} ${clock(t, INDIA)}` : '–'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

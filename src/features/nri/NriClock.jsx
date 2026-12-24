'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { nriCities } from '@/data/nri';
import { INDIA, clock, visitorZone } from '@/lib/webinar';

const City = createContext(null);
export const useCity = () => useContext(City);

/** Remembers the visitor's city, so the clock at the top and the webinar calendar show the same one. */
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

/** The time right now in that time zone. */
export function TimeIn({ zone }) {
  const { now } = useCity();
  return now ? clock(now, zone) : '–:–';
}

/** Under the word HOME: the time in the visitor's city, and the time in Hyderabad. */
export function NriClocks() {
  const { zone, city } = useCity();
  return (
    <div className="nr-clk">
      <p>
        <b>
          <TimeIn zone={zone} />
        </b>
        <span>{city}</span>
      </p>
      <p>
        <b>
          <TimeIn zone={INDIA} />
        </b>
        <span>Hyderabad</span>
      </p>
    </div>
  );
}

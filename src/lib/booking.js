import { site } from '@/data/site';
import { booking } from '@/data/booking';
import { minutesInIndia, openDays } from '@/lib/webinar';

const LENGTH = booking.minutes * 60 * 1000;

/** The same rule as in the Google script: a Gmail address, typed correctly. */
export const gmailOk = (s) => /^[a-z0-9](?:[a-z0-9.+_-]{0,62}[a-z0-9])?@gmail\.com$/i.test(s.trim());

const call = async (options, ms) => {
  const r = await fetch(site.bookingUrl, { ...options, signal: AbortSignal.timeout?.(ms) });
  return r.json();
};

/** The times already taken, [[start, end]] in milliseconds. When they cannot be read nothing counts as taken (booking checks again). */
export async function busyTimes() {
  try {
    return (await call({}, 15000)).busy || [];
  } catch {
    return [];
  }
}

const KEY = 'gr-private-meeting';

/** A meeting booked without a Gmail exists only on this page, so the tab keeps it in case the form is closed too early. */
export const saveMeeting = (m) => {
  try {
    if (m) sessionStorage.setItem(KEY, JSON.stringify(m));
    else sessionStorage.removeItem(KEY);
  } catch {}
};
export const savedMeeting = () => {
  try {
    const m = JSON.parse(sessionStorage.getItem(KEY));
    return m && m.start + LENGTH > Date.now() ? m : null;
  } catch {
    return null;
  }
};

/** The days and times of data/booking.js, without the taken ones. */
export const freeDays = (taken) =>
  openDays(new Date(), booking)
    .map((d) => ({
      ...d,
      times: d.times.filter((t) => !taken.some(([from, to]) => t.getTime() < to && t.getTime() + LENGTH > from)),
    }))
    .filter((d) => d.times.length);

/** The free time closest to `minutes` after midnight on a day with free times. */
export const nearestTime = (times, minutes) =>
  times.reduce((a, b) => (Math.abs(minutesInIndia(b) - minutes) < Math.abs(minutesInIndia(a) - minutes) ? b : a));

/**
 * Creates the meeting (`email` may be empty on Zoom): { ok, link, ics } (ics: its id for the calendar file)
 * or { ok: false, error: taken | limit | invalid | failed }.
 * Sent as plain text, because the Google script cannot answer the browser's extra check for JSON requests.
 */
export async function bookMeeting({ id, email, start, platform }) {
  try {
    return await call({ method: 'POST', body: JSON.stringify({ id, email, start: start.getTime(), platform }) }, 40000);
  } catch {
    return { ok: false, error: 'failed' };
  }
}

const stamp = (d) => d.toISOString().replace(/[-:]|\.\d+/g, '');

/** "Add to calendar" pages with the meeting filled in. */
export function calendarLinks({ start, link, ics }) {
  const end = new Date(start.getTime() + LENGTH);
  const google = new URLSearchParams({
    action: 'TEMPLATE',
    text: booking.title,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: `Join: ${link}`,
    location: link,
  });
  /* Outlook shows a "+" as it is, so spaces have to be %20 */
  const outlook = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: booking.title,
    startdt: start.toISOString(),
    enddt: end.toISOString(),
    body: `Join: ${link}`,
    location: link,
  });
  return {
    google: `https://calendar.google.com/calendar/render?${google}`,
    outlook: `https://outlook.live.com/calendar/0/deeplink/compose?${outlook.toString().replace(/\+/g, '%20')}`,
    iphone: `${site.bookingUrl}?ics=${ics}`,
  };
}

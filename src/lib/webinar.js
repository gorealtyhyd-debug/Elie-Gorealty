import { webinar } from '@/data/webinar';

/* Dates are 'YYYY-MM-DD' in India time. India has one time zone, 5:30 ahead of UTC all year. */
const IST = 5.5 * 3600 * 1000;
const DAY = 24 * 3600 * 1000;
export const INDIA = 'Asia/Kolkata';

const at = (date, time) => new Date(Date.parse(`${date}T${time}:00Z`) - IST);

/** The times still open for booking: [{ date, times: [Date] }], soonest first. `plan`: the webinar, or the private meetings. */
export function openDays(now = new Date(), plan = webinar) {
  const { days, times, special, monthsAhead, noticeHours } = plan;
  const today = Date.parse(new Date(now.getTime() + IST).toISOString().slice(0, 10));
  const from = now.getTime() + noticeHours * 3600 * 1000;
  const t = new Date(today);
  const last = Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + monthsAhead + 1, 0);
  const out = [];
  for (let day = today; day <= last; day += DAY) {
    const d = new Date(day);
    const date = d.toISOString().slice(0, 10);
    const starts = (special[date] ?? (days.includes(d.getUTCDay()) ? times : []))
      .map((t) => at(date, t))
      .filter((t) => t.getTime() >= from);
    if (starts.length) out.push({ date, times: starts });
  }
  return out;
}

/** '2027-01-09', the day in India */
export const dateInIndia = (d) => new Date(d.getTime() + IST).toISOString().slice(0, 10);

/** Minutes after midnight in India */
export const minutesInIndia = (d) => ((d.getTime() + IST) % DAY) / 60000;

/** '7:00 pm' in that time zone */
export const clock = (d, timeZone) =>
  d.toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).toLowerCase();

/** 'Saturday 9 January' in that time zone */
export const longDate = (d, timeZone) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long', day: 'numeric', month: 'long' })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return `${p.weekday} ${p.day} ${p.month}`;
};

export const weekday = (d, timeZone) => d.toLocaleDateString('en-GB', { timeZone, weekday: 'short' });

/** 'America/New_York' as 'New York' */
export const cityOf = (zone) => zone.split('/').pop().replace(/_/g, ' ');

/** The visitor's own time zone, or '' when the browser does not say. */
export const visitorZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
};

/** The date in that time zone, 'YYYY-MM-DD' */
export const dateIn = (d, timeZone) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return `${p.year}-${p.month}-${p.day}`;
};

/** How far that time zone is ahead of UTC at that moment, in milliseconds. */
const offset = (d, timeZone) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
      .formatToParts(d)
      .map((x) => [x.type, Number(x.value)])
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(d.getTime() / 60000) * 60000;
};

/** The moment when a clock in that time zone shows this date and time: momentIn('2027-01-09', '08:30', 'America/New_York') */
export const momentIn = (date, time, timeZone) => {
  const wall = Date.parse(`${date}T${time}:00Z`);
  const guess = wall - offset(new Date(wall), timeZone);
  return new Date(wall - offset(new Date(guess), timeZone));
};

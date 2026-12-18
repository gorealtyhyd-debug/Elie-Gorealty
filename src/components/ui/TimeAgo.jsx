'use client';
import { useEffect, useState } from 'react';

/** "3 months ago", worked out in the visitor's browser so it stays right long after the site was built. */
export function ago(d, now = Date.now()) {
  const days = Math.max(1, Math.round((now - new Date(d)) / 864e5));
  if (days < 7) return days === 1 ? 'a day ago' : days + ' days ago';
  if (days < 30) {
    const w = Math.round(days / 7);
    return w <= 1 ? 'a week ago' : w + ' weeks ago';
  }
  if (days < 365) {
    const m = Math.round(days / 30.4);
    return m <= 1 ? 'a month ago' : m + ' months ago';
  }
  const y = Math.round(days / 365);
  return y <= 1 ? 'a year ago' : y + ' years ago';
}

export default function TimeAgo({ date }) {
  const [text, setText] = useState(() =>
    new Date(date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
  );
  // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state, read after the static HTML loads
  useEffect(() => setText(ago(date)), [date]);
  return <time dateTime={date}>{text}</time>;
}

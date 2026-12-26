'use client';
import { useState } from 'react';
import { promises } from '@/data/hni';
import Gold from './Gold';
import HniIcon from './HniIcon';

const MARKS = Array.from({ length: 60 }, (_, i) => i);

/** The privacy promise: a gold dial with six promises. Point to one, or press it, to read it. */
export default function PrivacyDial() {
  const [on, setOn] = useState(0);
  return (
    <div className="hn-turn">
      <div className="hn-dial">
        <svg viewBox="0 0 500 500" aria-hidden="true">
          <Gold id="hn-dial-gold" />
          <circle cx="250" cy="250" r="246" fill="url(#hn-dial-gold)" />
          <circle cx="250" cy="250" r="226" fill="#101c33" />
          {MARKS.map((i) => (
            <path
              key={i}
              d={i % 10 ? 'M250 34V46' : 'M250 30V62'}
              stroke="#e9d3a8"
              strokeWidth={i % 10 ? 1.5 : 3}
              transform={`rotate(${i * 6} 250 250)`}
            />
          ))}
          <circle cx="250" cy="250" r="112" fill="url(#hn-dial-gold)" />
          <circle cx="250" cy="250" r="100" fill="#15233d" stroke="#6d512a" />
        </svg>
        {promises.map(([icon, title], i) => (
          <button
            key={title}
            type="button"
            style={{ '--a': `${i * 60}deg` }}
            aria-pressed={on === i}
            aria-label={title}
            onClick={() => setOn(i)}
            onFocus={() => setOn(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}
          >
            <HniIcon name={icon} />
          </button>
        ))}
        <b aria-hidden="true">{on + 1}</b>
      </div>
      <div>
        <p className="hn-lb">The privacy promise</p>
        <h2>
          {'Your privacy is not a feature. '}
          <em>It is our operating principle.</em>
        </h2>
        {/* all six stay in the page, stacked, so the text never jumps and search engines read them all */}
        <ul className="hn-answers">
          {promises.map(([, title, text], i) => (
            <li key={title} className={on === i ? 'on' : undefined}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

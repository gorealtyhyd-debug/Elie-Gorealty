'use client';
import { useEffect, useRef, useState } from 'react';

const TURN = 4200;

/**
 * The advisory services as a deck of cards: the chosen card stands in front, the others wait behind it on both sides.
 * It turns by itself while it is on screen, pauses under the mouse or the keyboard, and stops for good once the
 * visitor picks a card, presses a name or swipes. `cards` = [{ title, question, text, photo }], photo being an element.
 */
export default function ServiceDeck({ cards }) {
  const n = cards.length;
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(false);
  const ref = useRef(null);
  const touch = useRef(null);

  const pick = (i) => {
    setPicked(true);
    setAt((i + n) % n);
  };

  useEffect(() => {
    const deck = ref.current;
    if (picked || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.35 });
    io.observe(deck);
    const timer = setInterval(() => {
      if (seen && !document.hidden && !deck.matches(':hover, :focus-within')) setAt((i) => (i + 1) % n);
    }, TURN);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [picked, n]);

  const onTouchEnd = (e) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from[0];
    const dy = e.changedTouches[0].clientY - from[1];
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) pick(at + (dx < 0 ? 1 : -1));
  };

  return (
    <div ref={ref}>
      <ul
        className="cm-deck"
        onTouchStart={(e) => (touch.current = [e.touches[0].clientX, e.touches[0].clientY])}
        onTouchEnd={onTouchEnd}
      >
        {cards.map((c, i) => {
          const o = ((i - at + n + n / 2) % n) - n / 2; // places from the front card: -4 ... 3
          return (
            <li
              key={c.title}
              className={o ? undefined : 'on'}
              style={{ '--o': o, '--a': Math.abs(o), zIndex: 20 - Math.abs(o) }}
              onClick={o ? () => pick(i) : undefined}
            >
              <figure>{c.photo}</figure>
              <div className="tx">
                <h3>{c.title}</h3>
                <p className="q">{c.question}</p>
                <p>{c.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="cm-names">
        {cards.map((c, i) => (
          <button key={c.title} type="button" aria-pressed={i === at} onClick={() => pick(i)}>
            {c.title}
          </button>
        ))}
      </div>
    </div>
  );
}

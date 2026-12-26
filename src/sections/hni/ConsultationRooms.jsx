'use client';
import { useState } from 'react';
import Picture from '@/components/ui/Picture';
import { rooms } from '@/data/hni';

/** Private consultation rooms. Laptops: point to a room, or press it, and it fills the section. Phones: three framed pictures. */
export default function ConsultationRooms({ meeting }) {
  const [on, setOn] = useState(0);
  return (
    <section className="hn hn-room dark" id="consultation-rooms" data-dark>
      {rooms.map((r, i) => (
        <Picture
          key={r.title}
          className={`hn-bg${on === i ? ' on' : ''}`}
          src={r.img}
          alt=""
          loading="lazy"
          sizes="100vw"
        />
      ))}
      <div className="hn-hd">
        <p className="hn-lb">Private consultation rooms</p>
        <h2>
          {'Important decisions deserve '}
          <em>the right setting.</em>
        </h2>
        <p className="hn-sb">
          If you prefer to meet face to face, we arrange a private consultation in a dedicated meeting space.
        </p>
        <a className="hn-btn" href={meeting}>
          Request a meeting
        </a>
      </div>
      <div className="hn-pick">
        {rooms.map((r, i) => (
          <button
            key={r.title}
            type="button"
            aria-pressed={on === i}
            onClick={() => setOn(i)}
            onFocus={() => setOn(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}
          >
            <Picture src={r.img} alt="" loading="lazy" sizes="100px" style={{ objectPosition: r.at }} />
            <span>
              <b>{r.title}</b>
              {r.text}
            </span>
          </button>
        ))}
      </div>
      <ul className="hn-walls">
        {rooms.map((r) => (
          <li key={r.title}>
            <div className="hn-frame">
              <Picture src={r.img} alt="" loading="lazy" sizes="100vw" style={{ objectPosition: r.at }} />
            </div>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

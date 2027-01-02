'use client';
import { useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { contactEmail, contactOffices } from '@/data/contact';

/** The offices, and one map that shows the office chosen in the list. */
export default function Offices() {
  const [shown, setShown] = useState(contactOffices[0]);
  const map = useRef(null);
  const show = (o) => {
    setShown(o);
    /* phones: the map is above the list, so bring it back into view */
    if (matchMedia('(max-width: 900px)').matches) {
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      map.current.scrollIntoView({ behavior, block: 'start' });
    }
  };
  return (
    <div className="ct-og">
      <div className="ct-map" ref={map}>
        <iframe
          key={shown.id}
          title={`Map: ${shown.title}, ${shown.city}`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(shown.place)}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <ul>
        {contactOffices.map((o) => (
          <li key={o.id} className={o === shown ? 'on' : undefined}>
            <h3>{o.title}</h3>
            <address>
              <p>{o.address}</p>
              <a href={`tel:${o.phone}`}>
                <Icon name="phone" />
                {o.phoneLabel}
              </a>
              <a href={`mailto:${contactEmail}`}>
                <Icon name="mail" />
                {contactEmail}
              </a>
            </address>
            <div className="go">
              <button type="button" aria-pressed={o === shown} onClick={() => show(o)}>
                {o === shown ? 'Shown on the map' : 'Show on the map'}
              </button>
              <a href={o.directions} target="_blank" rel="noopener" aria-label={`Directions to the ${o.title}`}>
                Directions
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

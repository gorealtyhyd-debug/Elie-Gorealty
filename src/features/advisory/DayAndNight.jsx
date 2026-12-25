'use client';
import { useState } from 'react';
import Picture from '@/components/ui/Picture';
import { advisoryPhotos } from '@/data/propertyAdvisory';

/** The same villa in the morning and in the evening: drag to move the edge between the two photos. */
export default function DayAndNight() {
  const [edge, setEdge] = useState(50);
  return (
    <div className="pa-dn" style={{ '--edge': `${edge}%` }}>
      <Picture
        src={advisoryPhotos.day}
        alt="A villa in the morning"
        loading="lazy"
        sizes="(max-width: 760px) 180vw, 100vw"
      />
      <div className="pa-eve">
        <Picture
          src={advisoryPhotos.evening}
          alt="The same villa in the evening"
          loading="lazy"
          sizes="(max-width: 760px) 180vw, 100vw"
        />
      </div>
      <i aria-hidden="true" />
      <input
        type="range"
        min="0"
        max="100"
        value={edge}
        onChange={(e) => setEdge(Number(e.target.value))}
        aria-label="Move between morning and evening"
      />
    </div>
  );
}

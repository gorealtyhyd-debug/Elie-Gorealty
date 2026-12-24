'use client';
import { useState } from 'react';
import Picture from '@/components/ui/Picture';
import { nriSteps } from '@/data/nri';

/** The seven steps as tall pictures: click one and it opens wide. On phones they are a plain list, all readable. */
export default function NriSteps() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="nr-steps">
      {nriSteps.map((s, i) => (
        <li key={s.title} className={i === open ? 'on' : undefined}>
          <div className="nr-pic">
            <Picture
              src={s.img}
              alt=""
              loading="lazy"
              sizes="(max-width: 760px) 120px, 50vw"
              style={{ objectPosition: s.at }}
            />
            <span aria-hidden="true">{i + 1}</span>
          </div>
          <div className="nr-stx">
            <h3>
              <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>
                {s.title}
              </button>
            </h3>
            <p>{s.we}</p>
            <p className="you">{s.you}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

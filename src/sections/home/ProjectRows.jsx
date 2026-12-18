import Link from 'next/link';
import ProjectCard from '@/components/cards/ProjectCard';
import { listings } from '@/data/listings';
import { cardItem } from '@/lib/listings';

const ROWS = [
  {
    type: 'apartments',
    id: 'projects',
    cls: 'hp',
    label: 'Apartments',
    h2: (
      <>
        High<span className="hy">-</span>rise living,{' '}
        <em>
          hand<span className="hy">-</span>picked.
        </em>
      </>
    ),
  },
  {
    type: 'villas',
    id: 'villas',
    cls: 'hp hp-alt',
    label: 'Villas',
    h2: (
      <>
        Gated communities, <em>quietly green.</em>
      </>
    ),
  },
];

/** One row of apartments and one of villas, the first four of each list. */
export default function ProjectRows() {
  return ROWS.map((r) => (
    <section key={r.id} className={`sec px ${r.cls}`} id={r.id}>
      <div className="hp-hd">
        <div>
          <div className="label r">{r.label}</div>
          <h2 className="display h2 r d1">{r.h2}</h2>
        </div>
        <Link className="pill pill-ink r" href={`/${r.type}`}>
          More projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="gc-grid hp-grid" data-hp={r.type}>
        {listings[r.type].slice(0, 4).map((p, k) => (
          <ProjectCard key={p.name} card={cardItem(p, r.type, k)} />
        ))}
      </div>
    </section>
  ));
}

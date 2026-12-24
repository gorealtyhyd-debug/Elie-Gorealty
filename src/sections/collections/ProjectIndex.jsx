import Link from 'next/link';
import { directory } from '@/lib/collections';

const TITLE = {
  apartments: 'Every apartment project, <em>by area.</em>',
  villas: 'Every villa community, <em>by area.</em>',
};

/** Plain links to every project of a type. The cards above load in steps; this keeps every project one click away. */
export default function ProjectIndex({ type }) {
  return (
    <section className="col-links" aria-label={`All ${type} by area`}>
      <h2 dangerouslySetInnerHTML={{ __html: TITLE[type] }} />
      <div className="col-index">
        {directory(type).map(([area, list]) => (
          <div key={area}>
            <h3>{area}</h3>
            <ul>
              {list.map((r) => (
                <li key={r.name}>
                  <Link href={r.href}>{r.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

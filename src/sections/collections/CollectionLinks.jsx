import Link from 'next/link';
import { groupedCollections } from '@/lib/collections';

/** Links to every search page, by area, size, need and builder, with how many projects each lists. */
export default function CollectionLinks({ h2 = 'Popular <em>searches.</em>', skip }) {
  return (
    <section className="col-links" aria-label="Popular searches">
      <h2 dangerouslySetInnerHTML={{ __html: h2 }} />
      <div className="col-links-g">
        {groupedCollections.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.items
                .filter((c) => c.slug !== skip)
                .map((c) => (
                  <li key={c.slug}>
                    <Link href={c.href}>
                      {c.label} <i>{c.count}</i>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

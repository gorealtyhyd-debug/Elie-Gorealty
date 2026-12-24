import Link from 'next/link';
import { groupedCollections } from '@/lib/collections';

/** "Keep looking": the search pages by area, size, need and builder, with how many projects each lists. */
export default function KeepLooking() {
  return (
    <section className="rl">
      <div className="w">
        <h2 className="f">
          Keep <em>looking.</em>
        </h2>
        <div className="rl-g">
          {groupedCollections.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((c) => (
                  <li key={c.slug}>
                    <Link href={c.href}>
                      {c.label}
                      <i>{c.count}</i>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

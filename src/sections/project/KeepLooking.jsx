import Link from 'next/link';
import { keepLooking } from '@/data/keepLooking';

/** "Keep looking": ready-made searches by locality, size, possession and builder. */
export default function KeepLooking() {
  return (
    <section className="rl">
      <div className="w">
        <h2 className="f">
          Keep <em>looking.</em>
        </h2>
        <div className="rl-g">
          {keepLooking.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>
                {g.links.map(([label, href, n]) => (
                  <li key={href}>
                    <Link href={href}>
                      {label}
                      <i>{n}</i>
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

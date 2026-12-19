import Link from 'next/link';
import { upcoming } from '@/data/home';
import UpcomingCard from '@/features/home/UpcomingCard';
import Img from '@/components/ui/Img';

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Pin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
/** Numbers in a different face: "4 & 5 BHK" → <span class="nf">4</span> & <span class="nf">5</span> BHK */
const nums = (t) =>
  t.split(/(\d[\d,–.]*)/).map((p, i) =>
    i % 2 ? (
      <span className="nf" key={i}>
        {p}
      </span>
    ) : (
      p
    )
  );

/** "Launching soon": the upcoming launches. */
export default function Upcoming() {
  return (
    <section className="sec px up" id="upcoming" aria-labelledby="up-h">
      <div className="up-hd">
        <div>
          <div className="label r">Upcoming projects</div>
          <h2 className="display h2 r d1" id="up-h">
            Launching <em>soon.</em>
          </h2>
        </div>
        <p className="r d2">
          Two gated villa communities by Urbanrise in Hyderabad. Register your interest early for launch pricing and
          first pick of plots.
        </p>
      </div>
      <div className="up-grid">
        {upcoming.map((u, i) => {
          const href = `/projects/${u.slug}`;
          return (
            <UpcomingCard key={u.slug} href={href} className={`up9 r d${i + 1}`}>
              <div className="up9-ph">
                <Img sizes="(max-width: 760px) 92vw, 50vw" src={u.photo} alt={u.name} loading="lazy" />
                <span className="up9-tag">{u.tag}</span>
              </div>
              <div className="up9-th">
                <div>
                  <Img sizes="240px" src={u.thumbs[0]} alt="" loading="lazy" />
                </div>
                <a
                  href={u.gallery}
                  target="_blank"
                  rel="noopener"
                  aria-label={`See the ${u.name} gallery on the project site`}
                >
                  <Img sizes="240px" src={u.thumbs[1]} alt="" loading="lazy" />
                  <span>+ Gallery</span>
                </a>
              </div>
              <div className="up9-bd">
                <div>
                  <h3 className="display">
                    <Link href={href}>{u.name}</Link>
                  </h3>
                  <p className="up9-loc">
                    <Pin />
                    {u.where}
                  </p>
                </div>
                <ul className="up9-st">
                  {u.stats.map(([v, l]) => (
                    <li key={l}>
                      <b>{nums(v)}</b>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="up9-pr">
                <div>
                  <small>{u.tag}</small>
                  <b className="display">{nums(u.price)}</b>
                  <span>{u.possession}</span>
                </div>
                <div className="up9-cta">
                  <a className="pill pill-ink" href="#enquire" data-up={u.name}>
                    Get details <Arrow />
                  </a>
                  <Link className="up-link" href={href}>
                    View project <Arrow />
                  </Link>
                </div>
              </div>
            </UpcomingCard>
          );
        })}
      </div>
    </section>
  );
}

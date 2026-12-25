import Link from 'next/link';
import { pageCards } from '@/data/collections';
import { collectionBySlug } from '@/lib/collections';
import Img from '@/components/ui/Img';

/** Photo cards that open the site's other pages (pageCards in data/collections.js). The whole card is the link. */
export default function PageCards() {
  return (
    <section className="pgc" aria-label="Explore other pages">
      <h2>
        Explore <em>more.</em>
      </h2>
      <div className="pgc-g">
        {pageCards.map(({ label, text, href, img }) => {
          const count = collectionBySlug[href.split('/hyderabad/')[1]]?.count;
          return (
            <Link key={href} href={href} className="pgc-c">
              <Img sizes="(max-width: 1080px) 46vw, 360px" src={img} alt="" loading="lazy" />
              <span className="pgc-t">
                <b>{label}</b>
                <small>{count ? `${count} projects` : text}</small>
              </span>
              <i aria-hidden="true">→</i>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

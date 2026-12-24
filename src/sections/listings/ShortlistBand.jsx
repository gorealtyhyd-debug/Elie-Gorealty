import Link from 'next/link';
import { site } from '@/data/site';

/** The navy closing band of the listing and search pages. */
export default function ShortlistBand() {
  return (
    <section className="lcta" data-dark>
      <div>
        <h2>
          Not sure where to <em>start?</em>
        </h2>
        <p>
          Tell us the budget and the part of the city you like. We will send back a shortlist of three, with the reasons
          for each.
        </p>
      </div>
      <div className="acts">
        <Link className="pill pill-paper" href="/#enquire">
          Get a shortlist
        </Link>
        <a className="pill pill-line" href={`tel:${site.phone}`}>
          {site.phoneLabel}
        </a>
      </div>
    </section>
  );
}

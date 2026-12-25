import Link from 'next/link';
import Img from '@/components/ui/Img';
import { nriConnectPhoto, nriPhone } from '@/data/nri';

/** "Get connected with us": the closing section of NRI Connect, Investor Desk and Property Advisory. Styles: nri.css. */
export default function ConnectSection({ interest }) {
  return (
    <section className="nr nr-con" id="connect">
      <div className="nr-ctx">
        <p className="nr-lb">Contact us</p>
        <h2>
          {'Get connected '}
          <em>with us.</em>
        </h2>
        <p>
          Tell us the home you have in mind. One advisor calls you back at a time that suits your city, and stays with
          you until you hold the keys.
        </p>
        <div className="nr-acts">
          <Link className="sv-btn nr-ink" href="/#enquire" data-project={interest}>
            Enquire now <span aria-hidden="true">→</span>
          </Link>
          <Link className="sv-btn nr-out" href="/apartments">
            Explore more
          </Link>
        </div>
        <p className="nr-desk">Our team is in Nanakramguda, Hyderabad, with NRI desks in Dubai and Cumming, GA, USA.</p>
      </div>
      <div className="nr-wpic nr-ph">
        <Img src={nriPhone.dusk} alt="" loading="lazy" sizes="270vw" />
      </div>
      <div className="nr-cph">
        <Img
          src={nriConnectPhoto}
          alt="A row of villas in Hyderabad at sunset"
          loading="lazy"
          sizes="(max-width: 760px) 100vw, 55vw"
        />
      </div>
    </section>
  );
}

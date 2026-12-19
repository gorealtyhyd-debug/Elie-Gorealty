import Img from '@/components/ui/Img';
/* Services: what we do, how it works, and a consultation band. Edit the words here. */
export default function ServicesContent() {
  return (
    <>
      <section className="sv-hero" data-dark>
        <Img src="/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp" alt="Residential towers in Hyderabad at dusk" />
        <div className="sv-in">
          <span className="sv-k" style={{ color: 'var(--brass-lt)' }}>
            Our services
          </span>
          <h1 className="sv-d">
            {'One advisor, '}
            <em>every step</em>
            {' of your purchase.'}
          </h1>
          <p>RERA-verified projects, registry-backed numbers and a team that stays with you after registration.</p>
          <div className="sv-acts">
            <a className="sv-btn sv-pap" href="/#enquire">
              Book free consultation
            </a>
            <a className="sv-btn sv-ln" href="/apartments">
              Explore projects
            </a>
          </div>
          <nav className="sv-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            {' · Services'}
          </nav>
        </div>
      </section>
      <section className="sv-sec" id="services">
        <div className="sv-top">
          <h2 className="sv-d">
            {'What we do '}
            <em>for you.</em>
          </h2>
          <p>Pick one service or let us handle the whole journey. The advice is free for buyers.</p>
        </div>
        <div className="sv-grid">
          <article className="sv-c">
            <span className="n">01</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z" />
              <path d="m15.5 8.5-2 5-5 2 2-5z" />
            </svg>
            <h3 className="sv-d">Property advisory</h3>
            <p>
              Tell us your budget, family and commute. We turn that brief into a clear plan before you see a single
              brochure.
            </p>
            <em>A written brief, agreed with you</em>
          </article>
          <article className="sv-c">
            <span className="n">02</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 19.5h16" />
              <path d="M6.5 16v-4M10.5 16V8M14.5 16v-6M18.5 16V5.5" />
            </svg>
            <h3 className="sv-d">Research & shortlisting</h3>
            <p>
              Registry-backed prices, absorption and builder track records narrow the market to three projects that
              truly fit.
            </p>
            <em>Shortlist of three, reasons in writing</em>
          </article>
          <article className="sv-c">
            <span className="n">03</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20.5s-6-5.4-6-10.5a6 6 0 1 1 12 0c0 5.1-6 10.5-6 10.5z" />
              <circle cx="12" cy="10" r="2.2" />
            </svg>
            <h3 className="sv-d">Site visits</h3>
            <p>
              Accompanied visits across Hyderabad, with pickup on request, or live video walkthroughs if you are abroad.
            </p>
            <em>In person or on video</em>
          </article>
          <article className="sv-c">
            <span className="n">04</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.5 12.5 11 5h7.5v7.5L11 20z" />
              <circle cx="15" cy="8.5" r="1.3" />
            </svg>
            <h3 className="sv-d">Pricing & negotiation</h3>
            <p>
              Builder relationships and real transaction data get you sharper pricing, better floors and fair payment
              plans.
            </p>
            <em>Transparent, no hidden charges</em>
          </article>
          <article className="sv-c">
            <span className="n">05</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.5 19 6v5.5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6z" />
              <path d="m9 12 2.2 2.2L15.5 10" />
            </svg>
            <h3 className="sv-d">Legal & document checks</h3>
            <p>RERA registration, title, approvals and agreement terms are checked before you pay anything.</p>
            <em>Verified, or not shown</em>
          </article>
          <article className="sv-c">
            <span className="n">06</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.5 9 12 4l8.5 5" />
              <path d="M5.5 9.5v8M10 9.5v8M14 9.5v8M18.5 9.5v8M3.5 20h17" />
            </svg>
            <h3 className="sv-d">Home loan assistance</h3>
            <p>We compare bank offers, work out eligibility and coordinate the paperwork with your lender.</p>
            <em>Offers from leading banks</em>
          </article>
          <article className="sv-c">
            <span className="n">07</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5s1.2-6.1 3.8-8.5z" />
            </svg>
            <h3 className="sv-d">NRI desk</h3>
            <p>
              Our Dubai desk works in your time zone: video visits, POA guidance and one contact from booking to
              registration.
            </p>
            <em>Dubai desk, your time zone</em>
          </article>
          <article className="sv-c">
            <span className="n">08</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="8" cy="15" r="4" />
              <path d="m11 12 8.5-8.5M16 7l2.5 2.5M14 9l2 2" />
            </svg>
            <h3 className="sv-d">After-sales care</h3>
            <p>Payment follow-ups, handover, snag inspection, interiors, tenants and resale. We stay after the sale.</p>
            <em>With you after registration</em>
          </article>
        </div>
      </section>
      <section className="sv-cta" data-dark>
        <div className="sv-sec">
          <div>
            <span className="sv-k">Free consultation</span>
            <h2 className="sv-d">
              {'Ready to buy with '}
              <em>clarity?</em>
            </h2>
            <p>
              Book a free consultation. An advisor will call you back within a working day with a plan, not a pitch.
            </p>
          </div>
          <div className="sv-acts">
            <a className="sv-btn sv-br" href="/#enquire">
              Book free consultation
            </a>
            <a className="sv-btn sv-ln" href="/apartments">
              Explore projects
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

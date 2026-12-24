import Link from 'next/link';
import Img from '@/components/ui/Img';

/* About: the four promises, the record in numbers, who we work for, the founders and the team. Edit the words here. */
export default function AboutContent() {
  return (
    <section className="v10">
      <div className="w hero">
        <div>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {' · About'}
          </nav>
          <h1 className="d">
            {'Four promises, '}
            <em>kept every time.</em>
          </h1>
          <p className="lead">
            Where property seekers meet smart investments. Turning real estate dreams into profitable investments.
          </p>
          <div className="acts">
            <a className="btn ink shim" href="/#enquire">
              Enquire now
            </a>
            <a className="tel" href="tel:+919989860099">
              +91 99898 60099
            </a>
          </div>
        </div>
        <div className="fr" aria-hidden="true">
          <div className="a">
            <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-modern-villa-with-pool.webp" alt="" />
          </div>
          <div className="b">
            <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-living-room-with-rug.webp" alt="" />
          </div>
        </div>
      </div>
      <div className="mq" aria-hidden="true">
        <div>
          <span>RERA-verified projects only</span>
          <i>✦</i>
          <span>Registry-backed market data</span>
          <i>✦</i>
          <span>NRI desk in Dubai</span>
          <i>✦</i>
          <span>Shortlists of three</span>
          <i>✦</i>
          <span>With you after the sale</span>
          <i>✦</i>
          <span>RERA-verified projects only</span>
          <i>✦</i>
          <span>Registry-backed market data</span>
          <i>✦</i>
          <span>NRI desk in Dubai</span>
          <i>✦</i>
          <span>Shortlists of three</span>
          <i>✦</i>
          <span>With you after the sale</span>
          <i>✦</i>
        </div>
      </div>
      <div className="w stack">
        <div className="hd">
          <h2 className="d">
            {'What you can '}
            <em>hold us to.</em>
          </h2>
          <p className="p" style={{ maxWidth: '40ch' }}>
            We are GoRealty Property Hub, a real estate advisory in Hyderabad. We help homebuyers, NRIs and investors
            choose property the way a good analyst chooses an investment: with data, with patience, and with nothing
            hidden.
          </p>
        </div>
        <div className="cards">
          <article className="sc">
            <span className="n">1</span>
            <div>
              <b>Verified, or not shown.</b>
              <p>
                We recommend RERA-verified projects only. Titles, approvals and timelines are checked before you see a
                brochure.
              </p>
            </div>
            <div className="im">
              <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp" alt="" loading="lazy" />
            </div>
          </article>
          <article className="sc">
            <span className="n">2</span>
            <div>
              <b>Numbers before adjectives.</b>
              <p>Prices, absorption and rental yields come from registry-backed market data, not from a sales pitch.</p>
            </div>
            <div className="im">
              <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-sky-garden-towers.webp" alt="" loading="lazy" />
            </div>
          </article>
          <article className="sc">
            <span className="n">3</span>
            <div>
              <b>Fewer, better options.</b>
              <p>A shortlist of three that fit you beats a list of thirty that fit no one.</p>
            </div>
            <div className="im">
              <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-double-height-living-room-interior.webp" alt="" loading="lazy" />
            </div>
          </article>
          <article className="sc">
            <span className="n">4</span>
            <div>
              <b>With you after the sale.</b>
              <p>
                Snag inspection, handover, tenants, interiors and resale: the relationship does not end at registration.
              </p>
            </div>
            <div className="im">
              <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-courtyard-villa-with-pool.webp" alt="" loading="lazy" />
            </div>
          </article>
        </div>
      </div>
      <div className="w rec">
        <div>
          <b data-num="100">100+</b>
          <small>Projects promoted</small>
        </div>
        <div>
          <b data-num="10">10+</b>
          <small>Years in Hyderabad</small>
        </div>
        <div>
          <b data-num="1000">1000+</b>
          <small>Satisfied customers</small>
        </div>
      </div>
      <div className="srv">
        <div className="w">
          <div className="hd">
            <div>
              <span className="k">Who we work for</span>
              <h2 className="d" style={{ marginTop: '14px' }}>
                {'One method, '}
                <em>three kinds</em>
                {' of buyer.'}
              </h2>
            </div>
            <p className="p" style={{ maxWidth: '44ch' }}>
              Whether it is your first home, a purchase from abroad or the next asset in a portfolio, the work is the
              same: understand the brief, check everything, and bring back only what fits.
            </p>
          </div>
          <div className="bws">
            <article className="bw">
              <div className="bw-ph">
                <div className="bw-im">
                  <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-living-room-interior.webp" alt="" loading="lazy" />
                </div>
                <div className="bw-st">
                  <b>3</b>
                  <small>Projects on your shortlist</small>
                </div>
              </div>
              <div className="bw-tx">
                <div className="bw-ey">
                  <span className="bw-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.5 11 12 4l8.5 7" />
                      <path d="M5.5 9.5V20h13V9.5" />
                      <path d="M10 20v-5h4v5" />
                    </svg>
                  </span>
                  <span>01 · Homebuyers</span>
                  <i></i>
                </div>
                <h3 className="d">
                  {'Your first home, '}
                  <em>or your next.</em>
                </h3>
                <p className="p">
                  We match location, size and budget to your family, school runs and commute, then walk every site with
                  you.
                </p>
                <ul className="bw-ck">
                  <li>Locations matched to schools and commute</li>
                  <li>Accompanied site visits</li>
                  <li>Help with home loans</li>
                </ul>
                <a className="bw-lk" href="/#enquire">
                  {'Talk to an advisor '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="bw">
              <div className="bw-ph">
                <div className="bw-im">
                  <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp" alt="" loading="lazy" />
                </div>
                <div className="bw-st">
                  <b>1</b>
                  <small>Point of contact, start to finish</small>
                </div>
              </div>
              <div className="bw-tx">
                <div className="bw-ey">
                  <span className="bw-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5s1.2-6.1 3.8-8.5z" />
                    </svg>
                  </span>
                  <span>02 · NRIs</span>
                  <i></i>
                </div>
                <h3 className="d">
                  {'Buying from abroad, '}
                  <em>without guesswork.</em>
                </h3>
                <p className="p">
                  Our Dubai desk works in your time zone. Video site visits, verified documents and one point of contact
                  from booking to registration.
                </p>
                <ul className="bw-ck">
                  <li>Video site visits</li>
                  <li>Documents verified before you pay</li>
                  <li>One contact, booking to registration</li>
                </ul>
                <a className="bw-lk" href="/#enquire">
                  {'Talk to an advisor '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="bw">
              <div className="bw-ph">
                <div className="bw-im">
                  <Img className="cov" src="/assets/img/gorealty-hyderabad-luxury-sky-garden-towers.webp" alt="" loading="lazy" />
                </div>
                <div className="bw-st">
                  <b>100+</b>
                  <small>Projects tracked and promoted</small>
                </div>
              </div>
              <div className="bw-tx">
                <div className="bw-ey">
                  <span className="bw-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 19.5h16" />
                      <path d="M4 15.5 9 10.5l3.5 3L20 6" />
                      <path d="M15.5 6H20v4.5" />
                    </svg>
                  </span>
                  <span>03 · Investors</span>
                  <i></i>
                </div>
                <h3 className="d">
                  {'A decision, '}
                  <em>not a guess.</em>
                </h3>
                <p className="p">
                  Registry-backed numbers on prices, absorption and rentals, so every purchase earns its place in your
                  portfolio.
                </p>
                <ul className="bw-ck">
                  <li>Registry-backed price trends</li>
                  <li>Rental yield and resale view</li>
                  <li>Pre-launch and early inventory</li>
                </ul>
                <a className="bw-lk" href="/#enquire">
                  {'Talk to an advisor '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
          <ol className="svc">
            <li>
              <i>01</i>
              <b>Shortlisting</b>
              <span>Three projects that fit your brief, with the reasons in writing.</span>
            </li>
            <li>
              <i>02</i>
              <b>Site visits</b>
              <span>Accompanied visits, in person or on video for NRI clients.</span>
            </li>
            <li>
              <i>03</i>
              <b>Pricing & negotiation</b>
              <span>Builder relationships that get you sharper pricing and better units.</span>
            </li>
            <li>
              <i>04</i>
              <b>Documents & loans</b>
              <span>RERA, title and approval checks, and help with home loans.</span>
            </li>
            <li>
              <i>05</i>
              <b>After the sale</b>
              <span>Handover, snag inspection, interiors, tenants and resale.</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="w fdr">
        <div className="fd-tx">
          <span className="k">Behind the promises</span>
          <h2 className="d" style={{ marginTop: '14px' }}>
            {'The '}
            <em>founders.</em>
          </h2>
          <p className="p" style={{ marginTop: '18px' }}>
            GoRealty was founded by software professionals from finance technology, with careers at JP Morgan and Wells
            Fargo. They brought the habits of that world to property: check the data, read the documents, compare before
            you commit.
          </p>
          <blockquote>
            “Over more than ten years in Hyderabad real estate, that discipline has become our method.”
          </blockquote>
        </div>
        <figure className="fd">
          <div className="sil" role="img" aria-label="Portrait of Bharath S to follow">
            <svg viewBox="0 0 76 76" fill="currentColor" aria-hidden="true">
              <circle cx="38" cy="30" r="13" />
              <path d="M11 78c2-18 12-27 27-27s25 9 27 27z" />
            </svg>
            <span className="tag">Founder</span>
          </div>
          <figcaption>
            <b>Bharath S</b>
            <small>Founder & Managing Director</small>
          </figcaption>
        </figure>
        <figure className="fd">
          <div className="sil" role="img" aria-label="Portrait of Murali S to follow">
            <svg viewBox="0 0 76 76" fill="currentColor" aria-hidden="true">
              <circle cx="38" cy="30" r="13" />
              <path d="M11 78c2-18 12-27 27-27s25 9 27 27z" />
            </svg>
            <span className="tag">Co-Founder</span>
          </div>
          <figcaption>
            <b>Murali S</b>
            <small>Co-Founder & Managing Director</small>
          </figcaption>
        </figure>
      </div>
      <div className="tmw">
        <div className="w">
          <div className="hd">
            <div>
              <span className="k">The team</span>
              <h2 className="d" style={{ marginTop: '14px' }}>
                {'The people '}
                <em>you’ll meet.</em>
              </h2>
            </div>
            <p className="p" style={{ maxWidth: '42ch' }}>
              Your advisor, the person who keeps the paperwork moving, and the team that keeps you informed. Small
              enough to know every client by name.
            </p>
          </div>
          <div className="grp">
            <div className="gh">
              <b>Sales</b>
              <span>4 advisors</span>
            </div>
            <div className="ppl4">
              <div className="pp">
                <span className="mono">NC</span>
                <b>Naveen Chakravarthi</b>
                <small>Sales</small>
              </div>
              <div className="pp">
                <span className="mono">VR</span>
                <b>Veera Rathod</b>
                <small>Sales</small>
              </div>
              <div className="pp">
                <span className="mono">SR</span>
                <b>Shobha Rani</b>
                <small>Sales</small>
              </div>
              <div className="pp">
                <span className="mono">S</span>
                <b>Sunitha</b>
                <small>Sales</small>
              </div>
            </div>
          </div>
          <div className="grp">
            <div className="gh">
              <b>IT & Operations</b>
              <span>2 people</span>
            </div>
            <div className="ppl4">
              <div className="pp">
                <span className="mono">PK</span>
                <b>S Pavan Kumar</b>
                <small>IT & Operations</small>
              </div>
              <div className="pp">
                <span className="mono">R</span>
                <b>Rohith</b>
                <small>IT & Operations</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w end" data-dark="">
        <div className="cta">
          <div>
            <span className="k">Enquire</span>
            <h2 className="d" style={{ marginTop: '14px' }}>
              {'Let’s find your '}
              <em>perfect</em>
              {' property.'}
            </h2>
            <p className="p" style={{ marginTop: '16px', maxWidth: '46ch' }}>
              Tell us what you are looking for. An advisor will call you back with a considered shortlist.
            </p>
          </div>
          <div className="acts">
            <a className="btn pap shim" href="/#enquire">
              Enquire now
            </a>
            <a className="tel" href="tel:+919989860099">
              +91 99898 60099
            </a>
          </div>
        </div>
        <div className="offs">
          <div>
            <b>Hyderabad</b>Head office, Financial District · 408 Regus, 4th Floor, AVK Sri Harsha Icon, Nanakramguda, Ranga Reddy District, Hyderabad, Telangana 500032
          </div>
          <div>
            <b>Dubai</b>NRI investment desk
          </div>
          <div>
            <b>Bangalore</b>Partner office
          </div>
        </div>
      </div>
    </section>
  );
}

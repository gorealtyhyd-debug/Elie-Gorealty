import Link from 'next/link';
import Img from '@/components/ui/Img';
import AboutMotion from './AboutMotion';
import {
  buyers,
  closingImage,
  founders,
  heroImage,
  numbers,
  offices,
  promises,
  stages,
  strip,
  team,
} from '@/data/about';
import { site } from '@/data/site';

/* About: the four promises, the record in numbers, who we work for, the five stages, the founders and the team.
   The words are in data/about.js, the styles in styles/site/about.css. */

function Actions({ enquire = 'Enquire now', phone = true }) {
  return (
    <div className="acts">
      <a className="btn" href="/#enquire">
        {enquire}
      </a>
      {phone && (
        <a className="tel" href={`tel:${site.phone}`}>
          {site.phoneLabel}
        </a>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="ahero lt" data-dark="">
      <div className="bg">
        <Img src={heroImage} alt="" fetchPriority="high" />
      </div>
      <div className="ahero-c">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {' · About'}
        </nav>
        <h1>
          {'Four promises, '}
          <em>kept every time.</em>
        </h1>
        <p className="lead">
          Where property seekers meet smart investments. Turning real estate dreams into profitable investments.
        </p>
        <Actions />
      </div>
      <div className="mq" aria-hidden="true">
        <div>
          {[...strip, ...strip].map((s, i) => (
            <span key={i}>
              <i>✦</i>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="w stack">
      <div className="hd">
        <h2>
          {'What you can '}
          <em>hold us to.</em>
        </h2>
        <p>
          We are GoRealty Property Hub, a real estate advisory in Hyderabad. We help homebuyers, NRIs and investors
          choose property the way a good analyst chooses an investment: with data, with patience, and with nothing
          hidden.
        </p>
      </div>
      <div>
        {promises.map((p, i) => (
          <article className="sc" key={p.title}>
            <span className="n">{i + 1}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            <div className="im">
              <Img sizes="(max-width: 1100px) 100vw, 440px" src={p.image} alt="" loading="lazy" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <section className="nums lt" data-dark="" aria-label="GoRealty in numbers">
      {numbers.map((n) => (
        <article key={n.label}>
          <div className="bg">
            <Img sizes="(max-width: 760px) 100vw, 34vw" src={n.image} alt="" loading="lazy" />
          </div>
          <b className="n" data-num={n.value}>
            {n.value.toLocaleString('en-IN')}+
          </b>
          <span>{n.label}</span>
        </article>
      ))}
    </section>
  );
}

function Buyers() {
  return (
    <section className="w pad">
      <div className="hd">
        <div>
          <span className="k">Who we work for</span>
          <h2>
            {'One method, '}
            <em>three kinds</em>
            {' of buyer.'}
          </h2>
        </div>
        <p>
          Whether it is your first home, a purchase from abroad or the next asset in a portfolio, the work is the same:
          understand the brief, check everything, and bring back only what fits.
        </p>
      </div>
      <div className="who">
        <div className="who-im">
          {buyers.map((b, i) => (
            <div key={b.name} className={i ? undefined : 'on'}>
              <Img sizes="(max-width: 760px) 100vw, 50vw" src={b.image} alt="" loading="lazy" />
              <p>
                <b className="n">{b.stat[0]}</b>
                {b.stat[1]}
              </p>
            </div>
          ))}
        </div>
        <div className="who-tx">
          {buyers.map((b, i) => (
            <article key={b.name} className={i ? undefined : 'on'}>
              <span className="k">{b.name}</span>
              <h3>
                {b.title[0]}
                <em>{b.title[1]}</em>
              </h3>
              <p>{b.text}</p>
              <ul>
                {b.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Actions enquire="Talk to an advisor" phone={false} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const ROAD =
  'M500 0C500 80 430 90 430 150S570 350 570 450 430 650 430 750 570 950 570 1050 430 1250 430 1350 500 1440 500 1500';

function Stages() {
  return (
    <section className="stages">
      <div className="w pad">
        <div className="ct">
          <span className="k">Five stages, start to finish</span>
          <h2>
            {'How every '}
            <em>mandate runs.</em>
          </h2>
        </div>
        <div className="road">
          <svg viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true">
            <path d={ROAD} vectorEffect="non-scaling-stroke" />
            <path className="dr" pathLength="1" d={ROAD} vectorEffect="non-scaling-stroke" />
          </svg>
          <ol>
            {stages.map((s, i) => (
              <li key={s.title} style={{ '--y': `${10 + i * 20}%` }}>
                <div className="i">
                  <Img sizes="180px" src={s.image} alt="" loading="lazy" />
                </div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section className="fdr">
      <div className="fdr-s">
        <span className="k">Behind the promises</span>
        <h2>
          {'The '}
          <em>founders.</em>
        </h2>
        <div className="fdr-ph">
          {founders.map((f) => (
            <figure key={f.name}>
              <div className="a">
                <Img
                  sizes="(max-width: 900px) 60vw, 640px"
                  src={f.image}
                  alt={`${f.name}, ${f.role} of GoRealty Property Hub`}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <h3>{f.name}</h3>
                <span>{f.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="fdr-tx">
          <blockquote>
            “More than a decade in Hyderabad real estate has transformed this discipline into the way we work, evaluate,
            and advise.”
          </blockquote>
          <p>
            Born from a foundation of financial technology and global banking experience at JP Morgan and Wells Fargo,
            GoRealty brings a thoughtful approach to property advisory.
          </p>
          <p>
            We combine analytical precision, detailed research and rigorous due diligence to help clients evaluate
            opportunities with clarity and make property decisions with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="w pad team">
      <span className="k">The team</span>
      <h2>
        {'The people behind your '}
        <em>property journey.</em>
      </h2>
      <p>
        Personal attention. Clear communication. Dedicated support. A close-knit team that knows every client and stays
        accountable at every step.
      </p>
      <ul>
        {team.map((t) => (
          <li key={t.name}>
            <div className="ph">
              <Img
                sizes="(max-width: 760px) 38vw, 220px"
                src={t.image}
                alt={`${t.name}, ${t.role} at GoRealty`}
                loading="lazy"
              />
            </div>
            <h3>{t.name}</h3>
            <span>{t.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Closing() {
  return (
    <section className="close lt" data-dark="">
      <div className="bg">
        <Img src={closingImage} alt="" loading="lazy" />
      </div>
      <div className="w">
        <span className="k">Enquire</span>
        <h2>
          {'Let’s find your '}
          <em>perfect</em>
          {' property.'}
        </h2>
        <p>Tell us what you are looking for. An advisor will call you back with a considered shortlist.</p>
        <Actions />
        <div className="offs">
          {offices.map((o) => (
            <div key={o.city}>
              <h3>{o.city}</h3>
              <p>
                {o.kind}
                {o.address && (
                  <>
                    <br />
                    {o.address}
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutContent() {
  return (
    <div className="ab">
      <Hero />
      <Promises />
      <Numbers />
      <Buyers />
      <Stages />
      <Founders />
      <Team />
      <Closing />
      <AboutMotion />
    </div>
  );
}

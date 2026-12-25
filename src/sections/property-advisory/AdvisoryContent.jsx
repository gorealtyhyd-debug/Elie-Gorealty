import Link from 'next/link';
import Img from '@/components/ui/Img';
import { projects } from '@/data/projects';
import {
  advisoryInterest,
  advisoryPhotos,
  brief,
  checks,
  homeTypes,
  nextPages,
  shortlist,
  visits,
} from '@/data/propertyAdvisory';
import { whatsapp } from '@/lib/whatsapp';
import ConnectSection from '@/sections/shared/ConnectSection';

const ADVISOR = 'Hello GoRealty, I am looking for a home in Hyderabad and would like to talk to an advisor.';
const Arrow = () => <span aria-hidden="true">→</span>;
const Start = ({ className, children }) => (
  <Link className={className} href="/#enquire" data-project={advisoryInterest}>
    {children} <Arrow />
  </Link>
);

/** The heading of a section. On phones the sentence and the button sit under it. */
const Head = ({ label, title, em, text, cta, wide }) => (
  <div className={wide ? 'pa-hd wide' : 'pa-hd'}>
    <p className="nr-lb">{label}</p>
    <h2>
      {`${title} `}
      <em>{em}</em>
    </h2>
    <p className="nr-ph">{text}</p>
    {cta && <Start className={wide ? 'sv-btn sv-pap' : 'sv-btn nr-ink nr-ph'}>{cta}</Start>}
  </div>
);
const Visit = ({ title, points }) => (
  <div>
    <h3>{title}</h3>
    <ul>
      {points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  </div>
);

/** A gold pendulum clock at nine: the villa in the morning on its face, the same villa at night on its pendulum. */
const Clock = () => (
  <div className="pa-clock">
    <div className="pa-swing">
      <Img src={advisoryPhotos.evening} alt="The same villa at night" loading="lazy" sizes="240px" />
    </div>
    <div className="pa-dial">
      <Img src={advisoryPhotos.day} alt="A villa in the morning" loading="lazy" sizes="640px" />
      <i className="pa-ticks" aria-hidden="true" />
      <i className="pa-hour" aria-hidden="true" />
      <i className="pa-min" aria-hidden="true" />
    </div>
  </div>
);

/** Property Advisory: finding a home to live in. The words and pictures are in data/propertyAdvisory.js. */
export default function AdvisoryContent() {
  return (
    <>
      <section className="nr iv pa-hero" data-dark>
        <Img
          className="iv-bg"
          src={advisoryPhotos.hero}
          alt="A family of four walking home, hand in hand"
          sizes="(max-width: 760px) 200vw, 100vw"
          fetchPriority="high"
        />
        <div className="pa-tx">
          <p className="nr-lb">Property Advisory</p>
          <h1>
            {'Tell us how you live. '}
            <em>We’ll find where.</em>
          </h1>
          <p>
            We start with your family, your budget and your drive to work. Then we show you three homes, not thirty.
          </p>
          <div className="nr-acts">
            <Start className="sv-btn sv-pap">Start my brief</Start>
            <a className="sv-btn pa-out" href={whatsapp(ADVISOR)} target="_blank" rel="noopener">
              Talk to an advisor
            </a>
          </div>
        </div>
      </section>

      <section className="nr iv pa-brief" id="your-brief">
        <Head
          label="Your brief"
          title="One page,"
          em="before one brochure."
          text="We write down what your home has to do, and you agree it. Every home we show you is measured against it."
          cta="Start my brief"
        />
        <div className="pa-round">
          <div className="pa-rim">
            <Img
              src={advisoryPhotos.brief}
              alt="A couple working out what they need from their home"
              loading="lazy"
              sizes="(max-width: 760px) 400px, 760px"
            />
          </div>
          <dl aria-label="An example brief">
            {brief.map(([ask, answer]) => (
              <div key={ask}>
                <dt>{ask}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="nr iv pa-three" id="your-shortlist">
        <Head
          label="Your shortlist"
          title={`${projects.length} projects on our site.`}
          em="Three on your list."
          text="Each one is there for a different reason, and we give you that reason in writing."
          cta="Get my three"
        />
        <ul>
          {shortlist.map((x) => (
            <li key={x.title}>
              <div className="pa-rim pa-medal">
                <Img
                  src={x.img}
                  alt=""
                  loading="lazy"
                  sizes="(max-width: 760px) 340px, 560px"
                  style={{ objectPosition: x.at }}
                />
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="nr iv pa-visit" id="the-visit">
        <Head
          label="The visit"
          title="See it twice."
          em="Once after dark."
          text="A home at 9 in the morning is not the same home at 9 at night."
          cta="Plan my visits"
        />
        <div className="pa-two">
          <Visit {...visits[0]} />
          <Clock />
          <Visit {...visits[1]} />
        </div>
      </section>

      <section className="nr iv pa-check" id="before-you-pay" data-dark>
        <Head
          wide
          label="Before you pay"
          title="Six checks,"
          em="then your signature."
          text="We go through all six with you before you pay the builder."
          cta="Ask us to check a home"
        />
        <ul>
          {checks.map(([title, text, img]) => (
            <li key={title}>
              <Img src={img} alt="" loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="nr iv pa-next" id="more-from-gorealty" data-dark>
        <div className="pa-cut" aria-hidden="true">
          {nextPages.map((x) => (
            <div key={x.href}>
              <Img
                src={x.img}
                alt=""
                loading="lazy"
                sizes="(max-width: 760px) 150vw, 66vw"
                style={{ objectPosition: x.at }}
              />
            </div>
          ))}
          <i />
        </div>
        <Head
          label="More ways we help"
          title="Not buying it"
          em="to live in?"
          text="Two more desks, for two other kinds of buyer."
        />
        <div className="pa-links">
          {nextPages.map((x) => (
            <div key={x.href}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <Link className="sv-btn sv-pap" href={x.href}>
                {x.cta} <Arrow />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="nr iv pa-types" id="find-your-home">
        <Head label="Our projects" title="What are you" em="looking for?" text="Choose one to open its page." />
        <div className="pa-tiles">
          {homeTypes.map((x) => (
            <Link key={x.href} href={x.href}>
              <Img
                src={x.img}
                alt=""
                loading="lazy"
                sizes="(max-width: 760px) 100vw, 40vw"
                style={{ objectPosition: x.at }}
              />
              <span>
                <b>{x.title}</b>
                <small>{x.note || `${x.count} projects`}</small>
              </span>
              <i aria-hidden="true">→</i>
            </Link>
          ))}
        </div>
      </section>

      <ConnectSection interest={advisoryInterest} />
    </>
  );
}

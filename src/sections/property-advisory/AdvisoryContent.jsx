import Link from 'next/link';
import Img from '@/components/ui/Img';
import { projects } from '@/data/projects';
import { advisoryInterest, advisoryPhotos, brief, checks, nextPages, shortlist, visits } from '@/data/propertyAdvisory';
import DayAndNight from '@/features/advisory/DayAndNight';
import { whatsapp } from '@/lib/whatsapp';
import ConnectSection from '@/sections/shared/ConnectSection';

const ADVISOR = 'Hello GoRealty, I am looking for a home in Hyderabad and would like to talk to an advisor.';
const Arrow = () => <span aria-hidden="true">→</span>;
const Start = ({ className, children }) => (
  <Link className={className} href="/#enquire" data-project={advisoryInterest}>
    {children} <Arrow />
  </Link>
);

/** Property Advisory: finding a home to live in. The words and pictures are in data/propertyAdvisory.js. */
export default function AdvisoryContent() {
  return (
    <>
      <section className="nr iv pa-hero">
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
            <Start className="sv-btn nr-ink">Start my brief</Start>
            <a className="sv-btn nr-out" href={whatsapp(ADVISOR)} target="_blank" rel="noopener">
              Talk to an advisor
            </a>
          </div>
        </div>
        <div className="pa-arch">
          <Img
            src={advisoryPhotos.hero}
            alt="A couple planning their new home together"
            sizes="(max-width: 760px) 100vw, 55vw"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="nr iv pa-brief" id="your-brief" data-dark>
        <Img className="iv-bg" src={advisoryPhotos.desk} alt="" loading="lazy" />
        <div className="pa-tx">
          <p className="nr-lb">Your brief</p>
          <h2>
            {'One page, '}
            <em>before one brochure.</em>
          </h2>
          <p>
            We write down what your home has to do, and you agree it. Every home we show you is measured against it.
          </p>
          <Start className="sv-btn sv-pap">Start my brief</Start>
        </div>
        <div className="pa-letter">
          <p className="pa-ex">An example brief</p>
          <dl>
            {brief.map(([ask, answer]) => (
              <div key={ask}>
                <dt>{ask}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
          <span className="pa-seal" aria-hidden="true">
            G
          </span>
        </div>
      </section>

      <section className="nr iv pa-three" id="your-shortlist" data-dark>
        <div className="iv-hd">
          <p className="nr-lb">Your shortlist</p>
          <h2>
            {`${projects.length} projects on our site. `}
            <em>Three on your list.</em>
          </h2>
          <p>Each one is there for a different reason, and we give you that reason in writing.</p>
        </div>
        <ul>
          {shortlist.map((x) => (
            <li key={x.title}>
              <div className="pa-win">
                <Img
                  src={x.img}
                  alt=""
                  loading="lazy"
                  sizes="(max-width: 760px) 80vw, 30vw"
                  style={{ objectPosition: x.at }}
                />
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="nr iv pa-visit" id="the-visit" data-dark>
        <DayAndNight />
        <div className="iv-hd">
          <p className="nr-lb">The visit</p>
          <h2>
            {'See it twice. '}
            <em>Once after dark.</em>
          </h2>
        </div>
        <div className="pa-two">
          {visits.map((x) => (
            <div key={x.title}>
              <h3>{x.title}</h3>
              <ul>
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="nr iv pa-check" id="before-you-pay" data-dark>
        <Img className="iv-bg" src={advisoryPhotos.marble} alt="" loading="lazy" />
        <div className="iv-hd">
          <p className="nr-lb">Before you pay</p>
          <h2>
            {'Six checks, '}
            <em>then your signature.</em>
          </h2>
        </div>
        <ul>
          {checks.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <Start className="sv-btn sv-pap">Ask us to check a home</Start>
      </section>

      <section className="nr iv pa-next" id="more-from-gorealty">
        <div className="iv-hd">
          <p className="nr-lb">More ways we help</p>
          <h2>
            {'Not buying it '}
            <em>to live in?</em>
          </h2>
        </div>
        <div className="pa-links">
          {nextPages.map((x) => (
            <Link key={x.href} href={x.href}>
              <Img
                src={x.img}
                alt=""
                loading="lazy"
                sizes="(max-width: 760px) 150vw, 48vw"
                style={{ objectPosition: x.at }}
              />
              <span>
                <b>{x.title}</b>
                <small>{x.text}</small>
                <u>
                  {x.cta} <Arrow />
                </u>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ConnectSection interest={advisoryInterest} />
    </>
  );
}

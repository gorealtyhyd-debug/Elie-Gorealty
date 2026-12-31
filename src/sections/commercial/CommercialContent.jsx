import Link from 'next/link';
import Img from '@/components/ui/Img';
import { photos, promises, questions, services, solutions, strip } from '@/data/commercial';
import { commercialInterest } from '@/data/home';
import { site } from '@/data/site';
import ServiceDeck from './ServiceDeck';

/* Commercial advisory: what we do, the eight services, who we advise, a consultation band and questions.
   The words are in data/commercial.js, the styles in styles/site/commercial.css. */

const Actions = () => (
  <div className="acts">
    <a className="btn" href="/#enquire" data-project={commercialInterest}>
      Talk to an advisor
    </a>
    <a className="tel" href={`tel:${site.phone}`}>
      {site.phoneLabel}
    </a>
  </div>
);

const Rule = () => (
  <div className="cm-rule" aria-hidden="true">
    ✦
  </div>
);

/** A photograph behind white words: navy at the sides, its own colours in the middle. */
const Backdrop = ({ src, ...img }) => (
  <>
    <div className="bg">
      <Img src={src} alt="" sizes="100vw" {...img} />
    </div>
    <i className="tint" />
    <i className="shade" />
  </>
);

function Hero() {
  return (
    <section className="cm-hero lt" data-dark="">
      <Backdrop src={photos.hero} fetchPriority="high" />
      <div className="c">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {' · '}
          <Link href="/services">Services</Link>
          {' · Commercial advisory'}
        </nav>
        <h1>
          {'Commercial property advisory '}
          <em>in Hyderabad.</em>
        </h1>
        <Rule />
        <p className="lead">
          Where to put your office, how much space to take, and whether to lease or buy. We work it out with you before
          you sign.
        </p>
        <Actions />
      </div>
      <div className="mq" aria-hidden="true">
        <div>
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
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

function WhatWeDo() {
  return (
    <section className="cm-do w pad">
      <ul>
        {promises.map((p, i) => (
          <li key={p.title}>
            <figure>
              <Img
                src={p.photo}
                alt=""
                loading="lazy"
                sizes={i ? '(max-width: 760px) 100vw, 34vw' : '(max-width: 760px) 180vw, 62vw'}
              />
            </figure>
            <div className="b">
              {i === 0 && (
                <>
                  <span className="k">What we do</span>
                  <h2>
                    {'We advise. '}
                    <em>You decide.</em>
                  </h2>
                  <p className="big">
                    An office shapes what you spend, who you can hire and how easily you grow. We help businesses weigh
                    those choices with clear numbers and plain advice, from HITEC City to the Financial District and
                    Kokapet.
                  </p>
                </>
              )}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section className="cm-svc">
      <div className="w pad">
        <div className="hc">
          <span className="k">Our advisory services</span>
          <h2>
            {'The office questions '}
            <em>we help you answer.</em>
          </h2>
          <p>Eight kinds of commercial real estate advice. Take one, or take them together as your plans grow.</p>
        </div>
        <ServiceDeck
          cards={services.map(({ photo, ...s }) => ({
            ...s,
            photo: <Img src={photo} alt="" loading="lazy" sizes="(max-width: 760px) 180vw, 960px" />,
          }))}
        />
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="cm-sol">
      <div className="w pad">
        <div className="hc">
          <span className="k">Who we advise</span>
          <h2>
            {'Solutions for '}
            <em>every business.</em>
          </h2>
          <p>A company with ten offices and a team of ten need different advice. We start from yours.</p>
        </div>
      </div>
      {solutions.map((s) => (
        <div className="r" key={s.title}>
          <figure>
            <Img src={s.photo} alt="" loading="lazy" sizes="(max-width: 760px) 110vw, 66vw" />
          </figure>
          <div className="w">
            <div className="c0">
              <h3>{s.title}</h3>
              <p className="q">{s.line}</p>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function Talk() {
  return (
    <section className="cm-end lt" data-dark="">
      <Backdrop src={photos.end} loading="lazy" />
      <div className="in">
        <span className="k">Talk to us</span>
        <h2>
          {'Planning a new office? '}
          <em>Talk it through first.</em>
        </h2>
        <Rule />
        <p>Tell us your team size, your budget and the areas you like. An advisor will call you back.</p>
        <Actions />
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="cm-faq w pad" id="faqs">
      <div className="sd">
        <span className="k">Frequently asked questions</span>
        <h2>
          {'Office space questions, '}
          <em>answered plainly.</em>
        </h2>
        <p>Still unsure about something? Call us and ask.</p>
        <Actions />
        <div className="rr">
          <figure>
            <Img src={photos.advisor} alt="" loading="lazy" sizes="200px" />
          </figure>
          <div>
            <b>Ask an advisor</b>
            <p>Every day, 9 am to 10:30 pm</p>
          </div>
        </div>
      </div>
      <div className="ac">
        {questions.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function CommercialContent() {
  return (
    <div className="cm">
      <Hero />
      <WhatWeDo />
      <Services />
      <Solutions />
      <Talk />
      <Questions />
    </div>
  );
}

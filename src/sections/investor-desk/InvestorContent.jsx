import Link from 'next/link';
import Img from '@/components/ui/Img';
import { nriInterest } from '@/data/home';
import { care, deskInterest, deskPhotos, deskSteps, journey, owners, refusals } from '@/data/investorDesk';
import ReturnCalculator from '@/features/investor/ReturnCalculator';
import { whatsapp } from '@/lib/whatsapp';
import ConnectSection from '@/sections/shared/ConnectSection';
import GoldScale from './GoldScale';
import GoldTree from './GoldTree';

const DESK = 'Hello GoRealty, I would like to talk to the Investor Desk.';
const CARE = 'Hello GoRealty, I own a home in Hyderabad and would like to know about property care.';
const Arrow = () => <span aria-hidden="true">→</span>;
const Chat = ({ text, className, children }) => (
  <a className={className} href={whatsapp(text)} target="_blank" rel="noopener">
    {children}
  </a>
);
const Round = ({ item, sizes = '160px' }) => (
  <Img src={item.img} alt="" loading="lazy" sizes={sizes} style={{ objectPosition: item.at }} />
);
/** The cream room behind the scale, the frames, the tray and the tree. */
const Room = () => <Img className="iv-bg" src={deskPhotos.room} alt="" loading="lazy" />;

/** Investor Desk: what a property really earns, and who looks after it. The words and pictures are in data/investorDesk.js. */
export default function InvestorContent() {
  return (
    <>
      <section className="nr iv iv-hero" data-dark>
        <Img
          className="iv-bg"
          src={deskPhotos.hero}
          alt=""
          sizes="(max-width: 760px) 180vw, 100vw"
          fetchPriority="high"
        />
        <div className="iv-tx">
          <p className="nr-lb">Investor Desk</p>
          <h1>
            {'Know what it earns, '}
            <em>before you buy.</em>
          </h1>
          <p>
            We work out the full cost, the real rent and the way out of a property. Then we help you look after it,
            wherever you live.
          </p>
          <div className="nr-acts">
            <ReturnCalculator className="sv-btn sv-pap">
              Work out my return <Arrow />
            </ReturnCalculator>
            <Chat className="sv-btn sv-ln" text={DESK}>
              Talk to the desk
            </Chat>
          </div>
        </div>
      </section>

      <section className="nr iv iv-own" id="who-we-work-for">
        <div className="iv-hd">
          <p className="nr-lb">Who we work for</p>
          <h2>
            <span>One property.</span> <em>Two kinds of owner.</em>
          </h2>
        </div>
        <div className="iv-md">
          {owners.map((o) => (
            <Img
              key={o.id}
              src={o.img}
              alt=""
              loading="lazy"
              sizes="(max-width: 760px) 60vw, 45vw"
              style={{ objectPosition: o.at }}
            />
          ))}
        </div>
        {owners.map((o) => (
          <div className={`iv-ow ${o.id}`} key={o.id}>
            <h3>{o.title}</h3>
            <p>{o.line}</p>
            <ul>
              {o.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              className={`sv-btn ${o.id === 'india' ? 'nr-ink' : 'sv-pap'}`}
              href="/#enquire"
              data-project={o.id === 'india' ? deskInterest : nriInterest}
              data-tour={o.id === 'india' ? undefined : ''}
            >
              {o.cta} <Arrow />
            </Link>
          </div>
        ))}
      </section>

      <section className="nr iv iv-ret" id="real-return">
        <Room />
        <div className="iv-tx">
          <p className="nr-lb">The real return</p>
          <h2>
            {'3.6% in the brochure. '}
            <em>2.5% in your bank.</em>
          </h2>
          <p>
            Rent divided by price looks good. We take away the empty month, the upkeep and the cost of buying, and show
            you what is left.
          </p>
          <ReturnCalculator className="sv-btn nr-ink">
            Work out my return <Arrow />
          </ReturnCalculator>
        </div>
        <GoldScale />
        <p className="iv-nt">Example: a ₹2 crore home rented at ₹60,000 a month, before income tax. Not a forecast.</p>
      </section>

      <section className="nr iv iv-no" id="when-we-say-no">
        <Room />
        <div className="iv-hd">
          <p className="nr-lb">When we say no</p>
          <h2>
            {'Five times we’ll tell you '}
            <em>not to buy.</em>
          </h2>
          <p className="nr-ph">A good investment can survive hard questions. These are the ones we ask first.</p>
          <Link className="sv-btn nr-ink nr-ph" href="/#enquire" data-project={deskInterest}>
            Ask us about a property <Arrow />
          </Link>
        </div>
        <ul className="iv-frames">
          {refusals.map((x) => (
            <li key={x.title}>
              <div className="iv-fr">
                <Round item={x} sizes="(max-width: 760px) 76vw, 22vw" />
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="nr iv iv-how" id="how-it-works" data-dark>
        <Img className="iv-bg" src={deskPhotos.panelled} alt="" loading="lazy" />
        <div className="iv-tx">
          <p className="nr-lb">How it works</p>
          <h2>
            {'Start with the exit. '}
            <em>Then buy.</em>
          </h2>
          <p>Most people ask how they will sell after they have bought. We ask on the first day.</p>
          <Link className="sv-btn sv-pap nr-lap" href="/#enquire" data-project={deskInterest}>
            Start with my goal <Arrow />
          </Link>
        </div>
        <ol className="iv-book">
          {deskSteps.map((x) => (
            <li key={x.title}>
              <Round item={x} />
              <div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link className="sv-btn sv-pap nr-ph" href="/#enquire" data-project={deskInterest}>
          Start with my goal <Arrow />
        </Link>
      </section>

      <section className="nr iv iv-care" id="property-care">
        <Room />
        <div className="iv-tx">
          <p className="nr-lb">Property care</p>
          <h2>
            {'You own it. '}
            <em>We look after it.</em>
          </h2>
          <p>After registration, a home still needs someone nearby. That someone is us.</p>
          <Chat className="sv-btn nr-ink nr-lap" text={CARE}>
            Ask about property care <Arrow />
          </Chat>
        </div>
        <div className="iv-tray">
          <Img className="iv-ctr" src={deskPhotos.tray} alt="" loading="lazy" sizes="240px" />
          <ul>
            {care.map((x) => (
              <li key={x.title}>
                <Round item={x} sizes="180px" />
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="iv-jobs nr-ph">
          {care.map((x, i) => (
            <details key={x.title} name="property-care" open={i === 0}>
              <summary>
                <Round item={x} sizes="54px" />
                <span>{x.title}</span>
              </summary>
              <p>{x.text}</p>
              <Round item={x} sizes="86vw" />
            </details>
          ))}
        </div>
        <Chat className="sv-btn nr-ink nr-ph" text={CARE}>
          Ask about property care <Arrow />
        </Chat>
      </section>

      <section className="nr iv iv-abr" id="investing-from-abroad">
        <Room />
        <div className="iv-tx">
          <p className="nr-lb">Investing from abroad</p>
          <h2>
            {'Your money’s journey, '}
            <em>there and back.</em>
          </h2>
          <p>Buying is the easy half. Plan how the money comes home before you send it.</p>
          <div className="nr-acts">
            <Link className="sv-btn nr-ink" href="/nri-connect">
              Visit NRI Connect <Arrow />
            </Link>
            <Chat className="sv-btn nr-out" text={DESK}>
              Talk to the desk
            </Chat>
          </div>
        </div>
        <div className="iv-stage">
          <GoldTree />
          <ul>
            {journey.map((x) => (
              <li key={x.title}>
                <Round item={x} sizes="180px" />
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="iv-nt">
          General information, December 2026. Sale money can be sent abroad for up to two homes. Please confirm your
          case with a chartered accountant.
        </p>
      </section>

      <ConnectSection interest={deskInterest} />
    </>
  );
}

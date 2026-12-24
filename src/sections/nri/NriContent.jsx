import Link from 'next/link';
import Img from '@/components/ui/Img';
import { NriCity, NriClocks, TimeIn } from '@/features/nri/NriClock';
import NriBooking from '@/features/nri/NriBooking';
import { nriInterest } from '@/data/home';
import { nriCall, nriConnectPhoto, nriHelp, nriHero, nriPapers, nriPhone, nriSteps, nriWebinarPhoto } from '@/data/nri';
import { whatsapp } from '@/lib/whatsapp';

const DESK = 'Hello GoRealty, I am an NRI and would like help buying a home in Hyderabad.';
const TOUR = 'Hello GoRealty, I am an NRI and would like to book a live video tour.';
/** The phone's road, winding past the seven steps. */
const WIND =
  'M92 0V69C92 160 298 116 298 207S92 254 92 345 298 392 298 483 92 530 92 621 298 668 298 759 92 806 92 897V966';
const PAPERS = 'Hello GoRealty, I am an NRI and have a question about property documents.';
const Arrow = () => <span aria-hidden="true">→</span>;

/** A link that opens WhatsApp with a ready message. */
const Chat = ({ text, className, children }) => (
  <a className={className} href={whatsapp(text)} target="_blank" rel="noopener">
    {children}
  </a>
);

/** Words that differ between the laptop design and the phone design. */
const Two = ({ laptop, phone }) => (
  <>
    <span className="nr-lap">{laptop}</span>
    <span className="nr-ph">{phone}</span>
  </>
);

/** NRI Connect: how GoRealty helps a buyer who lives abroad, end to end. The words and pictures are in data/nri.js. */
export default function NriContent() {
  return (
    <NriCity>
      <section className="nr nr-hero">
        <div className="nr-hpic nr-ph">
          <Img src={nriPhone.hero} alt="" loading="lazy" sizes="210vw" />
        </div>
        <p className="nr-lb">NRI Connect</p>
        <div>
          <div className="nr-word" role="img" aria-label="Home">
            <div className="ho">
              <Img src={nriHero.day} alt="" sizes="(max-width: 760px) 100vw, 50vw" fetchPriority="high" />
            </div>
            <div className="me">
              <Img src={nriHero.evening} alt="" sizes="(max-width: 760px) 100vw, 50vw" fetchPriority="high" />
            </div>
          </div>
          <NriClocks />
        </div>
        <div className="nr-hft">
          <h1>
            <Two
              laptop={
                <>
                  {'Your morning there. '}
                  <em>Your home here.</em>
                </>
              }
              phone={
                <>
                  {'See the home live, '}
                  <em>from your sofa.</em>
                </>
              }
            />
          </h1>
          <p>
            <Two
              laptop="We guide you, show you homes on video, handle the documentation and stay with you until you hold the keys."
              phone="Walk through the site, the view and the rooms with our team on a live video tour."
            />
          </p>
          <div className="nr-acts">
            <a className="sv-btn nr-ink nr-lap" href="#webinars">
              Book a webinar <Arrow />
            </a>
            <Chat className="sv-btn nr-ink nr-ph" text={TOUR}>
              Book a live tour
            </Chat>
            <Chat className="sv-btn nr-out" text={DESK}>
              Talk to our NRI desk
            </Chat>
          </div>
        </div>
      </section>

      <section className="nr nr-over" id="overview">
        <div className="nr-ot">
          <p className="nr-lb">What we do for you</p>
          <h2>Overview</h2>
        </div>
        <div className="nr-ring">
          <div className="nr-mid">
            <h3>
              <span>Everything </span>
              <span>you need, </span>
              <em>from one team.</em>
            </h3>
            <p>You live abroad. We do the walking, the asking and the paperwork in Hyderabad.</p>
          </div>
          <ul>
            {nriHelp.map((x) => (
              <li key={x.href}>
                <div className="nr-cir">
                  <Img src={x.img} alt="" loading="lazy" sizes="300px" />
                </div>
                <div className="nr-ct">
                  <h3>
                    <a href={x.href}>{x.title}</a>
                  </h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Chat className="sv-btn nr-ink nr-ph" text={DESK}>
            Talk to our NRI desk <Arrow />
          </Chat>
        </div>
      </section>

      <section className="nr nr-how" id="how-it-works">
        <div className="nr-hd">
          <div>
            <p className="nr-lb">How it works</p>
            <h2>
              {'A clear path '}
              <em>home.</em>
            </h2>
          </div>
          <p>Seven clear steps. You always know what you do, and what we do for you.</p>
        </div>
        <div className="nr-stage">
          <svg className="nr-road" viewBox="-100 -50 200 100" aria-hidden="true">
            <path d="M-100-22H72Q92-22 92-2T72 20H-100" stroke="#e8decd" strokeWidth="9" />
            <path d="M-100-22H72Q92-22 92-2T72 20H-100" stroke="#a98b5d" strokeWidth=".5" strokeDasharray="3 2.4" />
          </svg>
          <svg className="nr-wind nr-ph" viewBox="0 0 390 966" preserveAspectRatio="none" aria-hidden="true">
            <path d={WIND} stroke="#e2d6bf" strokeWidth="30" />
            <path d={WIND} stroke="#a98b5d" strokeWidth="2" strokeDasharray="11 9" />
          </svg>
          <ol className="nr-steps">
            {nriSteps.map((x, i) => (
              <li key={x.title}>
                <div className="nr-pic">
                  <Img
                    src={x.img}
                    alt=""
                    loading="lazy"
                    sizes="(max-width: 760px) 120px, 240px"
                    style={{ objectPosition: x.at }}
                  />
                  <span aria-hidden="true">{i + 1}</span>
                </div>
                <div className="nr-stx">
                  <h3>{x.title}</h3>
                  <p>{x.we}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nr nr-tour" id="virtual-tours">
        <div className="nr-hd">
          <div>
            <p className="nr-lb">Virtual tours</p>
            <h2>
              <Two
                laptop={
                  <>
                    {'One link. '}
                    <em>The whole family.</em>
                  </>
                }
                phone={
                  <>
                    {'See it together, '}
                    <em>wherever you are.</em>
                  </>
                }
              />
            </h2>
          </div>
          <p>We take you there on a live video call. You ask, we show, and your parents join from home.</p>
        </div>
        <div className="nr-call">
          <div className="nr-home">
            <Img
              src={nriCall.home}
              alt="A double height living room shown on a live video tour"
              loading="lazy"
              sizes="(max-width: 760px) 100vw, 70vw"
            />
            <span className="nr-live">Live from the home</span>
            <div className="nr-say nr-lap">
              <q>{nriCall.quote.slice(1, -1)}</q>
              <Chat className="sv-btn sv-pap" text={TOUR}>
                Book a live tour <Arrow />
              </Chat>
            </div>
          </div>
          {nriCall.people.map((x) => (
            <div className="nr-face" key={x.name}>
              <Img
                src={x.img}
                alt=""
                loading="lazy"
                sizes="(max-width: 760px) 50vw, 26vw"
                style={{ objectPosition: x.at }}
              />
              <p>
                <b>{x.name}</b>
                <span>
                  <TimeIn zone={x.zone} /> there now
                </span>
              </p>
            </div>
          ))}
        </div>
        <div className="nr-ask nr-ph">
          <q>{nriCall.quote.slice(1, -1)}</q>
          <Chat className="sv-btn nr-ink" text={TOUR}>
            Book a live tour <Arrow />
          </Chat>
        </div>
      </section>

      <section className="nr nr-docs" id="documentation">
        <div className="nr-hd ce">
          <p className="nr-lb">Documentation</p>
          <h2>
            <Two
              laptop={
                <>
                  {'The paperwork, '}
                  <em>handled for you.</em>
                </>
              }
              phone={
                <>
                  {'Nothing signed '}
                  <em>without you.</em>
                </>
              }
            />
          </h2>
          <p>You send a few papers once. We prepare, check and follow up the rest.</p>
        </div>
        <ul className="nr-fan">
          {nriPapers.map((x) => (
            <li key={x.title}>
              <div className="nr-pic">
                <Img
                  src={x.img}
                  alt=""
                  loading="lazy"
                  sizes="(max-width: 760px) 50vw, 340px"
                  style={{ objectPosition: x.at }}
                />
              </div>
              <div className="nr-ptx">
                <small>{x.tag}</small>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Chat className="sv-btn nr-ink nr-ph" text={PAPERS}>
          Ask about a document <Arrow />
        </Chat>
      </section>

      <section className="nr nr-web" id="webinars">
        <div className="nr-wpic nr-ph">
          <Img src={nriPhone.dusk} alt="" loading="lazy" sizes="130vw" />
        </div>
        <Img className="nr-bg" src={nriWebinarPhoto} alt="" loading="lazy" />
        <div className="nr-hd ce">
          <p className="nr-lb">Webinars</p>
          <h2>
            {'Your evening. '}
            <em>Our live session.</em>
          </h2>
          <p>Pick any date and any time that suits your city. There are no fixed slots.</p>
        </div>
        <NriBooking />
      </section>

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
            <Link className="sv-btn nr-ink" href="/#enquire" data-project={nriInterest}>
              Enquire now <Arrow />
            </Link>
            <Link className="sv-btn nr-out" href="/apartments">
              Explore more
            </Link>
          </div>
          <p className="nr-desk">
            Our team is in Nanakramguda, Hyderabad, with NRI desks in Dubai and Cumming, GA, USA.
          </p>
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
    </NriCity>
  );
}

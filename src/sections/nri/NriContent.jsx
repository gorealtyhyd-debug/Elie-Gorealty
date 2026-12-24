import Link from 'next/link';
import Img from '@/components/ui/Img';
import Icon from '@/components/ui/Icon';
import WebinarVideo from '@/components/forms/WebinarVideo';
import { NriCity, NriClock, NriSlots } from '@/features/nri/NriClock';
import { faqTopics } from '@/data/faqs';
import { nriInterest } from '@/data/home';
import { nriDocuments, nriHelp, nriPoa, nriSteps, nriTours } from '@/data/nri';
import { projects } from '@/data/projects';
import { projectPlace } from '@/lib/projectSeo';
import { whatsapp } from '@/lib/whatsapp';

const chat = whatsapp('Hello GoRealty, I am an NRI and would like help buying a home in Hyderabad.');
const tours = nriTours.map((slug) => projects.find((p) => p.slug === slug)).filter((p) => p?.walk);
const tourCount = projects.filter((p) => p.walk).length;
// the questions about buying; selling and its taxes stay on the FAQs page
const questions = faqTopics.find((t) => t.id === 'nri-investment').questions.filter((x) => !/TDS/.test(x.q));

/** Opens the Enquire now popup on "I'm an NRI", with the webinar video and calendar. */
const Book = ({ className, children }) => (
  <Link className={className} href="/#enquire" data-project={nriInterest}>
    {children}
  </Link>
);

/** NRI Connect: how GoRealty helps a buyer who lives abroad, end to end. The words are in data/nri.js. */
export default function NriContent() {
  return (
    <NriCity>
      <section className="nr-hero" data-dark>
        <Img src="/assets/video/gorealty-hyderabad-city-skyline-at-sunset.webp" alt="" fetchPriority="high" />
        <div className="nr-in">
          <nav className="nr-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {' · NRI Connect'}
          </nav>
          <h1 className="sv-d">
            <span>You live abroad. </span>
            <span>
              {'We handle '}
              <em>Hyderabad.</em>
            </span>
          </h1>
          <p>
            Buy a home here without flying in for every step. We guide you, show you the homes on video, handle the
            documentation and stay with you from the first call to the keys.
          </p>
          <div className="sv-acts">
            <Book className="sv-btn sv-pap">Book a webinar slot</Book>
            <a className="sv-btn sv-ln" href={chat} target="_blank" rel="noopener">
              WhatsApp our NRI desk
            </a>
          </div>
          <NriClock />
        </div>
      </section>

      <section className="sv-sec nr-help">
        <h2 className="sv-d">
          {'Everything you need, '}
          <em>from one team.</em>
        </h2>
        <ul>
          {nriHelp.map(([href, title, text]) => (
            <li key={href}>
              <a href={href}>
                <h3 className="sv-d">{title}</h3>
                <p>{text}</p>
                <Icon name="arrowRight" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="nr-steps" id="guidance">
        <div className="sv-sec">
          <div className="sv-top">
            <h2 className="sv-d">
              {'From first call '}
              <em>to the keys.</em>
            </h2>
            <p>Seven steps. At each one, your part is short and ours is clear.</p>
          </div>
          <div className="nr-cols" aria-hidden="true">
            <span>Your part</span>
            <span>Our part</span>
          </div>
          <ol>
            {nriSteps.map((s) => (
              <li key={s.title}>
                <h3 className="sv-d">{s.title}</h3>
                <p>
                  <span>You</span>
                  {s.you}
                </p>
                <p className="we">
                  <span>GoRealty</span>
                  {s.we}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nr-tour" id="virtual-tour" data-dark>
        <div className="sv-sec">
          <div className="sv-top">
            <h2 className="sv-d">
              {'See it before '}
              <em>you fly.</em>
            </h2>
            <p>
              {`Our team takes you through the site live on a video call. Before that, walk through ${tourCount} homes in 3D on this website, at any hour.`}
            </p>
          </div>
          <div className="nr-tg">
            {tours.map((p, i) => {
              const { name, place } = projectPlace(p);
              return (
                <Link key={p.slug} href={`/projects/${p.slug}#walk`}>
                  <Img
                    src={p.walk.poster}
                    alt={`3D walkthrough of a home at ${name}`}
                    sizes={i ? '(max-width: 900px) 100vw, 33vw' : '(max-width: 900px) 100vw, 66vw'}
                    loading="lazy"
                  />
                  <span>
                    <b className="sv-d">{name}</b>
                    <small>{place}</small>
                  </span>
                  <i>
                    <Icon name="play" />
                    Walk through
                  </i>
                </Link>
              );
            })}
          </div>
          <div className="sv-acts">
            <a
              className="sv-btn sv-br"
              href={whatsapp('Hello GoRealty, I am an NRI and would like to book a live video tour.')}
              target="_blank"
              rel="noopener"
            >
              Book a live video tour
            </a>
            <Link className="sv-btn sv-ln" href="/apartments">
              See all projects
            </Link>
          </div>
        </div>
      </section>

      <section className="sv-sec nr-docs" id="documents">
        <div className="sv-top">
          <h2 className="sv-d">
            {'We handle '}
            <em>the documentation.</em>
          </h2>
          <p>You send a few papers once. We prepare, check and follow up the rest.</p>
        </div>
        <div className="nr-dg">
          <div>
            <h3>You keep ready</h3>
            <ul>
              {nriDocuments.you.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="we">
            <h3>We take care of</h3>
            <ul>
              {nriDocuments.we.map((d) => (
                <li key={d}>
                  <Icon d="m5 12.5 4.5 4.5L19 7.5" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="nr-poa">
          <h3 className="sv-d">Cannot travel to sign?</h3>
          <ol>
            {nriPoa.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nr-web" id="webinars">
        <div className="sv-sec">
          <div>
            <h2 className="sv-d">
              {'Join a webinar '}
              <em>from your city.</em>
            </h2>
            <p>
              Meet our team live, hear about the projects and localities, and ask your questions. These are the next
              sessions, in your time and in India time.
            </p>
            <NriSlots />
            <Book className="sv-btn nr-ink">Book a webinar slot</Book>
          </div>
          <div>
            <WebinarVideo />
            <p className="nr-cap">Watch a past webinar: villa communities in South Hyderabad.</p>
          </div>
        </div>
      </section>

      <section className="sv-sec nr-faq">
        <div>
          <h2 className="sv-d">
            {'Questions NRIs '}
            <em>ask us.</em>
          </h2>
          <Link className="nr-more" href="/faqs">
            Read all FAQs
          </Link>
        </div>
        <div>
          {questions.map((x) => (
            <details key={x.q} name="nri-faq">
              <summary>
                {x.q}
                <Icon name="plus" />
              </summary>
              <div dangerouslySetInnerHTML={{ __html: x.a }} />
            </details>
          ))}
        </div>
      </section>

      <section className="sv-cta" data-dark>
        <div className="sv-sec">
          <div>
            <h2 className="sv-d">
              {'Your home in Hyderabad starts with '}
              <em>one call.</em>
            </h2>
            <p>Our team is in Nanakramguda, Hyderabad, with NRI desks in Dubai and Cumming, GA, USA.</p>
          </div>
          <div className="sv-acts">
            <Book className="sv-btn sv-br">Book a webinar slot</Book>
            <a className="sv-btn sv-ln" href={chat} target="_blank" rel="noopener">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </NriCity>
  );
}

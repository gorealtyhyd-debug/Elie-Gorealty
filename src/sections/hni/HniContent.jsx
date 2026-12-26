import Img from '@/components/ui/Img';
import { hniTitle, photos, principles, services, statements, steps, topics } from '@/data/hni';
import HniIcon from './HniIcon';
import PrivacyDial from './PrivacyDial';
import PrivateEnquiry from './PrivateEnquiry';

/* The buttons link to anchors that PrivateEnquiry listens to: it opens the right form, then scrolls to it. */
const TO = { sale: '#private-sale', acquire: '#private-acquisition', time: '#appointment', meet: '#private-meeting' };

const Ring = ({ src, at, sizes = '400px' }) => (
  <div className="hn-ring">
    <Img src={src} alt="" loading="lazy" sizes={sizes} style={{ objectPosition: at }} />
  </div>
);

const Service = ({ item }) => (
  <div>
    <p>{item.who}</p>
    <h3>{item.title}</h3>
    <p>{item.text}</p>
    <ul>
      {item.points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
    <a className="hn-btn" href={TO[item.kind]}>
      {item.button}
    </a>
  </div>
);

const Step = ({ n }) => (
  <li className={`hn-card${n > 1 ? ' navy' : ''}`}>
    <b className="hn-num">{n + 1}</b>
    <div>
      <h3>{steps[n][0]}</h3>
      <p>{steps[n][1]}</p>
    </div>
  </li>
);

/** HNI Connect: a private advisory for homes above ₹5 crore. The words and pictures are in data/hni.js. */
export default function HniContent() {
  return (
    <>
      <section className="hn hn-hero dark" data-dark>
        <Img
          className="hn-bg"
          src={photos.hero}
          alt="Grand staircase at night with candles lit"
          sizes="(max-width: 760px) 100vw, 60vw"
          fetchPriority="high"
        />
        <div className="hn-tx">
          <p className="hn-lb">{hniTitle}</p>
          <h1>
            {'Exceptional properties. '}
            <em>Exceptional discretion.</em>
          </h1>
          <p className="hn-sb">
            A more private way to buy and sell extraordinary real estate, typically valued at ₹5 crore and above.
          </p>
          <div className="hn-acts">
            <a className="hn-btn" href={TO.sale}>
              I’m considering selling
            </a>
            <a className="hn-btn line" href={TO.acquire}>
              I’m looking to acquire
            </a>
          </div>
          <p className="hn-nt">Private consultations by appointment. No unsolicited calls.</p>
        </div>
      </section>

      <section className="hn hn-why cream" id="our-approach">
        <div className="hn-hd">
          <p className="hn-lb">Our philosophy</p>
          <h2>
            {'Discretion is '}
            <em>our priority.</em>
          </h2>
        </div>
        <div className="hn-orbit">
          <Ring src={photos.talk} at="50% 40%" />
          {principles.map(([t, p]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <a className="hn-btn" href={TO.time}>
          Private consultation
        </a>
      </section>

      <section className="hn hn-two cream" id="private-services">
        <div className="hn-hd">
          <p className="hn-lb">Two private services</p>
          <h2>
            {'For those who own. '}
            <em>For those who seek.</em>
          </h2>
        </div>
        <div className="hn-pair">
          <Service item={services[0]} />
          <div className="hn-venn" aria-hidden="true">
            <Ring src={photos.sale} at="55% 50%" sizes="300px" />
            <Ring src={photos.acquire} at="70% 50%" sizes="300px" />
            <b>
              Private
              <br />
              introduction
            </b>
          </div>
          <Service item={services[1]} />
        </div>
      </section>

      <section className="hn hn-promise dark" id="privacy" data-dark>
        <PrivacyDial />
      </section>

      <section className="hn hn-how cream" id="how-we-connect">
        <div className="hn-hd">
          <p className="hn-lb">How we connect</p>
          <h2>
            {'Not every conversation '}
            <em>starts with a phone call.</em>
          </h2>
        </div>
        <div className="hn-meet">
          <ol>
            <Step n={0} />
            <Step n={1} />
          </ol>
          <Ring src={photos.meet} at="50% 50%" />
          <ol start="3">
            <Step n={2} />
            <Step n={3} />
          </ol>
        </div>
        <a className="hn-btn" href={TO.time}>
          Choose my time
        </a>
      </section>

      <section className="hn hn-room dark" id="consultation-rooms" data-dark>
        <Img
          className="hn-bg"
          src={photos.room}
          alt="Two people talking at a private table in a panelled room"
          loading="lazy"
          sizes="(max-width: 760px) 200vw, 100vw"
        />
        <div className="hn-hd">
          <p className="hn-lb">Private consultation rooms</p>
          <h2>
            {'Important decisions deserve '}
            <em>the right setting.</em>
          </h2>
          <p className="hn-sb">
            If you prefer to meet face to face, we arrange a private consultation in a dedicated meeting space.
          </p>
          <a className="hn-btn" href={TO.meet}>
            Request a meeting
          </a>
        </div>
        <ul className="hn-topics">
          {topics.map(([icon, t, p]) => (
            <li className="hn-card" key={t}>
              <HniIcon name={icon} />
              <h3>{t}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ul>
      </section>

      <PrivateEnquiry />

      <section className="hn hn-end" id="our-position">
        <div>
          <p className="hn-lb">Our position</p>
          <h2>
            {'Beyond property. '}
            <em>Beyond public listings.</em>
          </h2>
          <p className="hn-sb">
            A private real estate advisory for those who value exceptional residences, meaningful relationships and
            absolute discretion.
          </p>
          <div className="hn-acts">
            <a className="hn-btn" href={TO.time}>
              Request a private consultation
            </a>
          </div>
          <p className="hn-nt">Private by approach. Personal by design.</p>
        </div>
        <div className="hn-arch">
          <Img
            src={photos.entrance}
            alt="Lit entrance of a private villa at night"
            loading="lazy"
            sizes="390px"
            style={{ objectPosition: '50% 60%' }}
          />
        </div>
        <div className="hn-say">
          {statements.map(([who, text]) => (
            <blockquote key={who}>
              <small>{who}</small>
              {text}
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}

import Img from '@/components/ui/Img';
import { hniTitle, photos, principles, promises, services, steps } from '@/data/hni';
import ConsultationRooms from './ConsultationRooms';
import PrivateMeeting from './PrivateMeeting';

/* The buttons link to anchors that PrivateMeeting listens to: it fills in the choice, then scrolls to itself. */
const TO = { sale: '#private-sale', acquire: '#private-acquisition', time: '#appointment', meet: '#private-meeting' };

const Ring = ({ src, at, sizes = '400px' }) => (
  <div className="hn-ring">
    <Img src={src} alt="" loading="lazy" sizes={sizes} style={{ objectPosition: at }} />
  </div>
);

/* Keeps words such as pre-launch on one line, with the straight hyphen of the text font: the heading font's is slanted. */
const hyphens = (text) =>
  text.split(/(\w+-\w+)/).map((w, i) =>
    i % 2 ? (
      <span className="hn-hy" key={i}>
        {w.split('-')[0]}
        <i>-</i>
        {w.split('-')[1]}
      </span>
    ) : (
      w
    )
  );

const HOUSES = { sale: [photos.sale, '55% 50%'], acquire: [photos.acquire, '70% 50%'] };
const House = ({ kind }) => <Ring src={HOUSES[kind][0]} at={HOUSES[kind][1]} sizes="300px" />;

/* On phones the two services are the pages of a book, each with its own ring; on laptops the rings meet in the middle. */
const Service = ({ item }) => (
  <div>
    <House kind={item.kind} />
    <p>{item.who}</p>
    <h3>{item.title}</h3>
    <p className="hn-more">{item.text}</p>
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

/** HNI Connect: a private advisory for homes above ₹5 crore. The words and pictures are in data/hni.js. */
export default function HniContent() {
  return (
    <>
      <section className="hn hn-hero dark" data-dark>
        <Img
          className="hn-bg"
          src={photos.hero}
          alt="Courtyard villa with an emerald pool at dusk"
          sizes="100vw"
          fetchPriority="high"
        />
        <Img className="hn-bg hn-navy" src={photos.heroNavy} alt="" sizes="100vw" />
        <div className="hn-hd">
          <p className="hn-lb">{hniTitle}</p>
          <h1>
            {'Luxury residential advisory '}
            <em>for HNIs and UHNIs.</em>
          </h1>
          <p className="hn-sb">
            Our luxury real estate advisory in Hyderabad guides HNIs, UHNIs, family offices, NRIs and global investors to
            exclusive villas, penthouses and residences through market intelligence, private introductions and complete
            discretion.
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
        <Img className="hn-bg" src={photos.paper} alt="" loading="lazy" sizes="100vw" />
        <div className="hn-page">
          <div className="hn-written">
            <div className="hn-pen" aria-hidden="true">
              <Img src={photos.pen} alt="" loading="lazy" sizes="(max-width: 1100px) min(100vw, 640px), 62vw" />
            </div>
            <p className="hn-lb">Luxury real estate advisory</p>
            <h2>
              {'Advisory focused on '}
              <em>your wealth.</em>
            </h2>
            <ul>
              {principles.map(([t, p]) => (
                <li key={t}>
                  <h3>{hyphens(t)}</h3>
                  <p>{hyphens(p)}</p>
                </li>
              ))}
            </ul>
            <svg viewBox="0 0 160 60" aria-hidden="true">
              <path d="M0 42C12 50 22 54 36 51 66 44 76 16 60 10 44 6 36 36 60 48 90 62 130 45 160 45" />
            </svg>
          </div>
          <a className="hn-btn" href={TO.time}>
            Private consultation
          </a>
        </div>
      </section>

      <section className="hn hn-two cream" id="private-services">
        <Img className="hn-bg" src={photos.library} alt="" loading="lazy" sizes="100vw" />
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
            <House kind="sale" />
            <House kind="acquire" />
            <b>
              Private
              <br />
              introduction
            </b>
          </div>
          <Service item={services[1]} />
        </div>
      </section>

      <section className="hn hn-how cream" id="how-we-connect">
        <div className="hn-hd">
          <p className="hn-lb">How we connect</p>
          <h2>
            {'Not every conversation '}
            <em>starts with a phone call.</em>
          </h2>
          <p className="hn-sb">
            You decide when and how we connect. The process is simple, private and respectful of your schedule.
          </p>
        </div>
        <ol className="hn-moments">
          {steps.map((s) => (
            <li key={s.title}>
              <Img src={s.img} alt="" loading="lazy" sizes="(max-width: 760px) 100vw, (max-width: 940px) 50vw, 25vw" />
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="hn hn-promise dark" id="privacy" data-dark>
        <Img className="hn-bg" src={photos.door} alt="" loading="lazy" sizes="100vw" />
        <div className="hn-door" aria-hidden="true">
          <Img src={photos.knocker} alt="" loading="lazy" sizes="(max-width: 760px) 300px, 36vw" />
        </div>
        <div className="hn-vow">
          <div>
            <p className="hn-lb">The privacy promise</p>
            <h2>
              {'Your privacy is not a feature. '}
              <em>It is our operating principle.</em>
            </h2>
            <p className="hn-sb">
              A conversation only when you choose. We understand that sharing your contact details is a matter of trust.
            </p>
          </div>
          <ul>
            {promises.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationRooms meeting={TO.meet} />

      <PrivateMeeting />

      <section className="hn hn-end dark" id="our-position" data-dark>
        <Img
          className="hn-bg"
          src={photos.end}
          alt="Stone villa with a pool at dusk, its lights on"
          loading="lazy"
          sizes="(max-width: 760px) 200vw, 100vw"
        />
        <div className="hn-hd">
          <p className="hn-lb">Our position</p>
          <h2>
            {'Beyond property. '}
            <em>Beyond public listings.</em>
          </h2>
          <p className="hn-sb">
            A private real estate advisory for those who value exceptional residences, meaningful relationships and
            absolute discretion.
          </p>
          <a className="hn-btn" href={TO.time}>
            Request a private consultation
          </a>
          <p className="hn-nt">Private by approach. Personal by design.</p>
        </div>
      </section>
    </>
  );
}

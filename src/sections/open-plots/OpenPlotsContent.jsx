import PlotFinder from '@/features/listings/PlotFinder';
import Img from '@/components/ui/Img';

const cardSizes = '(max-width: 620px) 90vw, (max-width: 1080px) 45vw, 320px';

const checks = [
  {
    title: 'Approved layout',
    text: 'HMDA or DTCP layout approval and, where it applies, RERA registration, checked against the official records.',
    photo: 'terrace-apartments-with-gardens',
    icon: (
      <>
        <path d="M12 3.5 19 6v5.5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </>
    ),
  },
  {
    title: 'Clear title',
    text: 'Link documents and encumbrance history read end to end, so the land you buy has a clean chain of ownership.',
    photo: 'courtyard-villa-with-pool',
    icon: (
      <>
        <path d="M7 3.5h7l4 4v13H7z" />
        <path d="M14 3.5v4h4M10 12h5M10 15.5h5" />
      </>
    ),
  },
  {
    title: 'Ready on the ground',
    text: 'Roads, drainage, water and power lines visited and photographed on site, not taken from a brochure.',
    photo: 'garden-facing-residential-towers',
    icon: (
      <>
        <path d="M3 17l5-10 8 3 5 7z" />
        <path d="M8 7v10M16 10v7" />
      </>
    ),
  },
  {
    title: 'Location that grows',
    text: 'Distance to the ORR, upcoming RRR, jobs and schools measured, with registry price trends for the area.',
    photo: 'high-rise-community-at-dusk',
    icon: (
      <>
        <path d="M12 20.5s-6-5.4-6-10.5a6 6 0 1 1 12 0c0 5.1-6 10.5-6 10.5z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
  },
];

const nextSteps = [
  { title: 'Join the list', text: 'Share your area, plot size and budget. It takes under a minute.', open: true },
  {
    title: 'Get a verified shortlist',
    text: 'We send matching layouts with approvals, title notes and price per square yard.',
  },
  { title: 'Visit with an advisor', text: 'Walk the plot with us, or join on video if you are abroad.' },
];

/* Open plots: coming soon, the four checks every layout must clear, what happens next, and the early access form. */
export default function OpenPlotsContent() {
  return (
    <>
      <section className="op-hero" data-dark>
        <Img
          src="/assets/img/gorealty-hyderabad-luxury-villa-infinity-pool-at-dusk.webp"
          alt="Landscaped plot at dusk"
        />
        <div className="op-in">
          <div className="op-tx">
            <span className="op-badge">
              <i></i>Coming soon
            </span>
            <h1 className="op-d">
              {'Open plots, '}
              <em>coming soon.</em>
            </h1>
            <p className="op-lead">
              We are verifying approved plot layouts around Hyderabad before we list a single one. Join the early access
              list and you will see them first, with titles and approvals already checked.
            </p>
            <nav className="op-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              {' · Projects · Open plots'}
            </nav>
          </div>
          <PlotFinder />
        </div>
      </section>
      <section className="op-ck">
        <div className="op-ck-hd">
          <div>
            <span className="op-ck-k">Why the wait</span>
            <h2>
              {'Every plot is checked '}
              <em>before</em>
              {' you see it.'}
            </h2>
          </div>
          <p>
            Land is where buyers lose the most money to shortcuts. So we are doing the slow part first. A layout reaches
            this page only after it clears all four checks.
          </p>
        </div>
        <div className="op-ck-g">
          {checks.map((c, i) => (
            <article key={c.title}>
              <div className="op-ck-ph">
                <Img
                  src={`/assets/img/gorealty-hyderabad-luxury-${c.photo}.webp`}
                  alt=""
                  loading="lazy"
                  sizes={cardSizes}
                />
              </div>
              <span className="op-ck-ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {c.icon}
                </svg>
              </span>
              <span className="op-ck-n">{`0${i + 1}`}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="op-nx">
        <div className="op-nx-ph">
          <Img
            src="/assets/img/gorealty-hyderabad-luxury-modern-villa-with-pool.webp"
            alt="Modern villa with a long pool and palm trees"
            loading="lazy"
          />
        </div>
        <div className="op-nx-tx">
          <span className="op-nx-k">What happens next</span>
          <h2>
            {'From waiting list to '}
            <em>site visit.</em>
          </h2>
          <p className="op-nx-lead">
            No spam and no pressure. You hear from us only when there is a verified plot that matches what you asked
            for.
          </p>
          <ol className="op-nx-steps">
            {nextSteps.map((s, i) => (
              <li key={s.title} className={s.open ? 'now' : undefined}>
                <span className="op-nx-n">{`0${i + 1}`}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="op-nx-tag">{s.open ? 'Open now' : 'On launch'}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="op-sec">
        <div className="op-hd">
          <div>
            <span className="op-k">In the meantime</span>
            <h2 className="op-d">
              {'Homes that are '}
              <em>ready to explore.</em>
            </h2>
          </div>
          <p>Our apartments and villas are verified the same way and available to view today.</p>
        </div>
        <div className="op-alt">
          <a className="op-a" href="/apartments">
            <Img src="/assets/img/gorealty-hyderabad-luxury-residential-towers-at-dusk.webp" alt="" loading="lazy" />
            <div>
              <span style={{ all: 'unset' }}>
                <b>Apartments</b>
                <small>Sky homes and high-rise living</small>
              </span>
              <span aria-hidden="true">→</span>
            </div>
          </a>{' '}
          <a className="op-a" href="/villas">
            <Img src="/assets/img/gorealty-hyderabad-luxury-modern-villa-with-pool.webp" alt="" loading="lazy" />
            <div>
              <span style={{ all: 'unset' }}>
                <b>Villas</b>
                <small>Gated communities and triplex homes</small>
              </span>
              <span aria-hidden="true">→</span>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}

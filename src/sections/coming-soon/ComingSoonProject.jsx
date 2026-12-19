import ProjectAlertForm from '@/components/forms/ProjectAlertForm';
import Img from '@/components/ui/Img';

/**
 * A project page that is not ready yet: the key facts we already have, a "coming soon" badge and the early
 * access form. Uses the Open plots design (variant "plots").
 */
export default function ComingSoonProject({ c }) {
  return (
    <>
      <section className="op-hero" data-dark>
        <Img src={c.img} alt={c.alt} />
        <div className="op-in">
          <div>
            <span className="op-badge">
              <i></i>Coming soon
            </span>
            <h1 className="op-d">
              {`${c.name}, `}
              <em>coming soon.</em>
            </h1>
            <p className="op-lead">{c.lead}</p>
            <nav className="op-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              {' · '}
              <a href="/apartments">Apartments</a>
              {` · ${c.name}`}
            </nav>
          </div>
          <ProjectAlertForm project={c.name} homes={c.homes} page={c.path} />
        </div>
      </section>
      <section className="op-sec">
        <div className="op-hd">
          <div>
            <span className="op-k">What we know so far</span>
            <h2 className="op-d">
              {'The project '}
              <em>at a glance.</em>
            </h2>
          </div>
          <p>
            Floor plans, prices and the 3D walkthrough are being prepared. Everything below is from the RERA record.
          </p>
        </div>
        <div className="op-chk">
          {c.facts.map(([k, v], i) => (
            <article className="op-c" key={k}>
              <i>{String(i + 1).padStart(2, '0')}</i>
              <b>{v}</b>
              <p>{k}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import ProjectCard from '@/components/cards/ProjectCard';
import LaunchCards from '@/features/listings/LaunchCards';
import ShortlistBand from '@/sections/listings/ShortlistBand';
import Img from '@/components/ui/Img';
import { cardsOf } from '@/lib/collections';
import { stageOf } from '@/lib/launchStage';
import { poster } from '@/lib/media';
import Answers from './Answers';
import CollectionLinks from './CollectionLinks';
import PageCards from './PageCards';

const FILM = { area: 'skyline', size: 'towers', need: 'project', builder: 'hero' };

/** Every fact of the list in one table, so projects can be compared without opening each page. */
function Compare({ c }) {
  const floors = c.rows.some((r) => r.floors);
  return (
    <section className="cmp" aria-label="Comparison table">
      <h2>
        Side by <em>side.</em>
      </h2>
      <div className="cmp-w" tabIndex={0} role="region" aria-label="Comparison table, scrolls sideways">
        <table>
          <thead>
            <tr>
              {['Project', 'Builder', 'Area', 'Homes', 'Size, sft', floors && 'Floors', 'Completion', 'TS RERA']
                .filter(Boolean)
                .map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(({ name, href, builder, area, floors: top, listing: l }) => (
              <tr key={name}>
                <th scope="row">
                  <Link href={href}>{name}</Link>
                </th>
                <td>{builder || '–'}</td>
                <td>{area || 'Hyderabad'}</td>
                <td>{l.config.replace(/ Apartments$/, '') || 'On request'}</td>
                <td>{l.size || 'On request'}</td>
                {floors && <td>{top || '–'}</td>}
                <td>{l.completion || 'On request'}</td>
                <td>{l.reraNo || (l.rera ? 'Registered' : 'To be announced')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** One search page: heading, project cards, comparison table, answers and links to the other searches. */
export default function CollectionPage({ c }) {
  return (
    <PageShell variant="listing" active="projects">
      <section className="lhero col-hero" data-dark>
        <div className="media" aria-hidden="true">
          <Img src={poster(FILM[c.group])} alt="" fetchPriority="high" />
        </div>
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> · <Link href="/hyderabad">Hyderabad</Link> · <b>{c.label}</b>
        </nav>
        <h1 dangerouslySetInnerHTML={{ __html: c.h1 }} />
        <p>{c.intro}</p>
      </section>
      <section className="col-about">
        <p className="lcount">
          <b>{c.count}</b> projects
        </p>
        <p>{c.about}</p>
      </section>
      <h2 className="sr-only">Projects</h2>
      {c.tabs ? (
        <LaunchCards
          label={c.label}
          items={cardsOf(c).map((card, i) => ({ card, stage: stageOf(c.rows[i].listing) }))}
        />
      ) : (
        <section className="lgrid gc-grid" aria-label={c.label}>
          {cardsOf(c).map((card, i) => (
            <ProjectCard key={card.name} card={card} eager={i < 4} />
          ))}
        </section>
      )}
      <Compare c={c} />
      <p className="lnote">
        {c.note && <>{c.note} </>}
        Configurations, sizes, floors and completion dates are as published by the developers or on TS RERA and may
        change; please confirm with our team before you decide. Some photographs are illustrative and do not show the
        named project.
      </p>
      {c.tabs && <PageCards />}
      <Answers h2="Good to <em>know.</em>" items={c.answers} />
      <CollectionLinks h2="More ways to <em>look.</em>" skip={c.slug} />
      <ShortlistBand />
    </PageShell>
  );
}

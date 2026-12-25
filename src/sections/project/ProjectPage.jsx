import PageShell from '@/components/layout/PageShell';
import ProjectBehaviour from '@/features/project/ProjectBehaviour';
import ProjectHero from './ProjectHero';
import Overview from './Overview';
import Price from './Price';
import MasterPlan from './MasterPlan';
import FloorPlans from './FloorPlans';
import Walkthrough from './Walkthrough';
import WalkthroughSoon from './WalkthroughSoon';
import Gallery from './Gallery';
import Amenities from './Amenities';
import AmenityList from './AmenityList';
import Similar from './Similar';
import KeepLooking from './KeepLooking';
import Location from './Location';
import ProjectExtras from './ProjectExtras';
import ProjectQuestions from './ProjectQuestions';

/**
 * One project's page, built from its data file. Sections appear in the order the data lists them
 * (most pages: hero, overview with price, master plan, walkthrough, gallery, amenities, keep looking, location). The questions and answers always come last.
 */
export default function ProjectPage({ p }) {
  const name = p.project?.name || p.similarCfg?.me || p.hero.h1;
  const SECTIONS = {
    'hx h7x': () => <ProjectHero hero={p.hero} name={p.hero.crumbName || name} />,
    overview: () => <Overview p={p} />,
    price: () => <Price p={p} />,
    plans: () => p.plans && <FloorPlans plans={p.plans} name={name} />,
    master: () => p.master && <MasterPlan m={p.master} />,
    walk: () => p.walk && <Walkthrough w={p.walk} />,
    'walk-soon': () => p.walkSoon && <WalkthroughSoon w={p.walkSoon} />,
    gallery: () => p.gallery && <Gallery photos={p.gallery} />,
    amenities: () => p.amenities && <Amenities a={p.amenities} texts={p.project?.amenities} />,
    'amenity-list': () => p.amenityList && <AmenityList items={p.amenityList} />,
    sm: () => p.similar && <Similar h2={p.similar.h2} cfg={p.similarCfg} />,
    rl: () => <KeepLooking />,
    location: () => p.location && <Location l={p.location} />,
  };
  return (
    <PageShell
      variant="proj"
      active="projects"
      mainClass={p.mainClass.join(' ')}
      after={<ProjectExtras />}
      project={name}
    >
      {p.order.map((k) => {
        const S = SECTIONS[k];
        return S ? <S key={k} /> : null;
      })}
      <ProjectQuestions p={p} />
      {p.project && <ProjectBehaviour slug={p.slug} data={p.project} />}
    </PageShell>
  );
}

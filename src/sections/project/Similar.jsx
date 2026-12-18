import ProjectCard from '@/components/cards/ProjectCard';
import Raw from '@/components/ui/Raw';
import { similarProjects } from '@/lib/listings';

/** Four other projects: the same locality first. */
export default function Similar({ h2, cfg }) {
  return (
    <section className="sm">
      <div className="w">
        <Raw as="h2" className="f" html={h2} />
        <div className="gc-grid" id="similar">
          {similarProjects(cfg).map((c) => (
            <ProjectCard key={c.name} card={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

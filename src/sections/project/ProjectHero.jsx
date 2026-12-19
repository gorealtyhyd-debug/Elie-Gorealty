import Link from 'next/link';
import Ico from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import { css } from '@/lib/css';
import Img from '@/components/ui/Img';

/** Big photo with the name, the builder and place, a "Step inside" badge, four key facts and the main actions. */
export default function ProjectHero({ hero: h, name }) {
  return (
    <section className="hx h7x">
      <div className="fr">
        <Img src={h.img} alt={h.alt} style={h.pos ? { objectPosition: h.pos } : undefined} fetchPriority="high" />
        <div className="vl b"></div>
        {h.rep && <span className="rep">{h.rep}</span>}
        <div className="tt">
          <nav className="hcr" aria-label="Breadcrumb">
            <Link href="/">Home</Link> · <Link href={h.crumb[1]}>{h.crumb[0]}</Link> · <b>{name}</b>
          </nav>
          <Raw as="h1" className="f" style={css(h.h1Style)} html={h.h1} />
          <p className="by">{h.by}</p>
        </div>
      </div>
      {h.badge && (
        <a className="pt" href={h.badge.href}>
          <Img sizes="160px" src={h.badge.img} alt="" />
          <span>
            <Ico d={h.badge.icon} />
            {h.badge.label}
          </span>
        </a>
      )}
      <div className="nt">
        <dl className="hf rw">
          {h.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <Raw as="dd" html={v} />
            </div>
          ))}
        </dl>
        <div className="hac">
          {h.actions.map((a) => (
            <a
              key={a.label}
              className={a.cls}
              href={a.href}
              data-up={a.up || undefined}
              target={a.target || undefined}
              rel={a.target ? 'noopener' : undefined}
            >
              {a.icon && <Ico d={a.icon} />}
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

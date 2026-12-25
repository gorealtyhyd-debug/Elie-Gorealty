import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import Brochure from './Brochure';
import Price from './Price';
import Img from '@/components/ui/Img';
import { imageSize } from '@/lib/imageSizes';

const Facts = ({ facts }) =>
  facts.map(([k, v]) => (
    <div className="ln" key={k}>
      <small>{k}</small>
      <Raw as="b" html={v} />
    </div>
  ));

/* Floor buttons and 2D / 3D switch */
const Controls = ({ o }) => (
  <div className="ov-row">
    <div className="seg" role="group" aria-label="Floor">
      {o.bands.map((b, i) => (
        <button key={b} type="button" data-band={i} aria-pressed="false">
          {b}
        </button>
      ))}
    </div>
    <div className="seg" role="group" aria-label="Plan view">
      {o.views.map(([v, label, on]) => (
        <button key={v} type="button" data-view={v} aria-pressed={on}>
          {label}
        </button>
      ))}
    </div>
  </div>
);

/* The plan: 3D picture, 2D drawing (filled in by the page script) and the enlarge button */
const Plan = ({ o, tag }) => (
  <div className="ov-plan">
    <div className="d3 on">
      {o.plan3d && <Img src={o.plan3d.src} width={o.plan3d.w} height={o.plan3d.h} alt={o.plan3d.alt} />}
    </div>
    <div className="d2" role="img" aria-label={o.plan2dLabel}></div>
    <button type="button" className="ov-big" aria-label="Enlarge the plan">
      <Ico d={ICON.expand} />
    </button>
    {tag && <span className="ov-tag" aria-hidden="true"></span>}
  </div>
);

const Tower = ({ o, label = true }) => (
  <div className="ov-t">
    {label && <span className="k">Project overview</span>}
    <Img
      src={o.tower.src}
      alt={o.tower.alt}
      sizes="(max-width: 900px) 92vw, 50vw"
      data-nw={imageSize(o.tower.src)?.[2] ?? imageSize(o.tower.src)?.[0]}
      data-nh={imageSize(o.tower.src)?.[3] ?? imageSize(o.tower.src)?.[1]}
    />
    <div className="ov-pin" aria-hidden="true">
      <i></i>
      <span></span>
    </div>
  </div>
);

const Size = ({ o }) => (
  <div className="ov-sz1">
    <b>
      {o.sft}
      <small>{o.unit || 'sft'}</small>
    </b>
    <span>{o.text}</span>
  </div>
);

/** Apartments: the tower with a floor marker, the plan in 2D or 3D, size and facts, brochure; price inside. */
function PlanOverview({ p }) {
  const o = p.overview;
  return (
    <section className={o.cls} id="overview">
      <div className="w">
        <div className={o.tower ? 'ov-g' : 'ov-g nt'}>
          {o.tower && <Tower o={o} />}
          <div className="ov-m">
            {!o.tower && <span className="k">Project overview</span>}
            <Raw as="h2" className="f" html={o.h2} />
            <Controls o={o} />
            <Plan o={o} />
            <Size o={o} />
            <div style={{ marginTop: 14 }}>
              <Facts facts={o.facts} />
            </div>
          </div>
          <div className="ov-r">
            <div>
              <button type="button" className="ov-th" data-show2d data-plan2d aria-label="Show the 2D plan"></button>
              <span>2D plan</span>
            </div>
            <div>{o.brochure && <Brochure b={o.brochure} />}</div>
          </div>
        </div>
        {p.price && !p.price.wrapSection && <Price p={p} />}
      </div>
    </section>
  );
}

/** Villas: one wide band with the villa, a divider and the plan, then size, facts and brochure. */
function VillaOverview({ p }) {
  const o = p.overview;
  return (
    <section className={o.cls} id="overview">
      <div className="w">
        <div className="ov-v">
          <div className="ov-vh">
            <div>
              <span className="k">Project overview</span>
              <Raw as="h2" className="f" html={o.h2} />
            </div>
            <Controls o={o} />
          </div>
          <div className="ov-vf">
            <Tower o={o} label={false} />
            <i className="ov-vl" aria-hidden="true"></i>
            <Plan o={o} tag />
          </div>
          <div className="ov-vb">
            <div>
              <Size o={o} />
              <div className="ov-dt">
                <Facts facts={o.facts} />
              </div>
            </div>
            <div className="ov-r">{o.brochure && <Brochure b={o.brochure} />}</div>
          </div>
        </div>
        {p.price && !p.price.wrapSection && <Price p={p} />}
      </div>
    </section>
  );
}

/** Projects without our own plans yet: a photo, a short description, facts, "Get the plans" and the brochure. */
function BriefOverview({ p }) {
  const o = p.overview;
  return (
    <section className={o.cls} id="overview">
      <div className="w">
        <div className="gv">
          <figure className="gv-i">
            <Img src={o.img} alt="" loading="lazy" />
          </figure>
          <div className="gv-m">
            <span className="k">Project overview</span>
            <Raw as="h2" className="f" html={o.h2} />
            <p className="gv-p">{o.p}</p>
            <div>
              <Facts facts={o.facts} />
            </div>
            {o.plans && (
              <div className="gv-pl">
                <div>
                  <Ico d={ICON.plans} />
                  <b>{o.plans.title}</b>
                  <span>{o.plans.text}</span>
                </div>
                <a
                  className="bt o"
                  href={o.plans.href}
                  {...(o.plans.href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener' })}
                >
                  {o.plans.label}
                </a>
              </div>
            )}
          </div>
          <div className="gv-b">{o.brochure && <Brochure b={o.brochure} />}</div>
        </div>
      </div>
    </section>
  );
}

export default function Overview({ p }) {
  const T = { plan: PlanOverview, villa: VillaOverview, brief: BriefOverview }[p.overview.type];
  return <T p={p} />;
}

import Ico, { ICON } from '@/components/ui/Ico';
import Img from '@/components/ui/Img';

/** The developer's own floor plans: choose a villa type to see its plan, then enlarge it (page script). */
export default function FloorPlans({ plans, name }) {
  return (
    <section className="fp" id="plans">
      <div className="w">
        <div className="mp-h">
          <div>
            <span className="k">Floor plans</span>
            <h2 className="f">
              Every floor, <em>drawn out.</em>
            </h2>
          </div>
          <p>Choose a villa type, then enlarge its plan to read the room sizes.</p>
        </div>
        <div className="fp-g">
          <div className="fp-l" role="group" aria-label="Villa type" data-lenis-prevent>
            {plans.items.map((x, i) => (
              <button key={x.img} type="button" data-fp={i} aria-pressed={i === 0}>
                <b>{x.title}</b>
                {x.sub && <span>{x.sub}</span>}
              </button>
            ))}
          </div>
          <div className="fp-v">
            {plans.items.map((x, i) => (
              <figure key={x.img} data-fpv={i} className={i === 0 ? 'on' : ''}>
                <Img
                  src={x.img}
                  width={x.w}
                  height={x.h}
                  loading="lazy"
                  sizes="(max-width: 900px) 100vw, 66vw"
                  alt={`${name} floor plan: ${[x.title, x.sub].filter(Boolean).join(', ')}`}
                />
              </figure>
            ))}
            <button type="button" className="fp-big" data-fpbig aria-label="Enlarge the plan">
              <Ico d={ICON.expand} />
            </button>
          </div>
        </div>
        <p className="note">{plans.note}</p>
      </div>
    </section>
  );
}

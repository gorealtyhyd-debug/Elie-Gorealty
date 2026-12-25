import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import Img from '@/components/ui/Img';

/**
 * Master plan: numbered towers and marked places on the developer's plan, with zoom and drag (page script),
 * and a list where each tower opens to its homes. A plan without marked places takes the full width.
 */
export default function MasterPlan({ m }) {
  let n = 0;
  return (
    <section className="mp" id="master">
      <div className="w">
        <div className="mp-h">
          <div>
            <span className="k">Master plan</span>
            <Raw as="h2" className="f" html={m.h2} />
          </div>
          <p>{m.p}</p>
        </div>
        <div className={m.items.length ? 'mp-g' : 'mp-g one'}>
          <div className="mp-b">
            <div className="mp-in">
              <Img src={m.img} width={m.w} height={m.h} loading="lazy" decoding="async" draggable="false" alt={m.alt} />
              {m.pins.map((pin, i) => (
                <button
                  key={i}
                  type="button"
                  className={pin.spot ? 'mp-p s' : 'mp-p'}
                  data-mp={pin.mp ?? i}
                  aria-pressed="false"
                  style={{ left: pin.x, top: pin.y }}
                  aria-label={pin.label}
                >
                  {pin.spot ? <Ico d={pin.icon} /> : ++n}
                </button>
              ))}
              {m.unitTags?.map((u, i) => (
                <span key={i} className="mp-u" data-of={u.of} style={{ left: u.x, top: u.y }}>
                  <b>{u.n}</b>
                  {u.sft}
                </span>
              ))}
            </div>
            <div className="mp-z">
              <button type="button" data-mz="1" aria-label="Zoom in">
                <Ico d={ICON.plus} />
              </button>
              <button type="button" data-mz="-1" aria-label="Zoom out">
                <Ico d={ICON.minus} />
              </button>
              <button type="button" data-mz="full" aria-label="Full screen">
                <Ico d={ICON.expand} />
              </button>
            </div>
            <button type="button" className="mp-all">
              Whole plan
            </button>
          </div>
          {m.items.length > 0 && (
            <div className="mp-l">
              {m.items.map((it, i) => (
                <div key={i} className={it.spot ? 'mp-i s' : 'mp-i'}>
                  <button type="button" data-mp={it.mp ?? i} aria-expanded="false">
                    <i>{it.spot ? <Ico d={it.icon} /> : i + 1}</i>
                    <span>{it.title}</span>
                    {it.sub && <small>{it.sub}</small>}
                  </button>
                  <div className="mp-d">
                    <div>
                      {it.units && (
                        <ul>
                          {it.units.map(([u, k, s], j) => (
                            <li key={j}>
                              <b>{u}</b>
                              <span>{k}</span>
                              <em>{s}</em>
                            </li>
                          ))}
                        </ul>
                      )}
                      {it.p && <p>{it.p}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="note">{m.note}</p>
      </div>
    </section>
  );
}

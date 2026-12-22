import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import Img from '@/components/ui/Img';

/** Amenities: pins on the site picture; choosing one shows its photo and a line about it. */
export default function Amenities({ a, texts }) {
  return (
    <section className="am" id="amenities" data-dark>
      <div className="am-im">
        <div className="am-in">
          <Img src={a.img} alt={a.alt} />
          {a.pins.map((p, i) => (
            <button
              key={i}
              type="button"
              className={p.side === 'left' ? 'am-p l' : 'am-p'}
              data-am={i}
              aria-pressed={i === 0}
              style={{ left: p.x, top: p.y }}
              aria-label={p.label}
            >
              <i>
                <Ico d={p.icon} />
              </i>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="am-h">
        <span className="k">Amenities</span>
        <Raw as="h2" className="f" html={a.h2} />
      </div>
      <div className="am-c" aria-live="polite">
        <div className="im">
          {a.imgs.map((src, i) => (
            <Img
              sizes="(max-width: 760px) 92vw, 440px"
              key={i}
              src={src}
              alt=""
              loading="lazy"
              className={i === 0 ? 'on' : ''}
            />
          ))}
        </div>
        <div className="tx">
          <b>{a.pins[0]?.label}</b>
          <p>{texts?.[0]}</p>
          <button type="button" className="nx" aria-label="Next amenity">
            <Ico d={ICON.next} />
          </button>
        </div>
      </div>
      <div className="am-l" role="group" aria-label="Amenities">
        {a.pins.map((p, i) => (
          <button key={i} type="button" data-am={i} aria-pressed={i === 0}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="am-n">{a.note}</p>
    </section>
  );
}

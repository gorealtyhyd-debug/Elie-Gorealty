import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';
import { css } from '@/lib/css';
import Img from '@/components/ui/Img';

/** The brochure cover card and its download (or "ask for it") button. */
export default function Brochure({ b }) {
  return (
    <>
      <div className="bkc">
        <Img src={b.img} alt="" style={b.pos ? { objectPosition: b.pos } : undefined} />
        <span style={css(b.tstyle)}>{b.top}</span>
        {b.fit ? (
          /* name and builder in one block at the foot, sized to the cover's width */
          <div className="bkt">
            <Raw as="b" style={{ '--bf': b.fit[0], '--bw': b.fit[1] }} html={b.name} />
            {b.bottom && <span>{b.bottom}</span>}
          </div>
        ) : (
          <>
            <Raw as="b" style={css(b.bstyle)} html={b.name} />
            {b.bottom && <span style={css(b.bottomStyle)}>{b.bottom}</span>}
          </>
        )}
      </div>
      {b.href && (
        <a
          className="bt"
          href={b.href}
          download={b.download ?? undefined}
          target={b.target || undefined}
          rel={b.target ? 'noopener' : undefined}
        >
          <Ico d={ICON.download} />
          Brochure
        </a>
      )}
    </>
  );
}

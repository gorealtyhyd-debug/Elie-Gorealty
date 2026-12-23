import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';

/** For projects whose home plans are not out yet: a blurred picture that opens the Enquire now popup. */
export default function WalkthroughSoon({ w }) {
  return (
    <section className="wk" id="walk-soon" data-dark>
      <div className="w">
        <div className="wk-h">
          <div>
            <span className="k">Project walkthrough</span>
            <Raw as="h2" className="f" style={{ marginTop: 12 }} html={w.h2} />
          </div>
          <p>{w.p}</p>
        </div>
        <a
          className="wk-s wk-soon"
          href="/#enquire"
          data-project={w.project}
          aria-label={`Enquire now for the walkthrough of ${w.project}`}
        >
          <span className="wk-w" style={{ backgroundImage: `url(${w.poster})` }}></span>
          <span className="wk-st">
            <span className="rd">
              <Ico d={ICON.play} />
            </span>
            <b>{w.title}</b>
            <span className="p">{w.text}</span>
            <span className="bt g">Enquire now</span>
          </span>
        </a>
      </div>
    </section>
  );
}

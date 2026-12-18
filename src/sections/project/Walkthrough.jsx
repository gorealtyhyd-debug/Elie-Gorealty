import Ico, { ICON } from '@/components/ui/Ico';
import Raw from '@/components/ui/Raw';

/**
 * 3D walkthrough stage. Shows the poster until a visitor presses a control; the walkthrough engine then loads
 * and takes over the stage (features/walkthrough).
 */
export default function Walkthrough({ w }) {
  return (
    <section className="wk" id="walk" data-dark>
      <div className="w">
        <div className="wk-h">
          <div>
            <span className="k">Project walkthrough</span>
            <Raw as="h2" className="f" style={{ marginTop: 12 }} html={w.h2} />
          </div>
          <p>{w.p}</p>
        </div>
        <div className="wk-s" aria-label="3D walkthrough">
          <div className="wk-w" style={{ backgroundImage: `url(${w.poster})` }}></div>
          <div className="wk-nm">
            <b>{w.first}</b>
          </div>
          <div className="wk-tl">
            <button type="button" className="wk-play" aria-pressed="false">
              <Ico d={ICON.play} />
              <span>Guided tour</span>
            </button>
            <button type="button" className="zm" data-zoom=".88" aria-label="Zoom in">
              <Ico d={ICON.plus} />
            </button>
            <button type="button" className="zm" data-zoom="1.136" aria-label="Zoom out">
              <Ico d={ICON.minus} />
            </button>
            <button type="button" data-full aria-label="Full screen">
              <Ico d={ICON.expand} />
            </button>
          </div>
          <div className="wk-map" aria-label="Floor plan"></div>
          <div className="wk-ch" role="group" aria-label="Rooms"></div>
          <div className="wk-go">
            <button type="button" data-walk="1" aria-label="Hold to walk forward">
              <Ico d={ICON.up} />
              <span>Hold to walk</span>
            </button>
            <button type="button" data-walk="-1" aria-label="Hold to walk back">
              <Ico d={ICON.down} />
            </button>
          </div>
          <div className="wk-hint">
            Hold to walk, slide left or right to turn.<span> Or use the arrow keys.</span>
          </div>
          <button type="button" className="wk-st">
            <span className="rd">
              <Ico d={ICON.play} />
            </span>
            <b>Walk through the home</b>
            <em aria-live="polite"></em>
          </button>
        </div>
        <p className="note">{w.note}</p>
      </div>
    </section>
  );
}

import Ico, { ICON } from '@/components/ui/Ico';
import Img from '@/components/ui/Img';

/** A sideways strip of photos with arrows and a caption (page script moves it). */
export default function Gallery({ photos }) {
  return (
    <section className="ga" id="gallery">
      <div className="w ga-h">
        <h2 className="f">
          The <em>gallery</em>
        </h2>
        <div className="ar">
          <button type="button" data-prev aria-label="Previous photo">
            <Ico d={ICON.prev} />
          </button>
          <button type="button" data-next aria-label="Next photo">
            <Ico d={ICON.next} />
          </button>
        </div>
      </div>
      <div className="ga-s" data-lenis-prevent-touch>
        {photos.map((g, i) => (
          <figure key={i} data-cap={g.cap}>
            <Img sizes="(max-width: 760px) 90vw, 66vw" src={g.src} alt={g.alt} loading={i > 2 ? 'lazy' : undefined} />
          </figure>
        ))}
      </div>
      <div className="ga-c">
        <b></b>
        <span className="k"></span>
      </div>
    </section>
  );
}

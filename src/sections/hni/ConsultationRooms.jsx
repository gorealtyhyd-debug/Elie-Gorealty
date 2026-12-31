import Img from '@/components/ui/Img';
import { rooms } from '@/data/hni';

/** Private consultation rooms: the message and the three rooms as tiles with leaf-shaped corners. */
export default function ConsultationRooms({ meeting }) {
  return (
    <section className="hn hn-room cream" id="consultation-rooms">
      <div className="hn-hd hn-leaf">
        <p className="hn-lb">Private consultation rooms</p>
        <h2>
          {'Important decisions deserve '}
          <em>the right setting.</em>
        </h2>
        <p className="hn-sb">
          If you prefer to meet face to face, we arrange a private consultation in a dedicated meeting space.
        </p>
        <a className="hn-btn" href={meeting}>
          Request a meeting
        </a>
      </div>
      {rooms.map((r) => (
        <figure key={r.key} className={`hn-leaf ${r.key}`}>
          <Img src={r.img} alt={r.alt} loading="lazy" sizes="(max-width: 760px) 135vw, 60vw" />
          <figcaption>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

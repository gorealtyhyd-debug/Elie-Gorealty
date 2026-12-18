import { ribbon } from '@/data/home';

/** Promises scrolling under the hero (the list is doubled so the loop is seamless). */
export default function Ribbon() {
  const items = [...ribbon, ...ribbon];
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track" id="ribbon">
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

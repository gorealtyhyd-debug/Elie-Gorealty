import Ico from '@/components/ui/Ico';

/** Amenities as a plain list, for projects without a site picture to pin them on. */
export default function AmenityList({ items }) {
  return (
    <section className="amx" id="amenities">
      <div className="w">
        <div className="mp-h">
          <div>
            <span className="k">Amenities</span>
            <h2 className="f">
              Life in the <em>community.</em>
            </h2>
          </div>
        </div>
        <ul className="amx-l">
          {items.map((t) => (
            <li key={t}>
              <Ico d="M5 12.500l4.500 4.500L19 7" />
              {t}
            </li>
          ))}
        </ul>
        <p className="note" style={{ marginTop: 18 }}>
          As listed by the developer. Plans can change before handover.
        </p>
      </div>
    </section>
  );
}

import Raw from '@/components/ui/Raw';
import { mapOpenUrl } from '@/lib/projectLocation';

function OpenLink({ l }) {
  return (
    <a className="lo-open" href={mapOpenUrl(l.map)} target="_blank" rel="noopener noreferrer">
      Open in Google Maps <span aria-hidden="true">↗</span>
    </a>
  );
}

/** Location: a few lines about the area, a live Google map and a link to open it in Google Maps. */
export default function Location({ l }) {
  if (l.variant === 'simple')
    return (
      <section className="ov" id="location">
        <div className="w">
          <span className="k">Location</span>
          <Raw as="h2" className="f" html={l.h2} />
          <p className="gv-p" style={{ margin: '14px 0 26px' }}>
            {l.p}
          </p>
          <div style={{ borderRadius: 22, overflow: 'hidden', aspectRatio: '16/7', minHeight: 320 }}>
            <iframe
              title={l.mapTitle}
              src={l.map}
              loading="lazy"
              style={{ border: 0, width: '100%', height: '100%' }}
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
          <OpenLink l={l} />
        </div>
      </section>
    );
  return (
    <section className="lo" id="location">
      <div className="w">
        <div className="mp-h">
          <div>
            <span className="k">Location</span>
            <Raw as="h2" className="f" html={l.h2} />
          </div>
          <p>{l.p}</p>
        </div>
        {l.variant === 'soon' ? (
          <div className="lo-m lo-soon">
            <p>Map coming soon</p>
          </div>
        ) : (
          <>
            <div className="lo-m">
              <iframe
                title={l.mapTitle}
                src={l.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
            <OpenLink l={l} />
          </>
        )}
      </div>
    </section>
  );
}

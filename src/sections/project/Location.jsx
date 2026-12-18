import Raw from '@/components/ui/Raw';

/** Location: a few lines about the area and a satellite map. */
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
            ></iframe>
          </div>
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
        <div className="lo-m">
          <iframe
            title={l.mapTitle}
            src={l.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

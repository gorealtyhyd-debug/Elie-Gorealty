'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { faqTopics } from '@/data/faqs';
import Picture from '@/components/ui/Picture';

const ARROW = (d) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);
const total = faqTopics.reduce((n, t) => n + t.questions.length, 0);
const strip = (h) => h.replace(/<[^>]+>/g, ' ');

/**
 * The help centre: search across every question and answer, topic cards that show one topic at a time,
 * and questions that open on click. A topic can be linked to directly, e.g. /faqs#home-loans.
 * All answers are in the page for search engines; the ones not shown are only hidden.
 */
export default function FaqExplorer({ hero }) {
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [cur, setCur] = useState(faqTopics[0].id);
  const [open, setOpen] = useState(() => new Set([`${faqTopics[0].id}-0`]));
  const rail = useRef(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const h = location.hash.slice(1);
    if (faqTopics.some((t) => t.id === h)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state, read after the static HTML loads
      setCur(h);
      setOpen(new Set([`${h}-0`]));
    }
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setQuery(q), 90);
    return () => clearTimeout(t);
  }, [q]);

  const term = query.trim().toLowerCase();
  const hay = useMemo(() => faqTopics.map((t) => t.questions.map((x) => (x.q + ' ' + strip(x.a)).toLowerCase())), []);
  const visible = (ti, qi) => (term ? hay[ti][qi].includes(term) : faqTopics[ti].id === cur);
  const count = term ? hay.flat().filter((h) => h.includes(term)).length : 0;

  const pick = (id) => {
    setCur(id);
    setQ('');
    setQuery('');
    setOpen((o) => new Set(o).add(`${id}-0`));
  };
  const toggle = (key) =>
    setOpen((o) => {
      const n = new Set(o);
      n.has(key) ? n.delete(key) : n.add(key);
      return n;
    });

  /* topic rail: arrows scroll one card at a time and hide at either end */
  const updEnds = () => {
    const t = rail.current;
    setEnds({ start: t.scrollLeft < 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  };
  useEffect(() => {
    const t = rail.current;
    const on = t.querySelector('.fq-cat.on');
    if (on && on.offsetLeft + on.offsetWidth > t.clientWidth) t.scrollLeft = on.offsetLeft - 8;
    updEnds();
    addEventListener('resize', updEnds);
    return () => removeEventListener('resize', updEnds);
  }, []);
  const step = (dir) => {
    const c = rail.current.querySelector('.fq-cat');
    rail.current.scrollBy({ left: dir * (c ? c.getBoundingClientRect().width + 16 : 300), behavior: 'smooth' });
  };

  let n = 0;
  return (
    <>
      <section className="fq-hero" data-dark data-top>
        {hero}
        <div className="fq-hero-in px">
          <div className="label">Help centre</div>
          <h1 className="display">
            Questions, <em>answered.</em>
          </h1>
          <label className="fq-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="fqQ"
              type="search"
              placeholder={`Search ${total} questions, e.g. stamp duty, NRI, home loan`}
              aria-label="Search FAQs"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>
      </section>
      <section className="fq-tiles px" aria-label="FAQ topics">
        <div className="fq-rail">
          <button
            type="button"
            className="fq-arr fq-prev"
            aria-label="Previous topics"
            disabled={ends.start}
            onClick={() => step(-1)}
          >
            {ARROW('M15 5l-7 7 7 7')}
          </button>
          <nav className="fq-cats" ref={rail} onScroll={updEnds}>
            {faqTopics.map((t) => {
              const on = !term && t.id === cur;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`fq-cat${on ? ' on' : ''}`}
                  data-c={t.id}
                  aria-pressed={on}
                  onClick={() => pick(t.id)}
                >
                  <span className="fq-ph">
                    <Picture sizes="(max-width: 760px) 92vw, 440px" src={t.photo} alt="" loading="lazy" />
                    <em className="fq-badge">{t.questions.length}</em>
                  </span>
                  <i className="fq-ic" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      dangerouslySetInnerHTML={{ __html: t.icon }}
                    />
                  </i>
                  <span className="fq-tx">
                    <b>
                      <span className="fq-full">{t.title}</span>
                      <span className="fq-short">{t.short}</span>
                    </b>
                    <span className="fq-d">{t.blurb}</span>
                    <small>{t.questions.length} questions</small>
                  </span>
                  <i className="fq-go" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </i>
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            className="fq-arr fq-next"
            aria-label="More topics"
            disabled={ends.end}
            onClick={() => step(1)}
          >
            {ARROW('M9 5l7 7-7 7')}
          </button>
        </div>
      </section>
      <section className="fq-body px">
        <aside className="fq-side">
          <div className="fq-help">
            <b>
              Still have a <em>question?</em>
            </b>
            <p>Talk to a GoRealty advisor. Advisory hours are 9 am to 10 pm IST.</p>
            <a className="pill pill-paper" href="/#enquire">
              Book free consultation
            </a>
            <a className="pill pill-line" href="https://wa.me/919989860099" target="_blank" rel="noopener">
              WhatsApp us
            </a>
          </div>
        </aside>
        <div className="fq-list">
          <p className="fq-count" id="fqCount" aria-live="polite">
            {term
              ? count
                ? `${count} result${count > 1 ? 's' : ''} for “${query.trim()}”`
                : `No questions match “${query.trim()}”. Ask us on WhatsApp.`
              : ''}
          </p>
          {faqTopics.map((t, ti) => {
            const any = t.questions.some((_, qi) => visible(ti, qi));
            return (
              <section key={t.id} className="fq-g" data-c={t.id} aria-labelledby={`g-${t.id}`} hidden={!any}>
                <div className="fq-gh">
                  <div className="label">
                    {t.heading} · {t.questions.length} questions
                  </div>
                  <h2 className="display" id={`g-${t.id}`}>
                    {t.heading}
                  </h2>
                  <p>{t.intro}</p>
                </div>
                {t.questions.map((x, qi) => {
                  n++;
                  const key = `${t.id}-${qi}`;
                  const isOpen = open.has(key);
                  return (
                    <div key={key} className="fq-it" data-c={t.id} hidden={!visible(ti, qi)}>
                      <h3>
                        <button
                          type="button"
                          id={`fq${n}`}
                          aria-expanded={isOpen}
                          aria-controls={`fa${n}`}
                          onClick={() => toggle(key)}
                        >
                          <span>{x.q}</span>
                          <i aria-hidden="true"></i>
                        </button>
                      </h3>
                      <div
                        className="fq-a"
                        id={`fa${n}`}
                        role="region"
                        aria-labelledby={`fq${n}`}
                        hidden={!isOpen}
                        dangerouslySetInnerHTML={{ __html: x.a }}
                      />
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}

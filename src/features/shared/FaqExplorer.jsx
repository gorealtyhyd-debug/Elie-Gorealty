'use client';
import { useEffect, useMemo, useState } from 'react';
import { faqTopics } from '@/data/faqs';
import Picture from '@/components/ui/Picture';
import { buildIndex, searchIndex, wordsOf } from '@/lib/search';

const total = faqTopics.reduce((n, t) => n + t.questions.length, 0);
const strip = (h) => h.replace(/<[^>]+>/g, ' ');
const FILLER = 'what how why when which who can do does did be it my you your should will if there have has get'.split(
  ' '
);
const pad = (n) => String(n).padStart(2, '0');

/**
 * The help centre (frozen design: round topic photos on the hero's edge, no cards): a dark hero with search, one row of
 * eight round topic photos sitting on the hero's bottom edge, then the chosen topic's
 * numbered questions beside a "Still have a question?" card. A topic can be linked to directly, e.g.
 * /faqs#home-loans, and so can one question by its number, e.g. /faqs#nri-investment-4. Every answer is in the page for search engines; the ones not shown are only hidden.
 */
export default function FaqExplorer({ hero }) {
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [cur, setCur] = useState(faqTopics[0].id);
  const [open, setOpen] = useState(() => new Set([`${faqTopics[0].id}-0`]));

  useEffect(() => {
    const h = location.hash.slice(1);
    const [, id, n] = h.match(/^(.*?)(?:-(\d+))?$/);
    const topic = faqTopics.find((t) => t.id === id);
    if (!topic) return;
    const qi = n && topic.questions[n - 1] ? n - 1 : 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only state, read after the static HTML loads
    setCur(id);
    setOpen(new Set([`${id}-${qi}`]));
    if (n)
      requestAnimationFrame(() => document.getElementById(`q-${id}-${qi + 1}`)?.scrollIntoView({ block: 'center' }));
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setQuery(q), 90);
    return () => clearTimeout(t);
  }, [q]);

  const term = query.trim().toLowerCase();
  const all = useMemo(
    () => faqTopics.flatMap((t) => t.questions.map((x, qi) => ({ key: `${t.id}-${qi}`, name: x.q, text: strip(x.a) }))),
    []
  );
  const index = useMemo(() => buildIndex(all), [all]);
  /* the questions with the exact phrase, else with every word of it, else the closest */
  const { hits, exact } = useMemo(() => {
    if (!term) return { hits: [], exact: true };
    const phrase = all.flatMap((x, i) => (`${x.name} ${x.text}`.toLowerCase().includes(term) ? [i] : []));
    if (phrase.length) return { hits: phrase, exact: true };
    const found = searchIndex(index, wordsOf(term), { filler: FILLER });
    return found.empty ? { hits: [], exact: true } : found;
  }, [all, index, term]);
  const matches = useMemo(() => new Set(hits.map((i) => all[i].key)), [all, hits]);
  const visible = (ti, qi) => (term ? matches.has(`${faqTopics[ti].id}-${qi}`) : faqTopics[ti].id === cur);
  const count = matches.size;

  const pick = (id) => {
    setCur(id);
    setQ('');
    setQuery('');
    setOpen((o) => new Set(o).add(`${id}-0`));
    history.replaceState(null, '', `#${id}`);
  };
  const toggle = (key) =>
    setOpen((o) => {
      const n = new Set(o);
      n.has(key) ? n.delete(key) : n.add(key);
      return n;
    });

  return (
    <>
      <section className="fq-hero" data-dark data-top>
        {hero}
        <div className="fq-hero-in px">
          <div className="fq-eyebrow">Help centre</div>
          <h1>
            Questions, <em>answered.</em>
          </h1>
          <form className="fq-search" role="search" onSubmit={(e) => e.preventDefault()}>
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
            <button type="submit" className="fq-go">
              Search
            </button>
          </form>
        </div>
      </section>

      <nav className="fq-cats px" aria-label="FAQ topics">
        {faqTopics.map((t) => {
          const on = !term && t.id === cur;
          return (
            <button
              key={t.id}
              type="button"
              className={`fq-cat${on ? ' on' : ''}`}
              aria-pressed={on}
              onClick={() => pick(t.id)}
            >
              <span className="fq-ph">
                <Picture sizes="96px" src={t.photo} alt="" loading="lazy" />
              </span>
              <b>
                <span className="fq-full">{t.title}</span>
                <span className="fq-short">{t.short}</span>
              </b>
              <small>
                {t.questions.length}
                <span className="fq-full"> questions</span>
              </small>
            </button>
          );
        })}
      </nav>

      <section className="fq-body px">
        <div className="fq-list">
          <p className="fq-count" aria-live="polite">
            {term
              ? count
                ? `${exact ? '' : 'No exact match. Closest: '}${count} result${count > 1 ? 's' : ''} for “${query.trim()}”`
                : `No questions match “${query.trim()}”. Ask us on WhatsApp.`
              : ''}
          </p>
          {faqTopics.map((t, ti) => {
            const any = t.questions.some((_, qi) => visible(ti, qi));
            let shown = 0;
            return (
              <section key={t.id} className="fq-g" aria-labelledby={`g-${t.id}`} hidden={!any}>
                <div className="fq-gh">
                  <h2 id={`g-${t.id}`}>{t.heading}</h2>
                  <span>{t.questions.length} questions</span>
                </div>
                <p className="fq-intro">{t.intro}</p>
                <div className="fq-items">
                  {t.questions.map((x, qi) => {
                    const key = `${t.id}-${qi}`;
                    const id = `${t.id}-${qi + 1}`;
                    const isOpen = open.has(key);
                    const vis = visible(ti, qi);
                    if (vis) shown++;
                    return (
                      <div key={key} className={`fq-it${isOpen ? ' open' : ''}`} hidden={!vis}>
                        <h3>
                          <button
                            type="button"
                            id={`q-${id}`}
                            aria-expanded={isOpen}
                            aria-controls={`a-${id}`}
                            onClick={() => toggle(key)}
                          >
                            <span className="fq-n">{pad(term ? shown : qi + 1)}</span>
                            <span className="fq-q">{x.q}</span>
                            <i aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d={isOpen ? 'M5 12h14' : 'M12 5v14M5 12h14'} />
                              </svg>
                            </i>
                          </button>
                        </h3>
                        <div
                          className="fq-a"
                          id={`a-${id}`}
                          role="region"
                          aria-labelledby={`q-${id}`}
                          hidden={!isOpen}
                          dangerouslySetInnerHTML={{ __html: x.a }}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
        <aside className="fq-help">
          <b>
            Still have a <em>question?</em>
          </b>
          <p>Talk to a GoRealty advisor. 9 am to 10:30 pm IST, Monday to Sunday.</p>
          <a className="pill pill-paper" href="#enquire">
            Book free consultation
          </a>
          <a className="pill pill-line" href="https://wa.me/919989860099" target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </aside>
      </section>
    </>
  );
}

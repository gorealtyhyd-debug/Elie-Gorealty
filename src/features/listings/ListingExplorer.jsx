'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProjectCard from '@/components/cards/ProjectCard';
import Finder from './Finder';
import { emptyFinder, finderHref, labelIn, readFinder } from '@/data/filters';
import { finderMenus, finderTabs } from '@/data/home';
import {
  matchBudget,
  matchPossession,
  matchStatus,
  matchUnit,
  onlyBhk,
  searchable,
  searchProjects,
} from '@/lib/listings';
import { scrollToY } from '@/lib/scroll';
import { whatsapp } from '@/lib/whatsapp';

const STEP = 12;
const TABS = finderTabs.filter((t) => t.value !== 'all');
const WORDS = {
  apartments: {
    one: 'apartment project',
    many: 'apartment projects',
    label: 'Apartment projects',
    more: 'Show more apartments',
  },
  villas: {
    one: 'villa community',
    many: 'villa communities',
    label: 'Villa communities',
    more: 'Show more villas',
  },
};

/**
 * The listing search: the finder (type tabs, search box and six filter chips, as on the home page), the project cards and "Show more".
 * Choices can be passed in the address, e.g. /apartments?loc=Kokapet&unit=3&poss=1y. Links such as
 * /apartments?q=Raghava (builder, year) fill in the search box.
 * `children` is the top of the hero (film, breadcrumb, heading), rendered on the server.
 */
export default function ListingExplorer({ type, children }) {
  const router = useRouter();
  const w = WORDS[type];
  const { items } = useMemo(() => searchable(type), [type]);
  const [q, setQ] = useState('');
  const [val, setVal] = useState(() => emptyFinder(finderMenus));
  const [shown, setShown] = useState(STEP);
  const grid = useRef(null);

  /* choices passed in the address */
  /* (read in the browser, so the full list is still pre-rendered for search engines) */
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(location.search);
      const next = readFinder(finderMenus, params);
      let text = (params.get('q') || '').trim();
      const bhk = onlyBhk(text);
      if (bhk >= 2 && bhk <= 5 && Number.isInteger(bhk)) {
        next.unit = String(bhk);
        text = '';
      }
      setQ(text);
      setVal(next);
    };
    read();
    addEventListener('popstate', read);
    return () => removeEventListener('popstate', read);
  }, []);

  const typed = q.trim();
  const found = useMemo(() => (typed ? searchProjects(type, typed) : { items, exact: true }), [items, type, typed]);
  const list = useMemo(
    () =>
      found.items.filter(
        (o) =>
          (val.loc === 'all' || o.place === val.loc) &&
          matchUnit(o, val.unit) &&
          matchStatus(o, val.status) &&
          matchPossession(o, val.poss) &&
          matchBudget(o, val.budget)
      ),
    [found, val]
  );
  const close = !found.exact && list.length > 0;
  /* the search fits the other type instead, e.g. a villa's name typed on the Apartments page */
  const other = type === 'villas' ? 'apartments' : 'villas';
  const elsewhere = useMemo(() => {
    const r = typed && !found.exact && searchProjects(other, typed);
    return r?.exact ? r.items.length : 0;
  }, [found, other, typed]);
  const filtering = !!typed || finderMenus.some((m) => m.key !== 'city' && val[m.key] !== 'all');
  const part = filtering ? list : list.slice(0, shown);

  /* cards rise in as they come into view */
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      grid.current.querySelectorAll('.gc.pre').forEach((c) => c.classList.remove('pre'));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.remove('pre'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -6% 0px' }
    );
    grid.current.querySelectorAll('.gc.pre').forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [part]);

  const chosen = (key) => val[key] !== 'all' && labelIn(finderMenus.find((m) => m.key === key).options, val[key]);
  const budget = chosen('budget');
  const picks = [
    typed && `“${typed}”`,
    chosen('loc'),
    chosen('unit'),
    chosen('status'),
    chosen('poss') && `Possession: ${chosen('poss')}`,
  ].filter(Boolean);
  const choices = [...picks, budget && `Budget: ${budget}`].filter(Boolean);
  const ask = whatsapp(
    `Hello GoRealty, I am looking for ${w.many}${choices.length ? ` (${choices.join(', ')})` : ''}.`
  );
  const toGrid = () => scrollToY(grid.current.getBoundingClientRect().top + scrollY - 150);

  return (
    <>
      <section className="lhero" data-dark>
        {children}
        <Finder
          tabs={TABS}
          type={type}
          onType={(t) => router.push(finderHref(t, val, t !== 'plots', q))}
          menus={finderMenus}
          val={val}
          onPick={(k, v) => setVal((o) => ({ ...o, [k]: v }))}
          search={{
            q,
            onChange: setQ,
            onSubmit: (e) => (e.preventDefault(), document.activeElement?.blur(), toGrid()),
          }}
        >
          <div className="hf-cta">
            <button type="button" className="pill pill-paper" onClick={toGrid}>
              {list.length ? `Show ${list.length} ${list.length === 1 ? 'project' : 'projects'}` : 'No matches yet'}{' '}
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </Finder>
      </section>
      <section className="lfind" aria-label={`Search ${type}`}>
        <h2 className="sr-only">Projects</h2>
        <p className="lcount" id="lCount" aria-live="polite">
          {filtering ? (
            <>
              {close && 'No exact match · Closest: '}
              <b>{list.length}</b> of {items.length} {w.many}
              {picks.map((p) => ` · ${p}`)}
            </>
          ) : (
            <>
              Showing <b>{part.length}</b> of {items.length} {items.length === 1 ? w.one : w.many} · Hyderabad
            </>
          )}
        </p>
        {elsewhere > 0 && (
          <p className="lprice">
            <Link href={finderHref(other, emptyFinder(finderMenus), true, typed)}>
              See {elsewhere} matching {elsewhere === 1 ? WORDS[other].one : WORDS[other].many}
            </Link>
          </p>
        )}
        {budget && list.length > 0 && (
          <p className="lprice">
            Matched on indicative prices, which can change.{' '}
            <a href={ask} target="_blank" rel="noopener">
              Ask for today’s prices
            </a>
          </p>
        )}
      </section>
      <section className="lgrid gc-grid" id="lGrid" data-type={type} aria-label={w.label} ref={grid}>
        {part.length ? (
          part.map((o, i) => (
            <ProjectCard key={o.key} card={o.card} pre eager={i < 4} style={{ transitionDelay: `${(i % 4) * 70}ms` }} />
          ))
        ) : (
          <div className="lempty">
            <b>Nothing matches {choices.join(', ')}.</b>
            <p>Tell us what you are looking for and we will send a shortlist that fits.</p>
            <a className="pill pill-paper" href={ask} target="_blank" rel="noopener">
              Ask GoRealty
            </a>
          </div>
        )}
      </section>
      <div className="lmore">
        <button
          type="button"
          className="pill pill-line"
          id="lMore"
          hidden={filtering || shown >= list.length}
          onClick={() => setShown((s) => s + STEP)}
        >
          {w.more}
        </button>
      </div>
    </>
  );
}

'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProjectCard from '@/components/cards/ProjectCard';
import SelectMenu from '@/components/ui/SelectMenu';
import { BUDGETS, POSSESSION, choiceFrom, labelIn, menuOptions } from '@/data/filters';
import { matchBudget, matchPossession, matchQuery, searchable } from '@/lib/listings';
import { whatsapp } from '@/lib/whatsapp';

const STEP = 12;
/* other cities: shown in the Location menu, projects there are shared on request */
const CITY = { Bangalore: 'On request', Dubai: 'On request', Pune: 'Coming soon', Chennai: 'Coming soon' };
const WORDS = {
  apartments: {
    one: 'apartment project',
    many: 'apartment projects',
    placeholder: 'Project, builder or 3 BHK',
    aria: 'Search apartments by project, builder, size or 3 BHK',
    label: 'Apartment projects',
    more: 'Show more apartments',
  },
  villas: {
    one: 'villa community',
    many: 'villa communities',
    placeholder: 'Community, builder or 4 BHK',
    aria: 'Search villas by community, builder, size or 4 BHK',
    label: 'Villa communities',
    more: 'Show more villas',
  },
};

/**
 * The listing search: Location, Type, Possession and Budget menus, a search box, the project cards and "Show more".
 * A search can be passed in the address, e.g. /apartments?q=3+bhk or /apartments?loc=Kokapet&poss=1y&budget=2-3.
 * `children` is the top of the hero (film, breadcrumb, heading), rendered on the server.
 */
export default function ListingExplorer({ type, children }) {
  const router = useRouter();
  const w = WORDS[type];
  const { items, places } = useMemo(() => searchable(type), [type]);
  const [q, setQ] = useState('');
  const [query, setQuery] = useState(''); /* the debounced search */
  const [loc, setLoc] = useState('');
  const [poss, setPoss] = useState('all');
  const [budget, setBudget] = useState('all');
  const [shown, setShown] = useState(STEP);
  const grid = useRef(null);

  /* a search passed in the address */
  /* (read in the browser, so the full list is still pre-rendered for search engines) */
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(location.search);
      const q0 = params.get('q') || '';
      const l0 = params.get('loc') || '';
      setQ(q0);
      setQuery(q0);
      setLoc(l0 in places || l0 in CITY ? l0 : '');
      setPoss(choiceFrom(params, 'poss', POSSESSION));
      setBudget(choiceFrom(params, 'budget', BUDGETS));
    };
    read();
    addEventListener('popstate', read);
    return () => removeEventListener('popstate', read);
  }, [places]);

  useEffect(() => {
    const t = setTimeout(() => setQuery(q), 90);
    return () => clearTimeout(t);
  }, [q]);

  const city = CITY[loc];
  const list = useMemo(
    () =>
      city
        ? []
        : matchQuery(items, query).filter(
            (o) => (!loc || o.place === loc) && matchPossession(o, poss) && matchBudget(o, budget)
          ),
    [city, items, query, loc, poss, budget]
  );
  const filtering = !!(query.trim() || loc || poss !== 'all' || budget !== 'all');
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

  const locOptions = [
    { value: '', label: 'All Hyderabad', side: items.length, group: 'Hyderabad' },
    ...Object.keys(places)
      .sort((a, b) => places[b] - places[a] || a.localeCompare(b))
      .map((l) => ({ value: l, label: l, side: places[l] })),
    ...['Bangalore', 'Pune', 'Chennai'].map((c, i) => ({
      value: c,
      label: c,
      side: CITY[c],
      group: i ? undefined : 'Other cities in India',
    })),
    { value: 'Dubai', label: 'Dubai', side: CITY.Dubai, group: 'United Arab Emirates' },
  ];
  const typeOptions = [
    { value: 'apartments', label: 'Apartments' },
    { value: 'villas', label: 'Villas' },
    { value: 'open-plots', label: 'Open plots' },
  ];
  const switchType = (t) => {
    if (t === type) return;
    const u = new URLSearchParams();
    if (t !== 'open-plots') {
      if (q.trim()) u.set('q', q.trim());
      if (loc) u.set('loc', loc);
    }
    if (poss !== 'all') u.set('poss', poss);
    if (budget !== 'all') u.set('budget', budget);
    router.push(`/${t}${u.toString() ? '?' + u : ''}`);
  };
  const submit = (e) => {
    e.preventDefault();
    setQuery(q);
    const y = grid.current.getBoundingClientRect().top + scrollY - 150;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
    else scrollTo({ top: y, behavior: 'smooth' });
  };

  const possLabel = poss !== 'all' && labelIn(POSSESSION, poss);
  const budgetLabel = budget !== 'all' && labelIn(BUDGETS, budget);
  const what = [query.trim() && `“${query.trim()}”`, loc && !city && `in ${loc}`].filter(Boolean).join(' ');
  const choices = [possLabel && `Possession: ${possLabel}`, budgetLabel && `Budget: ${budgetLabel}`].filter(Boolean);
  const ask = whatsapp(
    `Hello GoRealty, I am looking for ${query.trim() || w.many}${loc ? ' in ' + loc : ''}${choices.length ? ` (${choices.join(', ')})` : ''}.`
  );
  const unpriced = budgetLabel && list.some((o) => !o.price);

  return (
    <>
      <section className="lhero" data-dark>
        {children}
        <form className={`lsearch${q ? ' has' : ''}`} id="lSearch" role="search" onSubmit={submit}>
          <SelectMenu
            id="lLoc"
            label="Location"
            value={loc}
            display={loc || 'Hyderabad'}
            options={locOptions}
            onChange={setLoc}
          />
          <span className="sep" aria-hidden="true"></span>
          <SelectMenu
            id="lType"
            label="Type"
            ariaLabel="Property type"
            value={type}
            options={typeOptions}
            onChange={switchType}
          />
          <span className="sep" aria-hidden="true"></span>
          <SelectMenu
            id="lPoss"
            label="Possession"
            value={poss}
            options={menuOptions(POSSESSION)}
            onChange={setPoss}
          />
          <span className="sep" aria-hidden="true"></span>
          <SelectMenu id="lBudget" label="Budget" value={budget} options={menuOptions(BUDGETS)} onChange={setBudget} />
          <span className="sep" aria-hidden="true"></span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="lQ"
            type="search"
            autoComplete="off"
            placeholder={w.placeholder}
            aria-label={w.aria}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button
            type="button"
            className="clr"
            aria-label="Clear search"
            onClick={() => (setQ(''), setQuery(''), document.getElementById('lQ').focus())}
          >
            ✕
          </button>
          <button type="submit" className="go">
            Search
          </button>
        </form>
      </section>
      <section className="lfind" aria-label={`Search ${type}`}>
        <p className="lcount" id="lCount" aria-live="polite">
          {city ? (
            `${loc} · ${city}`
          ) : filtering ? (
            <>
              <b>{list.length}</b> of {items.length} {w.many} {query.trim() ? 'match ' : ''}
              {what}
              {possLabel && ` · Possession: ${possLabel}`}
            </>
          ) : (
            <>
              Showing <b>{part.length}</b> of {items.length} {items.length === 1 ? w.one : w.many} · Hyderabad
            </>
          )}
        </p>
        {unpriced && (
          <p className="lprice">
            Prices are shared on request.{' '}
            <a href={ask} target="_blank" rel="noopener">
              Ask which of these fit {budgetLabel}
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
            <b>
              {city
                ? `Projects in ${loc} are ${city === 'On request' ? 'shared on request' : 'coming soon'}.`
                : `Nothing matches ${[what, ...choices].filter(Boolean).join(', ')}.`}
            </b>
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

'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Finder, { PLOT_HINT } from '@/features/listings/Finder';
import { emptyFinder, finderHref, labelIn } from '@/data/filters';
import { finderMenus, finderTabs, plotMenus } from '@/data/home';
import { setEnquiryMessage } from '@/lib/enquiry';
import { plotChoices, typeFor } from '@/lib/listings';

const TYPE_WORDS = { all: 'any property', apartments: 'an apartment', villas: 'a villa', plots: 'an open plot' };

/**
 * Property finder in the hero: type tabs, search box, six filter chips, Explore and Book buttons.
 * Under Open plots the chips offer plot areas and plot sizes, as on the Open plots page.
 * Explore opens the Apartments, Villas or Open plots page with the choices in the address.
 */
export default function HeroFinder() {
  const router = useRouter();
  const [type, setType] = useState('all');
  const [q, setQ] = useState('');
  const [val, setVal] = useState(() => emptyFinder(finderMenus));
  const plots = type === 'plots';
  const menus = plots ? plotMenus : finderMenus;

  const changeType = (t) => {
    /* homes and plots have different areas and sizes, so those two choices start again */
    if (plots !== (t === 'plots')) setVal((v) => ({ ...v, loc: 'all', unit: 'all' }));
    setType(t);
  };

  const summary = () => {
    const picks = menus
      .filter((m) => m.key !== 'city' && val[m.key] !== 'all')
      .map((m) => labelIn(m.options, val[m.key]));
    const bits = [q.trim() && `“${q.trim()}”`, ...picks].filter(Boolean);
    return `I'm looking for ${TYPE_WORDS[type]}${bits.length ? ' (' + bits.join(', ') + ')' : ''} in Hyderabad.`;
  };
  const explore = (e) => {
    e.preventDefault();
    /* under "All", the search decides which page opens */
    const to = type === 'all' && (q.trim() || val.loc !== 'all') ? typeFor(q, val.loc) : type;
    if (to !== 'plots') return router.push(finderHref(to, val, true, q));
    /* the Open plots page has no search box: what was typed becomes an area and a size there */
    const chosen = Object.fromEntries(
      Object.entries(val).filter(([k, v]) => v !== 'all' && (plots || (k !== 'loc' && k !== 'unit')))
    );
    router.push(finderHref('plots', { ...plotChoices(q), ...chosen }));
  };

  return (
    <Finder
      id="hFind"
      className="h-in"
      tabs={finderTabs}
      type={type}
      onType={changeType}
      menus={menus}
      val={val}
      onPick={(k, v) => setVal((o) => ({ ...o, [k]: v }))}
      search={{ q, onChange: setQ, onSubmit: explore, hint: plots ? PLOT_HINT : undefined }}
    >
      <div className="hf-cta">
        <a className="pill pill-paper" id="hExplore" href="/apartments" onClick={explore}>
          Explore projects <span aria-hidden="true">→</span>
        </a>
        <a
          className="pill pill-line"
          id="hConsult"
          href="#enquire"
          onClick={() => setEnquiryMessage(summary(), { onlyIfEmpty: true })}
        >
          Book free consultation
        </a>
      </div>
    </Finder>
  );
}

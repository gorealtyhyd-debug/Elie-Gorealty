'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Finder from '@/features/listings/Finder';
import { emptyFinder, finderHref, labelIn } from '@/data/filters';
import { finderMenus, finderTabs } from '@/data/home';
import { setEnquiryMessage } from '@/lib/enquiry';
import { matchQuery, searchable } from '@/lib/listings';

const TYPE_WORDS = { all: 'any property', apartments: 'an apartment', villas: 'a villa', plots: 'an open plot' };

/**
 * Property finder in the hero: type tabs, search box, six filter chips, Explore and Book buttons.
 * Explore opens the Apartments, Villas or Open plots page with the choices in the address.
 */
export default function HeroFinder() {
  const router = useRouter();
  const [type, setType] = useState('all');
  const [q, setQ] = useState('');
  const [val, setVal] = useState(() => emptyFinder(finderMenus));

  const summary = () => {
    const picks = finderMenus
      .filter((m) => m.key !== 'city' && val[m.key] !== 'all')
      .map((m) => labelIn(m.options, val[m.key]));
    const bits = [q.trim() && `“${q.trim()}”`, ...picks].filter(Boolean);
    return `I'm looking for ${TYPE_WORDS[type]}${bits.length ? ' (' + bits.join(', ') + ')' : ''} in Hyderabad.`;
  };
  const explore = (e) => {
    e.preventDefault();
    /* under "All", a search or locality that only a villa matches opens the Villas page */
    const found = (t) => matchQuery(searchable(t).items, q).some((o) => val.loc === 'all' || o.place === val.loc);
    const to = type === 'all' && (q.trim() || val.loc !== 'all') && !found('apartments') && found('villas') ? 'villas' : type;
    router.push(finderHref(to, val, to !== 'plots', q));
  };

  return (
    <Finder
      id="hFind"
      className="h-in"
      tabs={finderTabs}
      type={type}
      onType={setType}
      menus={finderMenus}
      val={val}
      onPick={(k, v) => setVal((o) => ({ ...o, [k]: v }))}
      search={{ q, onChange: setQ, onSubmit: explore }}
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

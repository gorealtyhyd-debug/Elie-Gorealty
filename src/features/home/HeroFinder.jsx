'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import SelectMenu from '@/components/ui/SelectMenu';
import { finderMenus, finderTabs } from '@/data/home';
import { setEnquiryMessage } from '@/lib/enquiry';

const TYPE_WORDS = { all: 'any property', apartments: 'an apartment', villas: 'a villa', plots: 'an open plot' };

/**
 * Property finder in the hero: type tabs, six menus, Explore and Book buttons.
 * Explore opens the Apartments, Villas or Open plots page with the choices in the address.
 */
export default function HeroFinder() {
  const router = useRouter();
  const [type, setType] = useState('all');
  const [val, setVal] = useState(() => Object.fromEntries(finderMenus.map((m) => [m.key, 'all'])));
  const [note, setNote] = useState(null); /* a short message under the buttons */

  const labelOf = (k) => finderMenus.find((m) => m.key === k).options.find(([v]) => v === val[k])[1];
  const summary = () => {
    const bits = ['loc', 'unit', 'status', 'budget', 'poss'].filter((k) => val[k] !== 'all').map(labelOf);
    return `I'm looking for ${TYPE_WORDS[type]}${bits.length ? ' (' + bits.join(', ') + ')' : ''} in Hyderabad.`;
  };

  const explore = (e) => {
    e.preventDefault();
    const u = new URLSearchParams();
    if (type !== 'plots') {
      if (val.loc !== 'all') u.set('loc', val.loc);
      if (val.unit !== 'all') u.set('q', val.unit + ' bhk');
    }
    const poss = val.poss === 'all' && val.status === 'ready' ? 'now' : val.poss;
    if (poss !== 'all') u.set('poss', poss);
    if (val.budget !== 'all') u.set('budget', val.budget);
    const page = { villas: '/villas', plots: '/open-plots' }[type] || '/apartments';
    router.push(`${page}${u.toString() ? '?' + u : ''}`);
  };

  return (
    <div className="hf h-in" id="hFind">
      <div className="hf-tabs glass" role="tablist" aria-label="Property type">
        {finderTabs.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={type === t.value}
            onClick={() => (setType(t.value), setNote(null))}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="hf-row glass-bar" role="search" aria-label="Find a property">
        {finderMenus.map((m) => (
          <SelectMenu
            key={m.key}
            label={m.label}
            value={val[m.key]}
            options={m.options.map(([value, label]) => ({ value, label }))}
            onChange={(v) => (setVal((o) => ({ ...o, [m.key]: v })), setNote(null))}
          />
        ))}
      </div>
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
      <p className="hnote" id="hNote" aria-live="polite">
        {note}
      </p>
    </div>
  );
}

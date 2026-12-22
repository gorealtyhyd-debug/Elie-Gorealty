'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import EarlyAccessForm, { AREAS } from '@/components/forms/EarlyAccessForm';
import SelectMenu from '@/components/ui/SelectMenu';
import { BUDGETS, POSSESSION, choiceFrom, menuOptions } from '@/data/filters';

const TYPES = [
  { value: 'apartments', label: 'Apartments' },
  { value: 'villas', label: 'Villas' },
  { value: 'open-plots', label: 'Open plots' },
];

/**
 * Open plots search bar and early access form. No plots are listed yet, so the two share their choices:
 * what is picked in the bar fills the form, and the button takes the buyer to it.
 */
export default function PlotFinder() {
  const router = useRouter();
  const [find, setFind] = useState({ area: AREAS[0], poss: 'all', budget: 'all' });
  const pick = (key, value) => setFind((f) => ({ ...f, [key]: value }));

  /* choices passed in the address by the home page finder */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const poss = choiceFrom(params, 'poss', POSSESSION);
    const budget = choiceFrom(params, 'budget', BUDGETS);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read in the browser, the page itself is pre-rendered
    setFind((f) => ({ ...f, poss, budget }));
  }, []);

  const switchType = (t) => {
    if (t === 'open-plots') return;
    const u = new URLSearchParams();
    if (find.poss !== 'all') u.set('poss', find.poss);
    if (find.budget !== 'all') u.set('budget', find.budget);
    router.push(`/${t}${u.toString() ? '?' + u : ''}`);
  };
  const submit = (e) => {
    e.preventDefault();
    const form = document.getElementById('opForm');
    form.elements.name.focus({ preventScroll: true });
    const y = form.getBoundingClientRect().top + scrollY - 110;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
    else scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <>
      <form className="op-bar glass-bar" role="search" aria-label="Find an open plot" onSubmit={submit}>
        <SelectMenu
          label="Location"
          value={find.area}
          options={AREAS.map((a) => ({ value: a, label: a }))}
          onChange={(v) => pick('area', v)}
        />
        <SelectMenu label="Type" ariaLabel="Property type" value="open-plots" options={TYPES} onChange={switchType} />
        <SelectMenu
          label="Possession"
          value={find.poss}
          options={menuOptions(POSSESSION)}
          onChange={(v) => pick('poss', v)}
        />
        <SelectMenu
          label="Budget"
          value={find.budget}
          options={menuOptions(BUDGETS)}
          onChange={(v) => pick('budget', v)}
        />
        <button type="submit" className="go">
          Get matches
        </button>
      </form>
      <EarlyAccessForm find={find} onFind={pick} />
    </>
  );
}

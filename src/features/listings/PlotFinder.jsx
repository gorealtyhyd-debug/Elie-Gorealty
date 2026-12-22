'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import EarlyAccessForm, { AREAS, SIZES } from '@/components/forms/EarlyAccessForm';
import Finder from './Finder';
import { emptyFinder, finderHref, readFinder } from '@/data/filters';
import { finderMenus, finderTabs } from '@/data/home';
import { scrollToY } from '@/lib/scroll';

/* the home page menus, with the plot areas and plot sizes in place of the localities and BHKs */
const PLOT_OPTIONS = { loc: { options: AREAS }, unit: { label: 'Plot size', options: SIZES } };
const MENUS = finderMenus.map((m) => ({ ...m, ...PLOT_OPTIONS[m.key] }));
const TABS = finderTabs.filter((t) => t.value !== 'all');

/**
 * Open plots finder and early access form. No plots are listed yet, so the two share their choices:
 * what is picked in the finder fills the form, and the button takes the buyer to it.
 */
export default function PlotFinder() {
  const router = useRouter();
  const [val, setVal] = useState(() => emptyFinder(MENUS));
  const pick = (key, value) => setVal((v) => ({ ...v, [key]: value }));

  /* choices passed in the address by the home page finder */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read in the browser, the page itself is pre-rendered
    setVal(readFinder(MENUS, new URLSearchParams(location.search)));
  }, []);

  const toForm = () => {
    const form = document.getElementById('opForm');
    form.elements.name.focus({ preventScroll: true });
    scrollToY(form.getBoundingClientRect().top + scrollY - 110);
  };

  return (
    <>
      <Finder
        tabs={TABS}
        type="plots"
        onType={(t) => router.push(finderHref(t, val, false))}
        menus={MENUS}
        val={val}
        onPick={pick}
      >
        <div className="hf-cta">
          <button type="button" className="pill pill-paper" onClick={toForm}>
            Get matching plots <span aria-hidden="true">→</span>
          </button>
        </div>
      </Finder>
      <EarlyAccessForm find={val} onFind={pick} />
    </>
  );
}

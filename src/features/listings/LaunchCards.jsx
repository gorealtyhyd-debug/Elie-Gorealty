'use client';
import { useState } from 'react';
import ProjectCard from '@/components/cards/ProjectCard';

/**
 * The cards of the New launches page, with tabs: all, new launches, and prelaunch (no TS RERA number yet), as
 * lib/launchStage.js decides. Opens on "All", so every project is in the page for search engines. `items` are
 * { card, stage }.
 */
export default function LaunchCards({ items, label }) {
  const [tab, setTab] = useState('all');
  const launched = items.filter((o) => o.stage === 'new');
  const pre = items.filter((o) => o.stage === 'pre');
  const tabs = [
    ['all', 'All', items],
    ['new', 'New launch', launched],
    ['pre', 'Prelaunch', pre],
  ].filter(([, , list]) => list.length);
  const list = tabs.find(([id]) => id === tab)[2];

  return (
    <>
      <div className="ltabs" role="group" aria-label="Show projects by stage">
        {tabs.map(([id, name, l]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
            {name} <i>{l.length}</i>
          </button>
        ))}
      </div>
      {tab === 'pre' && (
        <p className="ltabs-n">
          These projects have not announced a TS RERA number yet. Please wait for the number before you pay any booking
          amount.
        </p>
      )}
      <section className="lgrid gc-grid" aria-label={label} aria-live="polite">
        {list.map(({ card }, i) => (
          <ProjectCard key={card.name} card={card} eager={i < 4} />
        ))}
      </section>
    </>
  );
}

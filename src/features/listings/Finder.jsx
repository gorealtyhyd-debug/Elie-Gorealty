'use client';
import { useEffect, useRef } from 'react';
import SelectMenu from '@/components/ui/SelectMenu';
import { menuOptions } from '@/data/filters';

/**
 * The property finder: type tabs, a large search box and the filters as small glass chips, with the buttons
 * (`children`) under them. Home page, Apartments and Villas pass `search` ({ q, onChange, onSubmit, hint }).
 * Without it (Open plots, which has nothing to search yet) the filters are one glass row of menus.
 */
export default function Finder({ tabs, type, onType, menus, val, onPick, search, id, className = '', children }) {
  return (
    <div className={`hf ${className}`.trim()} id={id}>
      <div className="hf-tabs glass-bar" role="tablist" aria-label="Property type">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={type === t.value}
            onClick={() => t.value !== type && onType(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {search && <SearchBox {...search} />}
      <div
        className={search ? 'hf-chips' : 'hf-row glass-bar'}
        role={search ? 'group' : 'search'}
        aria-label={search ? 'Filters' : 'Find a property'}
      >
        {menus.map((m) => (
          <SelectMenu
            key={m.key}
            chip={!!search}
            className={search && val[m.key] !== 'all' ? 'set' : ''}
            label={m.label}
            value={val[m.key]}
            options={menuOptions(m.options)}
            onChange={(v) => onPick(m.key, v)}
          />
        ))}
      </div>
      {children}
    </div>
  );
}

/* the words shown in an empty search box: in full, and shorter for phones */
const HINT = ['Search project, builder or 3 BHK', 'Project or builder'];
export const PLOT_HINT = ['Search plot area or size, e.g. Shadnagar', 'Plot area or size'];

function SearchBox({ q, onChange, onSubmit, hint = HINT }) {
  const [full, short] = hint;
  const input = useRef(null);
  /* a shorter hint where the long one does not fit */
  useEffect(() => {
    const small = matchMedia('(max-width: 640px)');
    const fit = () => (input.current.placeholder = small.matches ? short : full);
    fit();
    small.addEventListener('change', fit);
    return () => small.removeEventListener('change', fit);
  }, [full, short]);
  return (
    <form className="hf-search glass-bar" role="search" onSubmit={onSubmit}>
      <SearchIcon />
      <input
        ref={input}
        type="search"
        autoComplete="off"
        enterKeyHint="search"
        placeholder={full}
        aria-label={full}
        value={q}
        onChange={(e) => onChange(e.target.value)}
      />
      {q && (
        <button
          type="button"
          className="clr"
          aria-label="Clear search"
          onClick={() => (onChange(''), input.current.focus())}
        >
          ✕
        </button>
      )}
      <button type="submit" className="go" aria-label="Search">
        <SearchIcon />
      </button>
    </form>
  );
}

function SearchIcon() {
  return (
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
  );
}

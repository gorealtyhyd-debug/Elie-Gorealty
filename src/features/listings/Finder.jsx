'use client';
import SelectMenu from '@/components/ui/SelectMenu';
import { menuOptions } from '@/data/filters';

/**
 * The property finder: type tabs over one glass row of menus, with the buttons (`children`) under it.
 * The same bar is used on the home page, Apartments, Villas and Open plots.
 */
export default function Finder({ tabs, type, onType, menus, val, onPick, id, className = '', children }) {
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
      <div className="hf-row glass-bar" role="search" aria-label="Find a property">
        {menus.map((m) => (
          <SelectMenu
            key={m.key}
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

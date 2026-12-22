/** The Status, Budget and Possession choices, shared by the finder on every page. */
export const STATUS = [
  ['all', 'Any status'],
  ['ready', 'Ready to move'],
  ['uc', 'Under construction'],
  ['new', 'New launch'],
];
export const BUDGETS = [
  ['all', 'Any budget'],
  ['u1', 'Under ₹1 Cr'],
  ['1-2', '₹1 – 2 Cr'],
  ['2-3', '₹2 – 3 Cr'],
  ['3-5', '₹3 – 5 Cr'],
  ['5+', 'Above ₹5 Cr'],
];
export const POSSESSION = [
  ['all', 'Any time'],
  ['now', 'Ready now'],
  ['1y', 'Within 1 year'],
  ['3y', '1 – 3 years'],
  ['3y+', '3 years +'],
];

/** [value, label] pairs as SelectMenu options. */
export const menuOptions = (pairs) => pairs.map(([value, label]) => ({ value, label }));
export const labelIn = (pairs, value) => pairs.find(([v]) => v === value)?.[1];

/** The finder's starting point: every menu on "all". */
export const emptyFinder = (menus) => Object.fromEntries(menus.map((m) => [m.key, 'all']));

/** The finder's choices from a page address (?loc=Kokapet&unit=3&poss=1y); missing or unknown ones are "all". */
export function readFinder(menus, params) {
  const val = emptyFinder(menus);
  for (const m of menus) if (labelIn(m.options, params.get(m.key))) val[m.key] = params.get(m.key);
  return val;
}

/** The address of a finder page with the choices in it. Localities and sizes differ between homes and plots. */
export function finderHref(type, val, sameKind = true, q = '') {
  const u = new URLSearchParams();
  if (q.trim() && type !== 'plots') u.set('q', q.trim());
  for (const [k, v] of Object.entries(val))
    if (v !== 'all' && k !== 'city' && (sameKind || !['loc', 'unit'].includes(k))) u.set(k, v);
  const page = { villas: '/villas', plots: '/open-plots' }[type] || '/apartments';
  return `${page}${u.toString() ? '?' + u : ''}`;
}

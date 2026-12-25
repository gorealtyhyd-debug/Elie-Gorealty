/** The Status, Budget and Possession choices, shared by the finder on every page. */
export const STATUS = [
  ['all', 'Any status'],
  ['pre', 'Prelaunch'],
  ['new', 'New launch'],
  ['launched', 'Under construction'],
  ['ready', 'Ready to move'],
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

const PLOT_AREAS = ['Shadnagar', 'Shankarpally', 'Sadashivpet', 'Maheshwaram', 'Kollur', 'Yadagirigutta', 'Other'];
const PLOT_SIZES = ['Up to 200 sq yd', '200 to 300 sq yd', '300 to 500 sq yd', '500 sq yd and above'];
/** Open plots: the areas and plot sizes, for the finder and the early access form. */
export const AREAS = [['all', 'Any area'], ...PLOT_AREAS.map((a) => [a, a])];
export const SIZES = [['all', 'Any size'], ...PLOT_SIZES.map((a) => [a, a])];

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

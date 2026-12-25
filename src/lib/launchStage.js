/**
 * The launch stage of a listing. Worked out here, from the listing's own facts, and used everywhere: the Status filter,
 * the cards, the search, the New launches page and llms.txt. Never decide it anywhere else.
 *
 *   pre       Prelaunch            no TS RERA number yet, so it cannot take bookings
 *   new       New launch           registered, with completion in NEW_FROM_YEAR or later
 *   launched  Already launched     registered, with an earlier completion ("Under construction" in the filter)
 *   ready     Ready to move        completed, or past its published completion date
 *
 * `launch: true` or `launch: false` on a listing overrules new/launched when the real launch date is known. A
 * registered project with no completion date must have it, because nothing else tells its stage: the build stops
 * until somebody has checked.
 */
import { readyOn } from './dates';

/** Raise this by a year each January, once most projects completing that year are no longer newly launched. */
export const NEW_FROM_YEAR = 2030;

export const STAGES = { pre: 'Prelaunch', new: 'New launch', launched: 'Under construction', ready: 'Ready to move' };

export function stageOf(p, today = new Date()) {
  if (p.rera !== true && p.rera !== false) throw new Error(`Listing "${p.name}": set rera to true or false.`);
  if (p.rera === false && p.reraNo) throw new Error(`Listing "${p.name}" has a RERA number but rera is false.`);
  const ready = readyOn(p.completion);
  if (ready === 0) return 'ready';
  if (!p.rera) return 'pre';
  if (ready !== null && ready <= today.getFullYear() * 12 + today.getMonth()) return 'ready';
  if (p.launch !== undefined) return p.launch ? 'new' : 'launched';
  const year = /\b20\d\d\b/.exec(p.completion || '');
  if (!year)
    throw new Error(
      `Listing "${p.name}" has no completion date, so its launch stage is unknown. Check whether it is newly launched ` +
        'and add launch: true or launch: false (README, "Launch stage").'
    );
  return +year[0] >= NEW_FROM_YEAR ? 'new' : 'launched';
}

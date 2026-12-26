'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { returnExample } from '@/data/investorDesk';
import { homeReturn } from '@/lib/returns';
import { whatsapp } from '@/lib/whatsapp';

const FIELDS = [
  ['price', 'Price of the home (₹)'],
  ['rent', 'Rent a month (₹)'],
  ['registration', 'Registration (% of the price)'],
  ['interiors', 'Interiors (₹)'],
  ['emptyMonths', 'Empty months a year'],
  ['upkeep', 'Upkeep and property tax a year (₹)'],
];
const number = (text) => Number(String(text).replace(/[^\d.]/g, '')) || 0;
const grouped = (n) => n.toLocaleString('en-IN');
const rupees = (n) => `${n < 0 ? '−' : ''}₹${grouped(Math.abs(Math.round(n)))}`;
const percent = (n) => `${n.toFixed(1).replace('-', '−')}%`;
const START = Object.fromEntries(FIELDS.map(([key]) => [key, grouped(returnExample[key])]));

/** "Work out my return": a button that opens the calculator. It starts with the example home shown on the page. */
export default function ReturnCalculator({ className, children }) {
  const ref = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(START);

  useEffect(() => {
    const dialog = ref.current;
    if (!open) return;
    dialog.showModal();
    window.__lenis?.stop();
    document.documentElement.classList.add('eqp-lock');
    return () => {
      dialog.close();
      window.__lenis?.start();
      document.documentElement.classList.remove('eqp-lock');
    };
  }, [open]);

  const given = Object.fromEntries(FIELDS.map(([key]) => [key, number(values[key])]));
  const { gross, net, cost, kept } = homeReturn(given);
  const ready = given.price > 0 && given.rent > 0;
  const message = `Hello GoRealty, please check this return for me. Price ${rupees(given.price)}, rent ${rupees(given.rent)} a month. Your calculator shows ${percent(gross)} before costs and ${percent(net)} after costs.`;

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      <dialog
        ref={ref}
        className="iv-calc"
        aria-labelledby={`${id}-t`}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === ref.current && setOpen(false)}
        data-lenis-prevent
      >
        <div className="iv-calc-in">
          <button type="button" className="iv-calc-x" onClick={() => setOpen(false)}>
            Close <span aria-hidden="true">×</span>
          </button>
          <h2 id={`${id}-t`}>
            What will it <em>really earn?</em>
          </h2>
          <p>Change the numbers to match the home you have in mind.</p>
          <div className="iv-calc-g">
            {FIELDS.map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  inputMode="decimal"
                  value={values[key]}
                  onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
                  onBlur={() => setValues((v) => ({ ...v, [key]: grouped(number(v[key])) }))}
                />
              </label>
            ))}
          </div>
          <div className="iv-calc-o" aria-live="polite">
            <p>
              <b>{ready ? percent(gross) : '–'}</b>
              in the brochure
            </p>
            <p>
              <b>{ready ? percent(net) : '–'}</b>
              in your bank
            </p>
            <p>
              {ready
                ? `You keep ${rupees(kept)} a year, on a total cost of ${rupees(cost)}.`
                : 'Enter the price and the rent to see your return.'}
            </p>
          </div>
          <a className="sv-btn nr-ink" href={whatsapp(message)} target="_blank" rel="noopener">
            Check this with the desk <span aria-hidden="true">→</span>
          </a>
          <small>Before income tax and loan interest. An estimate from your numbers, not a forecast.</small>
        </div>
      </dialog>
    </>
  );
}

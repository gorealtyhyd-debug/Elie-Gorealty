'use client';
import { useState } from 'react';
import { BUDGETS, POSSESSION, STATUS, labelIn } from '@/data/filters';
import { site } from '@/data/site';
import { whatsapp } from '@/lib/whatsapp';
import { sendLead } from '@/lib/leads';

const AREA_NAMES = ['Shadnagar', 'Shankarpally', 'Sadashivpet', 'Maheshwaram', 'Kollur', 'Yadagirigutta', 'Other'];
const SIZE_NAMES = ['Up to 200 sq yd', '200 to 300 sq yd', '300 to 500 sq yd', '500 sq yd and above'];
export const AREAS = [['all', 'Any area'], ...AREA_NAMES.map((a) => [a, a])];
export const SIZES = [['all', 'Any size'], ...SIZE_NAMES.map((a) => [a, a])];

/**
 * Open plots early access: opens WhatsApp with the buyer's details, like the home page enquiry form.
 * `find` holds the choices shared with the finder (loc, unit, status, poss, budget); `onFind` changes one of them.
 */
export default function EarlyAccessForm({ find, onFind }) {
  const [done, setDone] = useState(false);
  const [bad, setBad] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = new FormData(f);
    const n = (d.get('name') || '').trim();
    const p = (d.get('phone') || '').trim();
    if (!n || p.replace(/\D/g, '').length < 10) {
      const field = n ? 'phone' : 'name';
      setBad(field);
      f[field].focus();
      return;
    }
    setBad(null);
    const area = labelIn(AREAS, find.loc);
    const size = labelIn(SIZES, find.unit);
    const status = labelIn(STATUS, find.status);
    const possession = labelIn(POSSESSION, find.poss);
    const budget = labelIn(BUDGETS, find.budget);
    const msg = `Hello GoRealty, please add me to the open plots early access list.\nName: ${n}\nPhone: ${p}\nArea: ${area}\nPlot size: ${size}\nStatus: ${status}\nPossession: ${possession}\nBudget: ${budget}`;
    setDone(true);
    window.open(whatsapp(msg), '_blank', 'noopener');
    sendLead({
      name: n,
      phone: p,
      interest: 'Open plots early access',
      message: `${area} · ${size} · ${status} · ${possession} · ${budget}`,
      form: 'Open plots early access',
    });
  };
  const red = (k) => (bad === k ? { borderColor: '#E5261F' } : undefined);
  const shared = (key, pairs) => (
    <select name={key} value={find[key]} onChange={(e) => onFind(key, e.target.value)}>
      {pairs.map(([v, label]) => (
        <option key={v} value={v}>
          {label}
        </option>
      ))}
    </select>
  );
  return (
    <form className="op-form" id="opForm" noValidate onSubmit={submit}>
      <span className="op-k" style={{ color: 'var(--brass-lt)' }}>
        Early access
      </span>
      <h2 className="op-d">
        Be first to <em>know.</em>
      </h2>
      <p>Tell us what you are looking for. We will WhatsApp you when matching plots are ready.</p>
      <div className="op-g">
        <label className="op-f">
          <span>Name</span>
          <input name="name" autoComplete="name" placeholder="Your name" required style={red('name')} />
        </label>
        <label className="op-f">
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            required
            style={red('phone')}
          />
        </label>
        <label className="op-f">
          <span>Preferred area</span>
          {shared('loc', AREAS)}
        </label>
        <label className="op-f">
          <span>Plot size</span>
          {shared('unit', SIZES)}
        </label>
        <label className="op-f">
          <span>Possession</span>
          {shared('poss', POSSESSION)}
        </label>
        <label className="op-f">
          <span>Budget</span>
          {shared('budget', BUDGETS)}
        </label>
      </div>
      <button className="op-sub" type="submit">
        Notify me on WhatsApp
      </button>
      <p className="op-ok" id="opOk" style={done ? { display: 'block' } : undefined}>
        Thank you. WhatsApp is opening with your details.
      </p>
      <p className="op-note">
        Prefer to talk? Call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
      </p>
    </form>
  );
}

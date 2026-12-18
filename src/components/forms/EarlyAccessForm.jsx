'use client';
import { useState } from 'react';
import { site } from '@/data/site';
import { whatsapp } from '@/lib/whatsapp';

const AREAS = [
  'Any area',
  'Shadnagar',
  'Shankarpally',
  'Sadashivpet',
  'Maheshwaram',
  'Kollur',
  'Yadagirigutta',
  'Other',
];
const SIZES = ['Any size', 'Up to 200 sq yd', '200 to 300 sq yd', '300 to 500 sq yd', '500 sq yd and above'];
const BUDGETS = ['Any budget', 'Under ₹50 L', '₹50 L to ₹1 Cr', '₹1 Cr to ₹2 Cr', 'Above ₹2 Cr'];

/** Open plots early access: opens WhatsApp with the buyer's details, like the home page enquiry form. */
export default function EarlyAccessForm() {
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
    const msg = `Hello GoRealty, please add me to the open plots early access list.\nName: ${n}\nPhone: ${p}\nArea: ${d.get('area')}\nPlot size: ${d.get('size')}\nBudget: ${d.get('budget')}`;
    setDone(true);
    window.open(whatsapp(msg), '_blank', 'noopener');
    fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: n,
        phone: p,
        interest: 'Open plots early access',
        message: `${d.get('area')} · ${d.get('size')} · ${d.get('budget')}`,
        page: '/open-plots',
      }),
      keepalive: true,
    }).catch(() => {});
  };
  const red = (k) => (bad === k ? { borderColor: '#E5261F' } : undefined);
  const select = (name, list) => (
    <select name={name}>
      {list.map((o) => (
        <option key={o}>{o}</option>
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
          {select('area', AREAS)}
        </label>
        <label className="op-f">
          <span>Plot size</span>
          {select('size', SIZES)}
        </label>
        <label className="op-f full">
          <span>Budget</span>
          {select('budget', BUDGETS)}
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

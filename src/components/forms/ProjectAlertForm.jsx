'use client';
import { useState } from 'react';
import { site } from '@/data/site';
import { whatsapp } from '@/lib/whatsapp';

/** "Tell me when it's ready" form for a project page that is coming soon. Opens WhatsApp with the buyer's details. */
export default function ProjectAlertForm({ project, homes, page }) {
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
    setDone(true);
    window.open(
      whatsapp(
        `Hello GoRealty, please send me ${project} details when they are ready.\nName: ${n}\nPhone: ${p}\nHome: ${d.get('home')}`
      ),
      '_blank',
      'noopener'
    );
    fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: n, phone: p, interest: project, message: d.get('home'), page }),
      keepalive: true,
    }).catch(() => {});
  };
  const red = (k) => (bad === k ? { borderColor: '#E5261F' } : undefined);
  return (
    <form className="op-form" noValidate onSubmit={submit}>
      <span className="op-k" style={{ color: 'var(--brass-lt)' }}>
        Early access
      </span>
      <h2 className="op-d">
        Be first to <em>know.</em>
      </h2>
      <p>Leave your number and we will WhatsApp you the plans, prices and walkthrough as soon as they are ready.</p>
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
        <label className="op-f full">
          <span>Home</span>
          <select name="home">
            {homes.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>
      <button className="op-sub" type="submit">
        Notify me on WhatsApp
      </button>
      <p className="op-ok" style={done ? { display: 'block' } : undefined}>
        Thank you. WhatsApp is opening with your details.
      </p>
      <p className="op-note">
        Prefer to talk? Call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
      </p>
    </form>
  );
}

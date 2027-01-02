'use client';
import { useState } from 'react';
import PhoneField, { nationalNumber, phoneOk } from '@/components/forms/PhoneField';
import { country as byIso } from '@/data/countries';
import { site } from '@/data/site';
import { sendLead } from '@/lib/leads';
import { whatsapp } from '@/lib/whatsapp';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Call back form of the Contact Us page. The details go to the CRM (Privyr) with the lead source; WhatsApp is offered
 * only when sending fails. */
export default function ContactForm() {
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(byIso('IN'));
  const [bad, setBad] = useState(null);
  const [state, setState] = useState('idle'); // idle, sending or sent
  const [failed, setFailed] = useState(null); // sending failed: a WhatsApp link with the same details
  const clear = (k) => setBad((b) => (b === k ? null : b));

  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    const f = e.currentTarget;
    const name = f.elements.name.value.trim();
    const email = f.elements.email.value.trim();
    const message = f.elements.msg.value.trim();
    const wrong = { name: !name, phone: !phoneOk(phone, country), email: email && !EMAIL.test(email) };
    const first = Object.keys(wrong).find((k) => wrong[k]);
    setBad(first || null);
    if (first) return f.querySelector(`#ct-${first}`).focus();
    const number = `+${country.dial} ${nationalNumber(phone, country)}`;
    setFailed(null);
    setState('sending');
    const ok = await sendLead(
      { name, phone: number, email, message, form: 'Contact Us page' },
      { 'Phone Country': country.name }
    );
    setState(ok ? 'sent' : 'idle');
    if (!ok) {
      const mail = email ? ` My email is ${email}.` : '';
      setFailed(whatsapp(`Hi GoRealty, I'm ${name} (${number}). Please call me back.${mail}${message ? ` ${message}` : ''}`));
    }
  };

  if (state === 'sent')
    return (
      <div className="ct-form" role="status">
        <h3>
          Thank you. <em>We have your details.</em>
        </h3>
        <p>
          An advisor will call you back within working hours: {site.hours}. To talk sooner, call{' '}
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>.
        </p>
      </div>
    );

  return (
    <form className="ct-form" onSubmit={submit} noValidate>
      <div className={`eqp-f${bad === 'name' ? ' bad' : ''}`}>
        <label htmlFor="ct-name">Your name</label>
        <input
          id="ct-name"
          name="name"
          autoComplete="name"
          placeholder="Full name"
          onChange={() => clear('name')}
          aria-invalid={bad === 'name' || undefined}
          aria-describedby={bad === 'name' ? 'ct-name-err' : undefined}
        />
        {bad === 'name' && (
          <span className="eqp-err" id="ct-name-err">
            Please enter your name.
          </span>
        )}
      </div>
      <PhoneField
        id="ct-phone"
        label="Mobile"
        value={phone}
        onChange={(v) => {
          setPhone(v);
          clear('phone');
        }}
        country={country}
        onCountry={setCountry}
        bad={bad === 'phone'}
      />
      <div className={`eqp-f${bad === 'email' ? ' bad' : ''}`}>
        <label htmlFor="ct-email">Email (optional)</label>
        <input
          id="ct-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          onChange={() => clear('email')}
          aria-invalid={bad === 'email' || undefined}
          aria-describedby={bad === 'email' ? 'ct-email-err' : undefined}
        />
        {bad === 'email' && (
          <span className="eqp-err" id="ct-email-err">
            Please check your email address.
          </span>
        )}
      </div>
      <div className="eqp-f">
        <label htmlFor="ct-msg">Message (optional)</label>
        <textarea id="ct-msg" name="msg" rows="3" placeholder="Area, budget or project you have in mind" />
      </div>
      {failed && (
        <p className="eqp-fail" role="alert">
          Sorry, we could not send your details. Please try again, call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>{' '}
          or{' '}
          <a href={failed} target="_blank" rel="noopener">
            send them on WhatsApp
          </a>
          .
        </p>
      )}
      <button className="eqp-btn" type="submit" aria-disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Request a call back'}
      </button>
    </form>
  );
}

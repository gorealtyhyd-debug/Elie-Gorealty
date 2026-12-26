'use client';
import { useEffect, useRef, useState } from 'react';
import Picture from '@/components/ui/Picture';
import { consent, enquiries, modes, OTHER_TIME, slots } from '@/data/hni';
import { site } from '@/data/site';
import { sendLead } from '@/lib/leads';
import DayPicker, { dayLabel } from './DayPicker';
import Gold from './Gold';

const KINDS = ['sale', 'acquire'];
/* What each link on the page opens. "to" is the section it scrolls to. */
const LINKS = {
  '#private-sale': { to: 'private-enquiry', kind: 'sale' },
  '#private-acquisition': { to: 'private-enquiry', kind: 'acquire' },
  '#appointment': { to: 'appointment' },
  '#private-meeting': { to: 'appointment', mode: modes[1] },
};

function scrollToId(id) {
  const el = document.getElementById(id);
  const lenis = window.__lenis;
  if (!lenis) return el.scrollIntoView();
  lenis.resize(); // the page may just have grown (a form replaced the envelopes)
  lenis.scrollTo(el);
}

const Seal = ({ id }) => (
  <svg className="hn-seal" viewBox="0 0 100 100" aria-hidden="true">
    <Gold id={id} />
    <path
      d="M50 3c9 0 14 6 22 9s17 5 19 14-2 15 0 24 6 15 2 23-14 8-21 14-12 12-21 11-14-8-23-10-17-3-21-12 1-15-1-24S1 38 5 29s14-9 21-14S41 3 50 3Z"
      fill={`url(#${id})`}
    />
    <circle cx="50" cy="51" r="31" fill="none" stroke="#6d512a" strokeWidth="1.6" opacity=".7" />
    <path d="M62 37H41v28h21M41 51h17" fill="none" stroke="#5a4120" strokeWidth="3.4" opacity=".8" />
  </svg>
);

const Pills = ({ label, options, value, onChange }) => (
  <div className="hn-ask" role="group" aria-label={label}>
    <p>{label}</p>
    <div>
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  </div>
);
const same = (list) => list.map((x) => [x, x]);

/**
 * The two private enquiries (owner, buyer) and the appointment. The enquiry only collects the property details; nothing
 * is sent until the visitor has chosen a time, left a number and given consent. It then goes to the CRM (Privyr), and,
 * unlike the other forms of the site, does not open WhatsApp.
 */
export default function PrivateEnquiry() {
  const [kind, setKind] = useState(null);
  const [open, setOpen] = useState(false); // false: the two envelopes; true: the form of `kind`
  const [details, setDetails] = useState({ sale: {}, acquire: {} });
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [otherTime, setOtherTime] = useState('');
  const [mode, setMode] = useState(modes[0]);
  const [missing, setMissing] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, sending, failed, sent
  const heading = useRef(null);
  const thanks = useRef(null);

  const openForm = (k) => {
    setKind(k);
    setOpen(true);
  };

  useEffect(() => {
    const go = (hash) => {
      const link = LINKS[hash];
      if (!link) return false;
      if (link.kind) openForm(link.kind);
      if (link.mode) setMode(link.mode);
      /* after the form has replaced the envelopes */
      requestAnimationFrame(() => scrollToId(link.to));
      return true;
    };
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (a && !e.ctrlKey && !e.metaKey && go(a.getAttribute('href'))) e.preventDefault();
    };
    addEventListener('click', onClick);
    go(location.hash);
    return () => removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (open) heading.current?.focus({ preventScroll: true });
  }, [open, kind]);
  useEffect(() => {
    if (status === 'sent') thanks.current?.focus({ preventScroll: true });
  }, [status]);

  const e = kind && enquiries[kind];
  const given = kind ? e.fields.map((f) => [f.label, details[kind][f.label]?.trim()]).filter(([, v]) => v) : [];
  const time = slot === OTHER_TIME ? otherTime.trim() : slot;

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const f = ev.currentTarget.elements;
    const digits = f.phone.value.replace(/\D/g, '').length;
    const need = [
      !day && 'a date',
      !time && 'a time',
      !kind && 'a sale or an acquisition',
      !f.name.value.trim() && 'your name',
      (digits < 8 || digits > 15) && 'a valid phone number',
      !f.email.validity.valid && 'a valid email',
      !f.consent.checked && 'your consent',
    ].filter(Boolean);
    setMissing(need);
    if (need.length) return;
    setStatus('sending');
    const ok = await sendLead(
      {
        name: f.name.value.trim(),
        phone: f.phone.value,
        email: f.email.value.trim(),
        interest: e.short,
        form: `HNI Connect: ${e.short.toLowerCase()}`,
      },
      {
        ...Object.fromEntries(given),
        'Preferred Date': dayLabel(day),
        'Preferred Time (IST)': time,
        'Preferred Interaction': mode,
        'Contact Consent': 'Only about this enquiry, in the chosen window. No marketing.',
      }
    );
    setStatus(ok ? 'sent' : 'failed');
    if (ok) scrollToId('appointment');
  };

  return (
    <>
      <section className="hn hn-ask2 dark" id="private-enquiry" data-dark>
        {open ? (
          <div className="hn-form">
            <div className="hn-frame">
              <Picture src={e.img} alt="" loading="lazy" sizes="(max-width: 760px) 100vw, 44vw" />
            </div>
            <form
              className="hn-card"
              key={kind}
              onSubmit={(ev) => {
                ev.preventDefault();
                scrollToId('appointment');
              }}
            >
              <button type="button" className="hn-back" onClick={() => setOpen(false)}>
                Back to the choice
              </button>
              <h3 ref={heading} tabIndex={-1}>
                {e.title}
              </h3>
              <p>{e.text}</p>
              <div className="hn-fields">
                {e.fields.map((f) => {
                  const field = {
                    value: details[kind][f.label] || '',
                    onChange: (ev) =>
                      setDetails({ ...details, [kind]: { ...details[kind], [f.label]: ev.target.value } }),
                  };
                  return (
                    <label key={f.label} className={f.wide ? 'wide' : undefined}>
                      {f.label}
                      {f.options ? (
                        <select {...field}>
                          <option value="">Please choose</option>
                          {f.options.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input type="text" placeholder={f.hint} maxLength={300} {...field} />
                      )}
                    </label>
                  );
                })}
              </div>
              <button type="submit" className="hn-btn">
                {e.button}
              </button>
              <p className="hn-nt">
                {e.note ? `${e.note} ` : ''}Next, you choose the time. Share only what you are comfortable sharing.
              </p>
            </form>
          </div>
        ) : (
          <>
            <div className="hn-hd">
              <p className="hn-lb">Begin in confidence</p>
              <h2>
                {'Two private enquiries. '}
                <em>Which is yours?</em>
              </h2>
              <p className="hn-sb">Share only what you are comfortable sharing. We connect at the time you choose.</p>
            </div>
            <div className="hn-envs">
              {KINDS.map((k) => (
                <button key={k} type="button" className={`hn-env ${k}`} onClick={() => openForm(k)}>
                  <span />
                  <Seal id={`hn-seal-${k}`} />
                  <b>{enquiries[k].choice}</b>
                  <small>{enquiries[k].begin}</small>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section
        className={`hn hn-when ${status === 'sent' ? 'dark' : 'cream'}`}
        id="appointment"
        data-dark={status === 'sent' ? '' : undefined}
      >
        {status === 'sent' ? (
          <div className="hn-hd" ref={thanks} tabIndex={-1} role="status">
            <p className="hn-lb">Thank you for reaching out</p>
            <h2>
              {'Your privacy. Your schedule. '}
              <em>Your conversation.</em>
            </h2>
            <p className="hn-sb">
              Your consultation request has been received. Our advisory team will connect with you during your preferred
              time slot.
            </p>
            <p className="hn-kept">
              {dayLabel(day)}, {time}
              <br />
              {mode}
            </p>
          </div>
        ) : (
          <>
            <div className="hn-hd">
              <p className="hn-lb">Your appointment</p>
              <h2>
                {'Your time. '}
                <em>Your terms.</em>
              </h2>
              <p className="hn-sb">We will be happy to speak with you at a time that works for you.</p>
            </div>
            <form className="hn-three" onSubmit={submit} noValidate>
              <div className="hn-card">
                <h3>When</h3>
                <DayPicker value={day} onChange={setDay} bad={missing.includes('a date')} />
              </div>
              <div className="hn-card navy">
                <h3>How</h3>
                <Pills
                  label="Your enquiry"
                  options={KINDS.map((k) => [k, enquiries[k].short])}
                  value={kind}
                  onChange={setKind}
                />
                <Pills label="Preferred time (India)" options={same(slots)} value={slot} onChange={setSlot} />
                {slot === OTHER_TIME && (
                  <input
                    className="hn-other"
                    type="text"
                    aria-label="The time that suits you"
                    placeholder="For example, 8 PM"
                    maxLength={80}
                    value={otherTime}
                    onChange={(ev) => setOtherTime(ev.target.value)}
                  />
                )}
                <Pills label="How we speak" options={same(modes)} value={mode} onChange={setMode} />
              </div>
              <div className="hn-card gold">
                <h3>Who</h3>
                {given.length > 0 && <p className="hn-sum">{given.map(([, v]) => v).join(', ')}</p>}
                <div className="hn-fields">
                  <label>
                    Name
                    <input name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={120} />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={24} />
                  </label>
                  <label className="wide">
                    Email (optional)
                    <input name="email" type="email" autoComplete="email" maxLength={160} />
                  </label>
                </div>
                <label className="hn-ok">
                  <input name="consent" type="checkbox" />
                  <span>{consent}</span>
                </label>
                <button type="submit" className="hn-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending' : 'Request my consultation'}
                </button>
                <div id="hn-missing" role="alert">
                  {missing.length > 0 && <p>Please add {missing.join(', ')}.</p>}
                  {!missing.length && status === 'failed' && (
                    <p>
                      We could not send your request. Please try again, or call{' '}
                      <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </>
        )}
      </section>
    </>
  );
}

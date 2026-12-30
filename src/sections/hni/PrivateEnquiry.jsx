'use client';
import { useEffect, useRef, useState } from 'react';
import Picture from '@/components/ui/Picture';
import { consent, enquiries, modes, photos } from '@/data/hni';
import { country as byIso, countryOfZone } from '@/data/countries';
import { site } from '@/data/site';
import { sendLead } from '@/lib/leads';
import { visitorZone } from '@/lib/webinar';
import PhoneField, { nationalNumber, phoneOk } from '@/components/forms/PhoneField';
import TimeWheel, { timeText } from '@/components/forms/TimeWheel';
import DayPicker, { dayLabel } from './DayPicker';

const KINDS = ['sale', 'acquire'];
const NUMBER = 'a valid mobile number';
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
  lenis.resize(); // the page may just have grown (a form replaced the choice)
  lenis.scrollTo(el);
}

const Oval = ({ src, at }) => (
  <div className="hn-oval">
    <Picture src={src} alt="" loading="lazy" sizes="300px" style={{ objectPosition: at }} />
  </div>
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
 * is sent until the visitor has chosen a time and given consent. The name is not asked and the email is optional; the mobile number is asked, and required, only for a phone
 * consultation. It then goes to the CRM (Privyr), and, unlike the other forms of the site, does not open WhatsApp.
 */
export default function PrivateEnquiry() {
  const [kind, setKind] = useState(null);
  const [open, setOpen] = useState(false); // false: the choice between the two; true: the form of `kind`
  const [details, setDetails] = useState({ sale: {}, acquire: {} });
  const [day, setDay] = useState(null);
  const [minutes, setMinutes] = useState(11 * 60); // after midnight, India time
  const [mode, setMode] = useState(modes[0]);
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(byIso('IN'));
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
      /* after the form has replaced the choice */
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

  /* visitors abroad start with their own country code */
  useEffect(() => {
    const own = countryOfZone(visitorZone());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the time zone is only known in the browser
    if (own) setCountry(own);
  }, []);
  useEffect(() => {
    if (open) heading.current?.focus({ preventScroll: true });
  }, [open, kind]);
  useEffect(() => {
    if (status === 'sent') thanks.current?.focus({ preventScroll: true });
  }, [status]);

  const e = kind && enquiries[kind];
  const given = kind ? e.fields.map((f) => [f.label, details[kind][f.label]?.trim()]).filter(([, v]) => v) : [];
  const time = timeText(minutes);
  const byPhone = mode === modes[0];
  const badPhone = byPhone && missing.includes(NUMBER);

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const f = ev.currentTarget.elements;
    const email = f.email.value.trim();
    const need = [
      !day && 'a date',
      !kind && 'a sale or an acquisition',
      byPhone && !phoneOk(phone, country) && NUMBER,
      !f.email.validity.valid && 'a valid email',
      !f.consent.checked && 'your consent',
    ].filter(Boolean);
    setMissing(need);
    if (need[0] === NUMBER) f.phone.focus();
    if (need.length) return;
    const number = byPhone ? `+${country.dial} ${nationalNumber(phone, country)}` : '';
    setStatus('sending');
    const ok = await sendLead(
      {
        name: number || email ? `Private client (${number || email})` : 'Private client',
        phone: number,
        email,
        interest: e.short,
        form: `HNI Connect: ${e.short.toLowerCase()}`,
      },
      {
        ...Object.fromEntries(given),
        'Preferred Date': dayLabel(day),
        'Preferred Time (IST)': time,
        'Preferred Interaction': mode,
        'Phone Country': number && country.name,
        'Contact Shared':
          [number && 'Mobile number', email && 'Email'].filter(Boolean).join(' and ') ||
          'None: the client chose to stay private',
        'Contact Consent': 'Only about this enquiry, in the chosen window. No marketing.',
      }
    );
    setStatus(ok ? 'sent' : 'failed');
    if (ok) scrollToId('appointment');
  };

  return (
    <>
      <section className="hn hn-ask2" id="private-enquiry">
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
          <div className="hn-ovals">
            <Oval src={photos.owners} at="50% 35%" />
            <div className="hn-hd">
              <p className="hn-lb">Begin in confidence</p>
              <h2>
                {'Two private enquiries. '}
                <em>Which is yours?</em>
              </h2>
              <p className="hn-sb">Share only what you are comfortable sharing. We connect at the time you choose.</p>
              {KINDS.map((k) => (
                <button key={k} type="button" className={`hn-btn ${k}`} onClick={() => openForm(k)}>
                  {enquiries[k].choice}
                </button>
              ))}
            </div>
            <Oval src={photos.buyers} at="50% 30%" />
          </div>
        )}
      </section>

      <section className="hn hn-when dark" id="appointment" data-dark>
        <Picture className="hn-bg" src={photos.library} alt="" loading="lazy" sizes="(max-width: 760px) 300vw, 100vw" />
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
              {byPhone && `, +${country.dial} ${nationalNumber(phone, country)}`}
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
            <form className="hn-three hn-card" onSubmit={submit} noValidate>
              <div>
                <DayPicker value={day} onChange={setDay} bad={missing.includes('a date')} />
              </div>
              <div>
                <Pills
                  label="Your enquiry"
                  options={KINDS.map((k) => [k, enquiries[k].short])}
                  value={kind}
                  onChange={setKind}
                />
                <div className="hn-ask">
                  <p>Preferred time (India)</p>
                  <TimeWheel value={minutes} onChange={setMinutes} label="Preferred time, India" />
                </div>
                <Pills label="How we speak" options={same(modes)} value={mode} onChange={setMode} />
              </div>
              <div>
                {given.length > 0 && <p className="hn-sum">{given.map(([, v]) => v).join(', ')}</p>}
                {byPhone && (
                  <div className="hn-tel">
                    <PhoneField
                      id="hn-phone"
                      label="Mobile number (required for a phone consultation)"
                      value={phone}
                      onChange={(v) => {
                        setPhone(v);
                        setMissing((m) => m.filter((x) => x !== NUMBER));
                      }}
                      country={country}
                      onCountry={setCountry}
                      bad={badPhone}
                    />
                  </div>
                )}
                <div className="hn-fields">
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

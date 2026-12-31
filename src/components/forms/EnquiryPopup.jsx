'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { commercialInterest, interests, nriInterest } from '@/data/home';
import { country as byIso, countryOfZone } from '@/data/countries';
import { whatsapp } from '@/lib/whatsapp';
import { sendLead } from '@/lib/leads';
import { PREFILL_EVENT } from '@/lib/enquiry';
import { INDIA, cityOf, clock, longDate, openDays, visitorZone } from '@/lib/webinar';
import Picture from '@/components/ui/Picture';
import PhoneField, { nationalNumber, phoneOk } from '@/components/forms/PhoneField';
import FormSelect from '@/components/forms/FormSelect';
import WebinarPicker, { SlotButton } from '@/components/forms/WebinarPicker';
import WebinarVideo from '@/components/forms/WebinarVideo';

/** The country code the form starts with. */
const startCountry = (abroad) => byIso(abroad ? 'US' : 'IN');
/** The time zone shown next to India's: the visitor's own when it is in the chosen country. */
const zoneFor = (c) => (c.iso === 'IN' ? '' : c.zones.includes(visitorZone()) ? visitorZone() : c.zones[0]);

/**
 * The Enquire now popup: a full-screen paper overlay with a short form.
 * Any link to #enquire (or /#enquire) on any page opens it instead of scrolling. A link can name a project with
 * data-project="Western Marina" to pre-select it. The details go to the CRM (Privyr) with the
 * lead source and UTM parameters. WhatsApp is only offered, as a link, when sending fails.
 * An NRI link can also carry a webinar time the visitor already chose: data-slot (ISO date) and data-zone (their city).
 * A link with data-tour asks for a live video tour: no webinar time, and the message and the lead say "live tour".
 * "I'm an NRI" swaps the left side for the webinar video and adds a button that opens the webinar calendar (days and times: data/webinar.js).
 */
export default function EnquiryPopup() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState(null);
  const [picked, setPicked] = useState(null);
  const [message, setMessage] = useState('');
  const [bad, setBad] = useState(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null); // sending failed: a WhatsApp link with the same details
  const opened = useRef(0);
  const [nri, setNri] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(byIso('IN'));
  const [zone, setZone] = useState('');
  const [days, setDays] = useState([]);
  const [slot, setSlot] = useState(null);
  const [picking, setPicking] = useState(false);
  const [tour, setTour] = useState(false); // opened from a "Book a live tour" button
  const [ownTime, setOwnTime] = useState(false); // the slot was chosen on the page, at a time of the visitor's own

  const pickCountry = (c) => {
    setCountry(c);
    setZone(zoneFor(c));
  };
  const choose = (abroad) => {
    setNri(abroad);
    setBad(null);
    if (!phone) pickCountry(startCountry(abroad));
  };

  /* open from any #enquire link; runs before the page's own scroll handlers */
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.('a[href$="#enquire"]');
      if (!a) return;
      e.preventDefault();
      const abroad = a.dataset.project === nriInterest;
      const own = abroad && a.dataset.slot ? new Date(a.dataset.slot) : null;
      const c = (own && countryOfZone(a.dataset.zone)) || startCountry(abroad);
      setProject(abroad ? null : a.dataset.project || null);
      setNri(abroad);
      setTour(a.dataset.tour !== undefined);
      setCountry(c);
      setZone(own ? a.dataset.zone : zoneFor(c));
      setDays(openDays());
      setSlot(own);
      setOwnTime(Boolean(own));
      setPicking(false);
      setName('');
      setPhone('');
      setPicked(null);
      setMessage('');
      setBad(null);
      setSent(false);
      setSending(false);
      setFailed(null);
      opened.current += 1;
      setOpen(true);
    };
    const onPrefill = (e) => {
      const { text, onlyIfEmpty } = e.detail || {};
      setMessage((m) => (onlyIfEmpty && m.trim() ? m : text || ''));
    };
    addEventListener('click', onClick, true);
    addEventListener(PREFILL_EVENT, onPrefill);
    return () => {
      removeEventListener('click', onClick, true);
      removeEventListener(PREFILL_EVENT, onPrefill);
    };
  }, []);

  /* show and hide the dialog, and pause smooth scrolling behind it */
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      window.__lenis?.stop();
      document.documentElement.classList.add('eqp-lock');
      d.scrollTop = 0;
      /* for NRIs the video comes first, so start at the heading and not at the form */
      setTimeout(() => d.querySelector(nri ? '#eqp-title' : '#eqp-name')?.focus({ preventScroll: nri }), 60);
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) {
      window.__lenis?.start();
      document.documentElement.classList.remove('eqp-lock');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the popup opens or closes
  }, [open]);

  const webinar = nri && !tour;
  const list = interests.filter((t) => t !== nriInterest);
  const options = project && !list.includes(project) ? [project, ...list] : list;
  const interest = picked || project || options[0];

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const f = e.currentTarget;
    const n = name.trim();
    const wrong = {
      slot: webinar && days.length > 0 && !slot,
      name: !n,
      phone: !phoneOk(phone, country),
    };
    const first = Object.keys(wrong).find((k) => wrong[k]);
    if (first) {
      setBad(first);
      f.querySelector(`#eqp-${first}`)?.focus();
      return;
    }
    setBad(null);
    const p = `+${country.dial} ${nationalNumber(phone, country)}`;
    const d = { name: n, phone: p, interest, message: f.msg.value.trim(), page: location.pathname };
    const inIndia = slot && `${longDate(slot, INDIA)}, ${clock(slot, INDIA)}`;
    const atHome = slot && zone && `${longDate(slot, zone)}, ${clock(slot, zone)} in ${cityOf(zone)}`;
    const booking = tour
      ? `${nri ? " I'm an NRI and" : ' I'} would like to book a live video tour.`
      : !nri
        ? ''
        : slot
          ? ` I'm an NRI and would like to book the webinar on ${inIndia} India time${atHome ? ` (${atHome})` : ''}.`
          : " I'm an NRI. Please tell me about the next webinar.";
    const text = `Hi GoRealty, I'm ${d.name} (${d.phone}).${booking} I'm interested in: ${d.interest}.${d.message ? ' ' + d.message : ''}`;
    setFailed(null);
    setSending(true);
    const visit = opened.current;
    const ok = await sendLead(
      { ...d, form: tour ? 'Live tour booking' : nri ? 'NRI webinar booking' : 'Enquire now popup' },
      {
        'Living In': nri ? 'Abroad (NRI)' : 'India',
        'Phone Country': country.name,
        'Webinar Slot (India time)': webinar ? inIndia : null,
        'Webinar Slot (Visitor time)': webinar ? atHome : null,
      }
    );
    if (visit !== opened.current) return; // closed and opened again while sending
    setSending(false);
    if (ok) setSent(true);
    else setFailed(whatsapp(text));
  };

  return (
    <dialog
      ref={ref}
      className="eqp"
      aria-labelledby="eqp-title"
      onClose={(e) => e.target === ref.current && setOpen(false)}
      onCancel={(e) => e.target === ref.current && setOpen(false)}
      data-lenis-prevent
    >
      <div className="eqp-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Picture sizes="200px" className="eqp-logo" src={site.logo.navy} alt="GoRealty" />
        <button type="button" className="eqp-x" onClick={() => setOpen(false)}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className={`eqp-grid${nri ? ' nri' : ''}`}>
        <fieldset className="eqp-sg" disabled={sent}>
          <legend>Where do you live?</legend>
          {[
            [false, 'I live in India'],
            [true, 'I\u2019m an NRI'],
          ].map(([v, label]) => (
            <label key={label}>
              <input type="radio" name="eqp-live" checked={nri === v} onChange={() => choose(v)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        {nri ? (
          <div className="eqp-intro">
            <h2 className="eqp-vt" id="eqp-title" tabIndex={-1}>
              Own a home in Hyderabad, <i>from anywhere.</i>
            </h2>
            <p className="eqp-tag">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="3" y="4.5" width="18" height="12.5" rx="2.5" strokeWidth="1.6" />
                <path d="M8.5 20.500h7" strokeWidth="1.6" strokeLinecap="round" />
                <path d="m10.5 8 4 2.75-4 2.75z" fill="currentColor" strokeWidth="1" strokeLinejoin="round" />
              </svg>
              Recorded webinar
            </p>
            {open && <WebinarVideo />}
            <p className="eqp-note">
              {tour
                ? 'Watch our last webinar here.'
                : 'Watch our last webinar here, then pick a slot for the next one.'}
            </p>
          </div>
        ) : (
          <div className="eqp-intro">
            <p className="eqp-eye">Enquire</p>
            <h2 className="eqp-h" id="eqp-title">
              Let&rsquo;s
              <br />
              <i>talk</i> {project === commercialInterest ? 'offices' : 'homes'}.
            </h2>
            <p className="eqp-lead">
              Call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a> or leave your details and we&rsquo;ll call you
              back.
            </p>
          </div>
        )}
        {sent ? (
          <div className="eqp-done" role="status">
            <p className="eqp-eye">Thank you</p>
            <p className="eqp-dh">
              We&rsquo;ve got your <i>details.</i>
            </p>
            <p className="eqp-lead">
              {tour
                ? 'An advisor will contact you soon to fix a time for your live tour.'
                : nri && slot
                  ? `You asked for ${longDate(slot, INDIA)}, ${clock(slot, INDIA)} India time. An advisor will contact you soon to confirm your webinar slot.`
                  : 'An advisor will contact you within working hours.'}
            </p>
            <button type="button" className="eqp-btn" onClick={() => setOpen(false)}>
              Back to the site
            </button>
          </div>
        ) : (
          <form className="eqp-form" onSubmit={submit} noValidate>
            {tour && (
              <h3 className="eqp-sh">
                Book a <i>live tour</i>
              </h3>
            )}
            {webinar && (
              <>
                <h3 className="eqp-sh">
                  Join our <i>webinar</i>
                </h3>
                {days.length ? (
                  <SlotButton
                    slot={slot}
                    zone={zone}
                    bad={bad === 'slot'}
                    onOpen={() => (ownTime ? setOpen(false) : setPicking(true))}
                  />
                ) : (
                  <p className="eqp-note">
                    New webinar dates are coming soon. Leave your details and we&rsquo;ll share them.
                  </p>
                )}
              </>
            )}
            <div className={`eqp-f${bad === 'name' ? ' bad' : ''}`}>
              <label htmlFor="eqp-name">Your name</label>
              <input
                id="eqp-name"
                name="name"
                autoComplete="name"
                placeholder="Full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setBad((b) => (b === 'name' ? null : b));
                }}
              />
              {bad === 'name' && <span className="eqp-err">Please enter your name.</span>}
            </div>
            <PhoneField
              value={phone}
              onChange={(v) => {
                setPhone(v);
                setBad((b) => (b === 'phone' ? null : b));
              }}
              country={country}
              onCountry={pickCountry}
              bad={bad === 'phone'}
            />
            <div className="eqp-f">
              <label htmlFor="eqp-int">Interested in</label>
              <FormSelect
                id="eqp-int"
                label="Interested in"
                value={interest}
                onChange={setPicked}
                options={options.map((t) => ({ value: t, label: t }))}
              />
            </div>
            <div className="eqp-f">
              <label htmlFor="eqp-msg">Message (optional)</label>
              <input
                id="eqp-msg"
                name="msg"
                placeholder="Anything we should know"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            {failed && (
              <p className="eqp-fail" role="alert">
                Sorry, we could not send your details. Please try again, call{' '}
                <a href={`tel:${site.phone}`}>{site.phoneLabel}</a> or{' '}
                <a href={failed} target="_blank" rel="noopener">
                  send them on WhatsApp
                </a>
                .
              </p>
            )}
            <button className="eqp-btn" type="submit" aria-disabled={sending}>
              {sending
                ? 'Sending…'
                : tour
                  ? 'Book my live tour'
                  : nri && days.length
                    ? 'Confirm my booking'
                    : 'Send enquiry'}{' '}
              <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
      {picking && (
        <WebinarPicker
          days={days}
          slot={slot}
          onConfirm={(t) => {
            setSlot(t);
            setBad((b) => (b === 'slot' ? null : b));
          }}
          onClose={() => setPicking(false)}
          country={country}
          zone={zone}
          onZone={setZone}
        />
      )}
    </dialog>
  );
}

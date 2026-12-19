'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { interests } from '@/data/home';
import { whatsapp } from '@/lib/whatsapp';
import { PREFILL_EVENT } from '@/lib/enquiry';
import Picture from '@/components/ui/Picture';

/**
 * The Enquire now popup: a full-screen paper overlay with a short form.
 * Any link to #enquire (or /#enquire) on any page opens it instead of scrolling. A link can name a project with
 * data-project="Western Marina" to pre-select it. Sending opens WhatsApp with the details filled in, and the same
 * details are posted to /api/enquiry (which emails the team when an email key is set up, and is skipped quietly
 * where there is no server).
 */
export default function EnquiryPopup() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState(null);
  const [message, setMessage] = useState('');
  const [bad, setBad] = useState(null);
  const [sent, setSent] = useState(false);

  /* open from any #enquire link; runs before the page's own scroll handlers */
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.('a[href$="#enquire"]');
      if (!a) return;
      e.preventDefault();
      setProject(a.dataset.project || null);
      setMessage('');
      setBad(null);
      setSent(false);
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
      setTimeout(() => d.querySelector('input')?.focus(), 60);
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) {
      window.__lenis?.start();
      document.documentElement.classList.remove('eqp-lock');
    }
  }, [open]);

  const options = project && !interests.includes(project) ? [project, ...interests] : interests;

  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const n = f.name.value.trim();
    const p = f.phone.value.trim();
    if (!n || p.replace(/\D/g, '').length < 10) {
      const field = n ? 'phone' : 'name';
      setBad(field);
      f[field].focus();
      return;
    }
    setBad(null);
    const d = { name: n, phone: p, interest: f.interest.value, message: f.msg.value.trim(), page: location.pathname };
    const text = `Hi GoRealty, I'm ${d.name} (${d.phone}). I'm interested in: ${d.interest}.${d.message ? ' ' + d.message : ''}`;
    window.open(whatsapp(text), '_blank', 'noopener');
    fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d),
      keepalive: true,
    }).catch(() => {});
    setSent(true);
  };

  return (
    <dialog
      ref={ref}
      className="eqp"
      aria-labelledby="eqp-title"
      onClose={() => setOpen(false)}
      onCancel={() => setOpen(false)}
      data-lenis-prevent
    >
      <div className="eqp-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Picture sizes="200px" className="eqp-logo" src={site.logo.navy} alt="GoRealty" />
        <button type="button" className="eqp-x" onClick={() => setOpen(false)}>
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="eqp-grid">
        <div className="eqp-intro">
          <p className="eqp-eye">Enquire</p>
          <h2 className="eqp-h" id="eqp-title">
            Let&rsquo;s
            <br />
            <i>talk</i> homes.
          </h2>
          <p className="eqp-lead">
            Call <a href={`tel:${site.phone}`}>{site.phoneLabel}</a> or leave your details and we&rsquo;ll call you
            back.
          </p>
        </div>
        {sent ? (
          <div className="eqp-done" role="status">
            <p className="eqp-eye">Thank you</p>
            <p className="eqp-dh">
              We&rsquo;ve got your <i>details.</i>
            </p>
            <p className="eqp-lead">
              WhatsApp has opened with your message. Send it there and an advisor will reply within working hours.
            </p>
            <button type="button" className="eqp-btn" onClick={() => setOpen(false)}>
              Back to the site
            </button>
          </div>
        ) : (
          <form className="eqp-form" onSubmit={submit} noValidate>
            <div className={`eqp-f${bad === 'name' ? ' bad' : ''}`}>
              <label htmlFor="eqp-name">Your name</label>
              <input id="eqp-name" name="name" autoComplete="name" placeholder="Full name" />
            </div>
            <div className={`eqp-f${bad === 'phone' ? ' bad' : ''}`}>
              <label htmlFor="eqp-phone">Phone / WhatsApp</label>
              <input id="eqp-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
              {bad === 'phone' && <span className="eqp-err">Please enter a 10 digit number.</span>}
            </div>
            <div className="eqp-f">
              <label htmlFor="eqp-int">Interested in</label>
              <select id="eqp-int" name="interest" key={project || 'any'} defaultValue={options[0]}>
                {options.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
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
            <button className="eqp-btn" type="submit">
              Send enquiry <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}

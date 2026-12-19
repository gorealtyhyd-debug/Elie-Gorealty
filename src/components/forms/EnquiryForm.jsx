'use client';
import { interests } from '@/data/home';
import { whatsapp } from '@/lib/whatsapp';
import { sendLead } from '@/lib/leads';

/**
 * Enquiry form. Sending opens WhatsApp with the visitor's details filled in, and the same details are also sent
 * to the CRM (Privyr) with where the visitor came from. Other buttons on the page can fill in
 * the message (#f-msg) or the project (#f-int).
 */
export default function EnquiryForm() {
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = {
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      interest: f.interest.value,
      message: f.msg.value.trim(),
      page: location.pathname,
    };
    const msg = `Hi GoRealty, I'm ${d.name} (${d.phone}). I'm interested in: ${d.interest}.${d.message ? ' ' + d.message : ''}`;
    window.open(whatsapp(msg), '_blank', 'noopener');
    sendLead({ ...d, form: 'Home page enquiry' });
  };
  return (
    <form className="enq r d1" id="enqForm" onSubmit={submit}>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone / WhatsApp</label>
        <input id="f-phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="f-int">Interested in</label>
        <select id="f-int" name="interest" defaultValue={interests[0]}>
          {interests.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-msg">Message (optional)</label>
        <textarea id="f-msg" name="msg" rows="2"></textarea>
      </div>
      <button className="pill pill-paper" type="submit">
        Send on WhatsApp
      </button>
      <p className="note">Opens WhatsApp with your details filled in — we reply within working hours.</p>
    </form>
  );
}

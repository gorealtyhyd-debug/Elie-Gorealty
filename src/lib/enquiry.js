/* Enquiry forms can be pre-filled from buttons elsewhere on the page: the home page form (#f-msg, #f-int) and the
   Enquire now popup, which listens for PREFILL_EVENT. */
export const PREFILL_EVENT = 'gorealty:enquiry-prefill';

export function setEnquiryMessage(text, { onlyIfEmpty = false } = {}) {
  const m = document.getElementById('f-msg');
  if (m && (!onlyIfEmpty || !m.value.trim())) m.value = text;
  dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { text, onlyIfEmpty } }));
}
export function setEnquiryInterest(value) {
  const f = document.getElementById('f-int');
  if (f && [...f.options].some((o) => o.value === value)) f.value = value;
}

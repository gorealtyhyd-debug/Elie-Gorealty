/* The home page enquiry form can be pre-filled from buttons elsewhere on the page. */
export function setEnquiryMessage(text, { onlyIfEmpty = false } = {}) {
  const m = document.getElementById('f-msg');
  if (m && (!onlyIfEmpty || !m.value.trim())) m.value = text;
}
export function setEnquiryInterest(value) {
  const f = document.getElementById('f-int');
  if (f && [...f.options].some((o) => o.value === value)) f.value = value;
}

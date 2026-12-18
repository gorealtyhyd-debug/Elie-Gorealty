import { NextResponse } from 'next/server';

/**
 * Enquiry form endpoint: the only part of the site that runs on the server.
 * The visitor is already sent to WhatsApp by the form; this also emails the team when RESEND_API_KEY and
 * ENQUIRY_TO_EMAIL are set (Resend, https://resend.com). Without them it simply accepts the enquiry.
 */
export async function POST(req) {
  let d;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 });
  }
  const clean = (v, n = 500) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, n);
  const e = { name: clean(d.name, 120), phone: clean(d.phone, 40), interest: clean(d.interest, 160), message: clean(d.message, 2000), page: clean(d.page, 200) };
  if (!e.name || !/^[+\d][\d\s-]{6,}$/.test(e.phone)) return NextResponse.json({ ok: false, error: 'Name and phone are needed' }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ ok: true, emailed: false });

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || 'GoRealty website <onboarding@resend.dev>',
      to: [to],
      subject: `New enquiry: ${e.name} · ${e.interest}`,
      text: `Name: ${e.name}\nPhone: ${e.phone}\nInterested in: ${e.interest}\nMessage: ${e.message || '-'}\nPage: ${e.page}`,
    }),
  });
  return NextResponse.json({ ok: res.ok, emailed: res.ok }, { status: res.ok ? 200 : 502 });
}

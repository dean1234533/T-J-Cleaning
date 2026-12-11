import { json, clean, normPostcode, POSTCODE_RE, assessTravel } from '../_lib.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPES = ['House', 'Flat', 'Bungalow', 'Other'];
const MAX_PHOTOS = 4, MAX_BYTES = 5 * 1024 * 1024;
const IMG = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.ENQUIRIES) return json({ error: 'Enquiries are not configured yet. Please contact us directly.' }, 503);
  let fd;
  try { fd = await request.formData(); } catch { return json({ error: 'Invalid submission.' }, 400); }

  // ── Spam: honeypot, too-fast submit, rate limit, Turnstile
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (fd.get('website')) return json({ ok: true }); // silently drop bots
  if (Number(fd.get('elapsed')) < 4000) return json({ error: 'Please take a moment to check your details and try again.' }, 429);
  const rlKey = `rl:${ip}`;
  const count = Number((await env.ENQUIRIES.get(rlKey)) || 0);
  if (count >= 5) return json({ error: 'Too many enquiries from this connection. Please try again later.' }, 429);
  if (env.TURNSTILE_SECRET) {
    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(fd.get('turnstile') || ''), remoteip: ip });
    const v = await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })).json();
    if (!v.success) return json({ error: 'Spam check failed. Please refresh and try again.' }, 400);
  }

  // ── Validation (server is the source of truth)
  const d = {
    name: clean(fd.get('name'), 100), email: clean(fd.get('email'), 150), phone: clean(fd.get('phone'), 30),
    postcode: normPostcode(clean(fd.get('postcode'), 10)), propertyType: clean(fd.get('propertyType'), 20),
    bedrooms: clean(fd.get('bedrooms'), 10), bathrooms: clean(fd.get('bathrooms'), 10),
    cleaningType: clean(fd.get('cleaningType'), 60), frequency: clean(fd.get('frequency'), 30),
    days: fd.getAll('days').map((x) => clean(x, 20)).slice(0, 7), notes: clean(fd.get('notes'), 1500),
  };
  const fields = {};
  if (d.name.length < 2) fields.name = 'Please enter your name.';
  if (!EMAIL.test(d.email)) fields.email = 'Please enter a valid email address.';
  if (d.phone.replace(/\D/g, '').length < 10) fields.phone = 'Please enter a valid phone number.';
  if (!POSTCODE_RE.test(d.postcode)) fields.postcode = 'Please enter your full postcode.';
  if (!TYPES.includes(d.propertyType)) fields.propertyType = 'Please choose a property type.';
  if (!d.bedrooms) fields.bedrooms = 'Please choose bedrooms.';
  if (!d.bathrooms) fields.bathrooms = 'Please choose bathrooms.';
  if (!d.cleaningType) fields.cleaningType = 'Please choose a cleaning type.';
  if (!d.frequency) fields.frequency = 'Please choose a frequency.';
  if (fd.get('consent') !== 'yes') fields.consent = 'Please agree to the privacy policy.';
  if (Object.keys(fields).length) return json({ error: 'Please check the highlighted fields.', fields }, 400);

  const id = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;

  // ── Photos (optional, needs R2 binding)
  const photos = [];
  const files = fd.getAll('photos').filter((x) => typeof x === 'object' && x.size > 0).slice(0, MAX_PHOTOS);
  if (files.length && env.PHOTOS) {
    for (const [i, file] of files.entries()) {
      const ext = IMG[file.type];
      if (!ext || file.size > MAX_BYTES) continue;
      const key = `${id}/${i}.${ext}`;
      await env.PHOTOS.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
      photos.push(key);
    }
  }

  const travel = await assessTravel(d.postcode, env);
  const record = { id, createdAt: new Date().toISOString(), status: 'new', ...d, photos, travel, area: travel.area, travelAllowance: null, ownerNote: '' };

  await env.ENQUIRIES.put(`enq:${id}`, JSON.stringify(record));
  await env.ENQUIRIES.put(rlKey, String(count + 1), { expirationTtl: 3600 });

  // ── Notify owner (optional; Resend)
  if (env.RESEND_API_KEY && env.OWNER_EMAIL) {
    const text = [
      `New cleaning enquiry from ${d.name}`, '',
      `Phone: ${d.phone}`, `Email: ${d.email}`, `Postcode: ${d.postcode}${travel.area ? ` (${travel.area})` : ''}`,
      `Travel zone (suggested): ${travel.zoneLabel}${travel.distanceMiles != null ? ` — ~${travel.distanceMiles} mi straight-line, NOT bus distance` : ''}`,
      `Property: ${d.propertyType}, ${d.bedrooms} bed, ${d.bathrooms} bath`,
      `Cleaning: ${d.cleaningType} · ${d.frequency}`, `Days: ${d.days.join(', ') || '—'}`,
      `Notes: ${d.notes || '—'}`, `Photos: ${photos.length}`, '',
      `Open the enquiries page to call, WhatsApp or set the travel allowance.`,
    ].join('\n');
    const send = fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: env.MAIL_FROM, to: env.OWNER_EMAIL, reply_to: d.email, subject: `New enquiry: ${d.name} (${d.postcode})`, text }),
    }).catch(() => {});
    waitUntil ? waitUntil(send) : await send;
  }
  return json({ ok: true });
}

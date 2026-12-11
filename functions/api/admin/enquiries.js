import { json, authed, clean } from '../../_lib.js';

export async function onRequestGet({ request, env }) {
  if (!authed(request, env)) return json({ error: 'Unauthorised' }, 401);
  const items = [];
  let cursor;
  do {
    const page = await env.ENQUIRIES.list({ prefix: 'enq:', cursor });
    for (const k of page.keys) { const v = await env.ENQUIRIES.get(k.name); if (v) items.push(JSON.parse(v)); }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return json({ items });
}

export async function onRequestPatch({ request, env }) {
  if (!authed(request, env)) return json({ error: 'Unauthorised' }, 401);
  const b = await request.json().catch(() => ({}));
  const raw = await env.ENQUIRIES.get(`enq:${clean(b.id, 60)}`);
  if (!raw) return json({ error: 'Not found' }, 404);
  const rec = JSON.parse(raw);
  if ('travelAllowance' in b) rec.travelAllowance = b.travelAllowance === null ? null : Math.max(0, Number(b.travelAllowance) || 0);
  if ('status' in b && ['new', 'contacted', 'quoted', 'booked', 'declined'].includes(b.status)) rec.status = b.status;
  if ('ownerNote' in b) rec.ownerNote = clean(b.ownerNote, 500);
  await env.ENQUIRIES.put(`enq:${rec.id}`, JSON.stringify(rec));
  return json({ ok: true });
}

import { zones, outside } from './_travel.config.js';

export const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extra } });

export const normPostcode = (pc) => {
  const c = String(pc || '').toUpperCase().replace(/\s+/g, '');
  return c.length > 3 ? `${c.slice(0, -3)} ${c.slice(-3)}` : c;
};
export const outwardOf = (pc) => normPostcode(pc).split(' ')[0];
export const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s\d[A-Z]{2}$/;

const rad = (d) => (d * Math.PI) / 180;
export const haversineMiles = (a, b, c, d) => {
  const R = 3958.8, dLat = rad(c - a), dLng = rad(d - b);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};

// Classify postcode → zone. Base coords come from secrets, never from public code.
export async function assessTravel(postcode, env) {
  const outward = outwardOf(postcode);
  let key = Object.keys(zones).find((k) => zones[k].outward.includes(outward));
  let distanceMiles = null, area = null;
  try {
    const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`, { cf: { cacheTtl: 86400 } });
    if (r.ok) {
      const { result } = await r.json();
      area = result.admin_ward || result.parish || result.admin_district || null;
      if (env.BASE_LAT && env.BASE_LNG) {
        distanceMiles = Math.round(haversineMiles(+env.BASE_LAT, +env.BASE_LNG, result.latitude, result.longitude) * 10) / 10;
      }
    }
  } catch { /* lookup is a hint only */ }
  const z = key ? zones[key] : outside;
  return { zone: key || 'outside', zoneLabel: z.label, suggestedAllowance: z.allowance, distanceMiles, area };
}

export const clean = (v, max = 200) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max);

export const authed = (request, env) => {
  const t = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || new URL(request.url).searchParams.get('t');
  return !!env.ADMIN_TOKEN && !!t && t.length === env.ADMIN_TOKEN.length && t === env.ADMIN_TOKEN;
};

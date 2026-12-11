import { useEffect, useState } from 'react';
import { useSeo } from '../lib/seo.js';

const digits = (s) => (s || '').replace(/\D/g, '');
const waNum = (p) => { const d = digits(p); return d.startsWith('0') ? '44' + d.slice(1) : d; };

export default function Admin() {
  useSeo({ title: 'Enquiries (private)', description: 'Private', path: '/admin', noindex: true });
  const [token, setToken] = useState(sessionStorage.getItem('adm') || '');
  const [items, setItems] = useState(null);
  const [err, setErr] = useState('');

  const load = async (t = token) => {
    setErr('');
    const r = await fetch('/api/admin/enquiries', { headers: { Authorization: `Bearer ${t}` } });
    if (!r.ok) { setItems(null); setErr(r.status === 401 ? 'Incorrect access token.' : 'Could not load enquiries.'); return; }
    sessionStorage.setItem('adm', t);
    setItems((await r.json()).items);
  };
  useEffect(() => { if (token) load(); /* eslint-disable-next-line */ }, []);

  const save = async (id, patch) => {
    const r = await fetch('/api/admin/enquiries', { method: 'PATCH', headers: { Authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify({ id, ...patch }) });
    if (r.ok) setItems(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };

  if (!items) {
    return (
      <div className="adm"><form onSubmit={(e) => { e.preventDefault(); load(); }} className="adm-login">
        <h1>Enquiries</h1>
        <label htmlFor="tok">Access token</label>
        <input id="tok" type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="current-password" />
        {err && <p className="err">{err}</p>}
        <button className="btn btn-green">Open</button>
      </form></div>
    );
  }
  return (
    <div className="adm"><div className="wrap">
      <h1>Enquiries <small>({items.length})</small></h1>
      <p className="muted">Newest first. Travel zone is a suggestion only — adjust the allowance for bus fares, connections and return journey.</p>
      {items.length === 0 && <p>No enquiries yet.</p>}
      {items.map((q) => (
        <article key={q.id} className="adm-card">
          <header><h2>{q.name}</h2><time>{new Date(q.createdAt).toLocaleString('en-GB')}</time></header>
          <div className="adm-actions">
            <a className="btn btn-green" href={`tel:${q.phone}`}>Call</a>
            <a className="btn btn-line" href={`https://wa.me/${waNum(q.phone)}`} target="_blank" rel="noopener">WhatsApp</a>
            <a className="btn btn-line" href={`mailto:${q.email}?subject=Your cleaning enquiry`}>Email</a>
          </div>
          <dl>
            <dt>Postcode</dt><dd>{q.postcode}{q.area ? ` · ${q.area}` : ''}</dd>
            <dt>Travel zone (suggested)</dt><dd>{q.travel?.zoneLabel}{q.travel?.distanceMiles != null ? ` · ~${q.travel.distanceMiles} mi straight-line (not bus distance)` : ''}{q.travel?.suggestedAllowance != null ? ` · default allowance £${q.travel.suggestedAllowance}` : ''}</dd>
            <dt>Property</dt><dd>{q.propertyType}, {q.bedrooms} bed, {q.bathrooms} bath</dd>
            <dt>Cleaning</dt><dd>{q.cleaningType} · {q.frequency}</dd>
            <dt>Days</dt><dd>{q.days?.join(', ') || '—'}</dd>
            <dt>Notes</dt><dd>{q.notes || '—'}</dd>
            {q.photos?.length > 0 && <><dt>Photos</dt><dd>{q.photos.map((k, i) => <a key={k} href={`/api/admin/photo?key=${encodeURIComponent(k)}&t=${encodeURIComponent(token)}`} target="_blank" rel="noopener">Photo {i + 1} </a>)}</dd></>}
          </dl>
          <div className="adm-edit">
            <label>Travel allowance £<input type="number" min="0" step="0.5" defaultValue={q.travelAllowance ?? ''} onBlur={(e) => save(q.id, { travelAllowance: e.target.value === '' ? null : Number(e.target.value) })} /></label>
            <label>Status<select defaultValue={q.status || 'new'} onChange={(e) => save(q.id, { status: e.target.value })}><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="booked">Booked</option><option value="declined">Declined</option></select></label>
            <label className="grow">Private note (bus route, journey time…)<input defaultValue={q.ownerNote || ''} onBlur={(e) => save(q.id, { ownerNote: e.target.value })} /></label>
          </div>
        </article>
      ))}
    </div></div>
  );
}

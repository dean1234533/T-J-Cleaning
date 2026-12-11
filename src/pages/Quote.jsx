import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import TravelNote from '../components/TravelNote.jsx';
import { useSeo } from '../lib/seo.js';
import { services } from '../content/site.js';

const POSTCODE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s?\d[A-Za-z]{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'No preference'];
const STEPS = ['You', 'Property', 'Cleaning', 'Details'];
const SITEKEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const MAX_PHOTOS = 4, MAX_MB = 5;

const initial = { name: '', email: '', phone: '', postcode: '', propertyType: '', bedrooms: '', bathrooms: '', cleaningType: '', frequency: '', days: [], notes: '', consent: false, website: '' };

export default function Quote() {
  useSeo({ title: 'Request a Home Cleaning Quote | Leeds', description: 'Tell us about your home and we’ll be in touch with a personalised cleaning quote. Family-run domestic cleaners in Leeds.', path: '/quote' });
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [f, setF] = useState(() => {
    const s = services.find((x) => x.slug === params.get('service'));
    return { ...initial, cleaningType: s ? s.title : '' };
  });
  const [errors, setErrors] = useState({});
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [serverMsg, setServerMsg] = useState('');
  const started = useRef(Date.now());
  const tsRef = useRef(null);
  const tsToken = useRef('');
  const head = useRef(null);

  useEffect(() => {
    if (!SITEKEY) return;
    const t = setInterval(() => {
      if (window.turnstile && tsRef.current && !tsRef.current.dataset.r) {
        tsRef.current.dataset.r = '1';
        window.turnstile.render(tsRef.current, { sitekey: SITEKEY, callback: (tok) => (tsToken.current = tok) });
        clearInterval(t);
      }
    }, 300);
    return () => clearInterval(t);
  }, [step]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const toggleDay = (d) => setF({ ...f, days: f.days.includes(d) ? f.days.filter((x) => x !== d) : [...f.days, d] });

  const validate = (s) => {
    const e = {};
    if (s === 0) {
      if (f.name.trim().length < 2) e.name = 'Please enter your name.';
      if (!EMAIL.test(f.email.trim())) e.email = 'Please enter a valid email address.';
      if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Please enter a phone number we can reach you on.';
    }
    if (s === 1) {
      if (!POSTCODE.test(f.postcode.trim())) e.postcode = 'Please enter your full postcode, e.g. LS1 1AA.';
      if (!f.propertyType) e.propertyType = 'Please choose a property type.';
      if (f.bedrooms === '') e.bedrooms = 'Please choose the number of bedrooms.';
      if (f.bathrooms === '') e.bathrooms = 'Please choose the number of bathrooms.';
    }
    if (s === 2) {
      if (!f.cleaningType) e.cleaningType = 'Please choose the type of cleaning.';
      if (!f.frequency) e.frequency = 'Please choose a frequency.';
    }
    if (s === 3 && !f.consent) e.consent = 'Please agree to the privacy policy to continue.';
    return e;
  };

  const go = (n) => { setStep(n); setTimeout(() => head.current?.focus(), 0); };
  const next = () => { const e = validate(step); setErrors(e); if (!Object.keys(e).length) go(step + 1); };

  const addPhotos = (e) => {
    const files = [...e.target.files];
    const msgs = [];
    const ok = files.filter((p) => {
      if (!/^image\/(jpeg|png|webp)$/.test(p.type)) { msgs.push(`${p.name}: use JPG, PNG or WebP.`); return false; }
      if (p.size > MAX_MB * 1024 * 1024) { msgs.push(`${p.name}: over ${MAX_MB}MB.`); return false; }
      return true;
    });
    setPhotos([...photos, ...ok].slice(0, MAX_PHOTOS));
    setErrors({ ...errors, photos: msgs.join(' ') });
    e.target.value = '';
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate(3); setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('sending'); setServerMsg('');
    const fd = new FormData();
    Object.entries(f).forEach(([k, v]) => { if (k === 'days') v.forEach((d) => fd.append('days', d)); else if (k !== 'consent') fd.append(k, v); });
    fd.append('consent', 'yes');
    fd.append('elapsed', String(Date.now() - started.current));
    if (tsToken.current) fd.append('turnstile', tsToken.current);
    photos.forEach((p) => fd.append('photos', p));
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setStatus('error'); setServerMsg(j.error || 'Something went wrong. Please try again or contact us directly.'); if (j.fields) setErrors(j.fields); return; }
      setStatus('done'); window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStatus('error'); setServerMsg('We couldn’t send your enquiry — please check your connection and try again, or contact us directly.');
    }
  };

  if (status === 'done') {
    return (
      <>
        <PageHead eyebrow="Enquiry received" title="Thank you." text="Thank you for getting in touch. We’ve received your enquiry and will be in touch to discuss your home and arrange the next steps." />
        <section className="sec"><div className="wrap narrow">
          <p className="note">Submitting an enquiry does not confirm a booking or a price. We’ll talk through your home first and may arrange a viewing.</p>
          <Link to="/" className="btn btn-green">Back to home</Link>
        </div></section>
      </>
    );
  }

  const Err = ({ k }) => (errors[k] ? <span className="err" id={`e-${k}`} role="alert">{errors[k]}</span> : null);
  const fieldProps = (k) => ({ id: k, value: f[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <>
      <PageHead eyebrow="Request a quote" title="Tell us about your home" text="A few quick questions so we can understand what you need. There are no fixed prices — every quote is personal to your home." />
      <section className="sec formsec"><div className="wrap narrow">
        <ol className="progress" aria-label="Progress">
          {STEPS.map((s, i) => <li key={s} className={i === step ? 'cur' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}><span>{i + 1}</span>{s}</li>)}
        </ol>
        <form onSubmit={submit} noValidate className="qform">
          <h2 className="h3" tabIndex={-1} ref={head}>{['Your details', 'Your property', 'The cleaning', 'Final details'][step]}</h2>
          <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>

          {step === 0 && <>
            <div className="field"><label htmlFor="name">Full name</label><input {...fieldProps('name')} autoComplete="name" /><Err k="name" /></div>
            <div className="field"><label htmlFor="email">Email address</label><input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" /><Err k="email" /></div>
            <div className="field"><label htmlFor="phone">Phone number</label><input {...fieldProps('phone')} type="tel" autoComplete="tel" inputMode="tel" /><Err k="phone" /></div>
          </>}

          {step === 1 && <>
            <div className="field"><label htmlFor="postcode">Property postcode (full)</label><input {...fieldProps('postcode')} autoComplete="postal-code" autoCapitalize="characters" placeholder="e.g. LS1 1AA" /><Err k="postcode" /><small>We use this to consider travel in your personalised quote.</small></div>
            <div className="field"><label htmlFor="propertyType">Property type</label>
              <select {...fieldProps('propertyType')}><option value="">Select…</option><option>House</option><option>Flat</option><option>Bungalow</option><option>Other</option></select><Err k="propertyType" /></div>
            <div className="two">
              <div className="field"><label htmlFor="bedrooms">Bedrooms</label>
                <select {...fieldProps('bedrooms')}><option value="">Select…</option>{['Studio', '1', '2', '3', '4', '5', '6+'].map((x) => <option key={x}>{x}</option>)}</select><Err k="bedrooms" /></div>
              <div className="field"><label htmlFor="bathrooms">Bathrooms</label>
                <select {...fieldProps('bathrooms')}><option value="">Select…</option>{['1', '2', '3', '4+'].map((x) => <option key={x}>{x}</option>)}</select><Err k="bathrooms" /></div>
            </div>
          </>}

          {step === 2 && <>
            <div className="field"><label htmlFor="cleaningType">Type of cleaning</label>
              <select {...fieldProps('cleaningType')}><option value="">Select…</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Not sure yet</option></select><Err k="cleaningType" /></div>
            <div className="field"><label htmlFor="frequency">Desired frequency</label>
              <select {...fieldProps('frequency')}><option value="">Select…</option><option>Weekly</option><option>Fortnightly</option><option>One-off</option><option>Not sure yet</option></select><Err k="frequency" /></div>
            <fieldset className="field"><legend>Preferred days</legend>
              <div className="daypick">{DAYS.map((d) => <label key={d} className={f.days.includes(d) ? 'on' : ''}><input type="checkbox" checked={f.days.includes(d)} onChange={() => toggleDay(d)} />{d}</label>)}</div></fieldset>
          </>}

          {step === 3 && <>
            <div className="field"><label htmlFor="notes">Anything else we should know? (optional)</label><textarea {...fieldProps('notes')} rows={4} maxLength={1500} /></div>
            <div className="field"><label htmlFor="photos">Photos of the property (optional)</label>
              <input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={addPhotos} disabled={photos.length >= MAX_PHOTOS} />
              <small>Up to {MAX_PHOTOS} photos, {MAX_MB}MB each. They help us assess your home.</small><Err k="photos" />
              {photos.length > 0 && <ul className="plist">{photos.map((p, i) => <li key={p.name + i}>{p.name} <button type="button" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} aria-label={`Remove ${p.name}`}>Remove</button></li>)}</ul>}
            </div>
            <div className="field check"><label><input type="checkbox" checked={f.consent} onChange={set('consent')} aria-invalid={!!errors.consent} /> <span>I agree to the <Link to="/privacy" target="_blank">privacy policy</Link> and to being contacted about my enquiry.</span></label><Err k="consent" /></div>
            {SITEKEY && <div ref={tsRef} className="ts" />}
            <TravelNote />
            <p className="note">Submitting this form does not confirm a booking or a price.</p>
            {status === 'error' && <p className="err box" role="alert">{serverMsg}</p>}
          </>}

          <div className="form-actions">
            {step > 0 && <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>Back</button>}
            {step < 3
              ? <button type="button" className="btn btn-green" onClick={next}>Continue</button>
              : <button type="submit" className="btn btn-green" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send my enquiry'}</button>}
          </div>
        </form>
      </div></section>
    </>
  );
}

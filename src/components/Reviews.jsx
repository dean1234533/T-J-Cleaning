import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { reviews as realReviews, demoReviews, showDemoReviews, reviewLinks } from '../content/site.js';

// Layout preview only: /?previewReviews=1 shows clearly-labelled SAMPLE cards. Never shown to normal visitors.
const SAMPLE = [
  { quote: 'Sample text to preview the layout. Real reviews go in site.js.', name: 'Sample name, Leeds', source: 'Sample' },
  { quote: 'Another sample line — this is not a real customer review.', name: 'Sample name, Leeds', source: 'Sample' },
];
const pad = (n) => String(n).padStart(2, '0');
const DELAY = 7000;

export default function Reviews() {
  const [params] = useSearchParams();
  const demo = realReviews.length === 0 && showDemoReviews;
  const base = demo ? demoReviews : realReviews;
  const preview = params.get('previewReviews') === '1' && base.length === 0;
  const list = preview ? SAMPLE : base;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(0);
  const n = list.length;
  const go = (k) => setI(((k % n) + n) % n);

  useEffect(() => {
    if (n < 2 || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), DELAY);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <section className="rv" aria-labelledby="rev-h">
      <div className="wrap rv-grid">
        <Reveal className="rv-side">
          <p className="eyebrow gold">Reviews</p>
          <h2 id="rev-h">{n ? 'Kind words from Leeds homes' : 'Be one of our first reviews'}</h2>
          {preview && <p className="sample-flag">SAMPLE PREVIEW — not real reviews, never shown on the live site.</p>}
          {n > 1 && (
            <div className="rv-ctl">
              <span className="rv-count" aria-hidden="true"><b>{pad(i + 1)}</b> / {pad(n)}</span>
              <div className="rv-btns">
                <button type="button" onClick={() => go(i - 1)} aria-label="Previous review">←</button>
                <button type="button" onClick={() => go(i + 1)} aria-label="Next review">→</button>
              </div>
            </div>
          )}
        </Reveal>

        {n > 0 ? (
          <Reveal delay={120} className="rv-stage" >
            <div className="rv-slider" role="region" aria-roledescription="carousel" aria-label="Customer reviews"
              onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
              onTouchStart={(e) => { touch.current = e.touches[0].clientX; setPaused(true); }}
              onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); setPaused(false); }}>
              <span className="rv-mark" aria-hidden="true">“</span>
              {list.map((r, k) => (
                <figure key={k} className={`rv-item ${k === i ? 'on' : ''}`} aria-hidden={k !== i} aria-label={`Review ${k + 1} of ${n}`}>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption><span className="rv-line" /><strong>{r.name}</strong>{[r.source, r.date].filter(Boolean).length > 0 && <span>{[r.source, r.date].filter(Boolean).join(' · ')}</span>}</figcaption>
                </figure>
              ))}
              {n > 1 && <div className="rv-bar" aria-hidden="true"><i key={`${i}-${paused}`} className={paused ? 'paused' : ''} style={{ animationDuration: `${DELAY}ms` }} /></div>}
            </div>
          </Reveal>
        ) : (
          <Reveal delay={120} className="rv-empty">
            <p>We’re a growing family business, and we’d love to hear how we did. After your clean, we’ll invite you to share your feedback — we only ever publish genuine reviews from real customers.</p>
            <div className="actions">
              <Link to="/quote" className="btn btn-gold">Request a Home Quote</Link>
              {reviewLinks.google && <a className="btn btn-ghost" href={reviewLinks.google} target="_blank" rel="noopener">Leave a Google review</a>}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

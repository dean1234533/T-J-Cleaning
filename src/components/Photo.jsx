import { useEffect, useRef, useState } from 'react';
import { images } from '../content/site.js';

// Renders the real photo if present in /public/images; otherwise an elegant placeholder slot.
// `parallax` (0–0.3): the image drifts slowly against the scroll inside its frame.
export default function Photo({ name, className = '', eager = false, ratio, parallax = 0 }) {
  const img = images[name];
  const [failed, setFailed] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!parallax || failed || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = box.current, im = el.querySelector('img'); if (!im) return;
    let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) tick(); }, { rootMargin: '200px' }); io.observe(el);
    const hero = className.includes('hero-img');
    const tick = () => {
      raf = 0; if (!visible) return;
      const r = el.getBoundingClientRect();
      const off = hero ? scrollY : (r.top + r.height / 2 - innerHeight / 2);
      const max = r.height * 0.06 + 6; // never reveal edges thanks to the scale margin
      const y = Math.max(-max, Math.min(max, hero ? off * parallax : -off * parallax));
      im.style.setProperty('--py', `${y.toFixed(1)}px`);
      im.style.setProperty('--sc', hero ? '1.1' : '1.12');
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [parallax, failed, className]);

  return (
    <div ref={box} className={`photo ${className}`} data-px={parallax ? '' : undefined} style={ratio ? { aspectRatio: ratio } : undefined}>
      {!failed ? (
        <img src={import.meta.env.BASE_URL + img.src.replace(/^\//, '')} alt={img.alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
             fetchpriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} />
      ) : (
        <div className="photo-ph" role="img" aria-label={img.alt}>
          <span>{img.caption}</span>
        </div>
      )}
    </div>
  );
}

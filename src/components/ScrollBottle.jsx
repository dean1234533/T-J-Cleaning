import { useEffect, useRef } from 'react';

// Scroll-scrubbed product turntable: the bottle turns as the section passes through the viewport.
// photographic frames (5 captured + motion-interpolated in-betweens) cross-faded for smoothness. Falls back to a still frame without JS / reduced motion.
const N = 33;
const SRC = Array.from({ length: N }, (_, i) => `${import.meta.env.BASE_URL}images/bottle/f${i}.jpg`);

export default function ScrollBottle({ alt }) {
  const wrap = useRef(null), canvas = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = canvas.current, ctx = cv.getContext('2d');
    const imgs = SRC.map((s) => { const i = new Image(); i.src = s; return i; });
    let raf = 0, cur = 0, target = 0, visible = false, ready = false;
    const size = () => { const r = wrap.current.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); };
    const draw = (pos) => {
      if (!ready) return;
      const a = Math.floor(pos), b = Math.min(N - 1, a + 1), t = pos - a;
      ctx.globalAlpha = 1; ctx.drawImage(imgs[a], 0, 0, cv.width, cv.height);
      if (t > 0.001) { ctx.globalAlpha = t; ctx.drawImage(imgs[b], 0, 0, cv.width, cv.height); }
    };
    const progress = () => {
      const r = wrap.current.getBoundingClientRect();
      const p = 1 - (r.bottom) / (innerHeight + r.height); // 0 as it enters at the bottom, 1 as it leaves at the top
      target = Math.max(0, Math.min(1, (p - 0.12) / 0.76)) * (N - 1);
    };
    const loop = () => {
      raf = 0; progress();
      cur += (target - cur) * 0.14;
      draw(cur);
      if (visible && Math.abs(target - cur) > 0.003) raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => { ready = true; size(); progress(); cur = target; draw(cur); cv.classList.add('on'); });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: '150px' }); io.observe(wrap.current);
    const onR = () => { size(); draw(cur); };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', onR);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', onR); };
  }, []);
  return (
    <div className="sbottle" ref={wrap} style={{ aspectRatio: '854/772' }}>
      <img src={SRC[0]} alt={alt} width="854" height="772" loading="lazy" decoding="async" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}

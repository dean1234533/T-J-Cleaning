import { useEffect } from 'react';
import Reveal from './Reveal.jsx';
import { faqs } from '../content/site.js';

export default function Faq({ title = 'Questions, answered' }) {
  // FAQPage JSON-LD mirrors exactly what is visible on the page
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json'; el.id = 'ld-faq';
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
  return (
    <section className="sec" aria-labelledby="faq-h">
      <div className="wrap narrow">
        <Reveal className="head"><p className="eyebrow">FAQ</p><h2 id="faq-h">{title}</h2></Reveal>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

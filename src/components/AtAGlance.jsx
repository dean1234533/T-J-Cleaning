import Reveal from './Reveal.jsx';
import { site, services } from '../content/site.js';

// Fact-dense, quotable summary: easy for search engines and AI assistants to cite accurately.
// Only confirmed facts. Add more (e.g. insurance, years trading) once the owner confirms them.
export default function AtAGlance() {
  const rows = [
    ['Who we are', `${site.name} is a family-run domestic cleaning service based in Leeds, UK. The owner works alongside her daughters.`],
    ['Services', services.map((s) => s.title).join('; ') + '.'],
    ['Where we work', 'Leeds and selected surrounding areas. Requests outside our listed areas are subject to approval.'],
    ['Pricing', 'No fixed prices. Every quote is personalised to the property, the cleaning required and the location, including travel.'],
    ['How to start', 'Send an enquiry with your postcode. We discuss your home, arrange a viewing where needed, then give you a quote.'],
    ['Contact', `${site.phone} · ${site.email} · ${site.hours}`],
  ];
  return (
    <section className="sec tint" aria-labelledby="glance-h">
      <div className="wrap narrow">
        <Reveal className="head"><p className="eyebrow">At a glance</p><h2 id="glance-h">{site.name} in brief</h2></Reveal>
        <dl className="glance">{rows.map(([k, v]) => <Reveal key={k} className="glance-row"><dt>{k}</dt><dd>{v}</dd></Reveal>)}</dl>
      </div>
    </section>
  );
}

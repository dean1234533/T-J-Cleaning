import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import PageHead from '../components/PageHead.jsx';
import TravelNote from '../components/TravelNote.jsx';
import { useSeo } from '../lib/seo.js';
import { areas } from '../content/site.js';

const groups = [
  ['local', 'Leeds', 'Our core area — we are here regularly.'],
  ['extended', 'Extended Leeds', 'Further across the city, with travel considered in your quote.'],
  ['surrounding', 'Surrounding areas', 'Considered individually, depending on the journey.'],
];

export default function Areas() {
  useSeo({
    title: 'Areas We Cover | Home Cleaning Across Leeds',
    description: 'We clean homes across Leeds and selected surrounding areas. Check whether we cover your area and request a personalised quote.',
    path: '/areas',
  });
  return (
    <>
      <PageHead eyebrow="Areas we cover" title="Cleaning Homes Across Leeds" text="We serve Leeds and selected surrounding areas. If you are just outside the lists below, please ask — we’ll let you know honestly whether we can help." />
      <section className="sec"><div className="wrap split">
        <div className="areas">
          {groups.map(([k, t, d]) => (
            <Reveal key={k} className="area-group">
              <h2 className="h3">{t}</h2><p className="muted">{d}</p>
              <ul className="chips">{areas[k].map((a) => <li key={a}>{a}</li>)}</ul>
            </Reveal>
          ))}
          <TravelNote />
          <p className="note">Requests outside these areas are welcome but are subject to approval.</p>
          <Link to="/quote" className="btn btn-green">Check your postcode &amp; request a quote</Link>
        </div>
        <Reveal delay={150}><Photo name="areas" ratio="4/5" /></Reveal>
      </div></section>
      <Faq />
      <CtaBand />
    </>
  );
}

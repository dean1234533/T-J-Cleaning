import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import PageHead from '../components/PageHead.jsx';
import { useSeo } from '../lib/seo.js';
import { services } from '../content/site.js';

export default function Services() {
  useSeo({
    title: 'Home Cleaning Services Leeds | Regular, Deep & One-Off Cleans',
    description: 'Regular domestic cleaning, deep cleaning, one-off and move-in/move-out cleaning in Leeds, from a friendly family-run team.',
    path: '/services',
  });
  return (
    <>
      <PageHead eyebrow="Our services" title="Home cleaning services in Leeds" text="Four ways we can help — each one planned around your home and delivered personally." />
      <section className="sec">
        <div className="wrap svc-list">
          {services.map((s, i) => (
            <Reveal key={s.slug} className={`svc ${i % 2 ? 'flip' : ''}`} id={s.slug}>
              <Photo name={s.image} ratio="4/3" parallax={0.06} />
              <div>
                <span className="num">0{i + 1}</span>
                <h2 className="h3">{s.title}</h2>
                <p>{s.blurb}</p>
                <ul className="ticks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <Link to={`/quote?service=${s.slug}`} className="btn btn-green">Enquire about this service</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec tint"><div className="wrap narrow"><Reveal>
        <h2>Every Home Is Different. So Is Every Quote.</h2>
        <p>We don’t publish fixed prices because no two homes are the same. After you get in touch we’ll talk through your property and what you need, then give you a personalised quote.</p>
      </Reveal></div></section>
      <Faq />
      <CtaBand />
    </>
  );
}

import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import AtAGlance from '../components/AtAGlance.jsx';
import CtaBand from '../components/CtaBand.jsx';
import PageHead from '../components/PageHead.jsx';
import { useSeo } from '../lib/seo.js';
import { ownerStory, whyUs } from '../content/site.js';

export default function About() {
  useSeo({
    title: 'About Us | Family-Run Cleaners in Leeds',
    description: 'Meet the mother-and-daughters team behind our Leeds domestic cleaning service — personal, careful and professional.',
    path: '/about',
  });
  return (
    <>
      <PageHead eyebrow="About us" title="A Family Business Built on Care" text="A mother and her daughters, working together to look after homes throughout Leeds." />
      <section className="sec"><div className="wrap split">
        <Reveal><Photo name="family" ratio="4/5" /></Reveal>
        <Reveal delay={150}>
          <h2>Cleaning homes, the personal way</h2>
          <p>Our business is run by a mother who cleans alongside her daughters. When you book with us, it is the family themselves who come to your door — people who take pride in the work and in doing it properly.</p>
          <p>We believe a good clean is about attention to detail and respect for your home, delivered with a friendly smile.</p>
        </Reveal>
      </div></section>
      <section className="sec tint"><div className="wrap split">
        <Reveal>
          <p className="eyebrow">From the owner</p>
          <h2>In her own words</h2>
          {ownerStory.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={150}><Photo name="owner" ratio="4/5" /></Reveal>
      </div></section>
      <section className="sec dark"><div className="wrap">
        <Reveal className="head"><h2>What you can expect</h2></Reveal>
        <div className="why">{whyUs.map(([t, d]) => <Reveal key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
      </div></section>
      <AtAGlance />
      <CtaBand />
    </>
  );
}

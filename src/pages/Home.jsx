import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Faq from '../components/Faq.jsx';
import ScrollBottle from '../components/ScrollBottle.jsx';
import Reviews from '../components/Reviews.jsx';
import { useSeo } from '../lib/seo.js';
import { services, whyUs, steps, pricingFactors } from '../content/site.js';

export default function Home() {
  useSeo({
    title: 'Domestic Cleaners Leeds | Family-Run Home Cleaning',
    description: 'Family-run house cleaning in Leeds. Regular, deep, one-off and move-in/move-out home cleaning, personally delivered. Request a personalised quote.',
    path: '/',
  });
  return (
    <>
      <section className="hero">
        <Photo name="hero" eager parallax={0.22} className="hero-img" />
        <div className="hero-shade" />
        <div className="wrap hero-in">
          <p className="eyebrow light">Family-run. Personally delivered. Proudly serving Leeds.</p>
          <h1>A Beautifully Clean Home. <em>A Personal Touch.</em></h1>
          <p className="lead light">Professional home cleaning across Leeds, delivered by a friendly, family-run team. We treat every home with the care and attention it deserves.</p>
          <div className="actions">
            <Link to="/quote" className="btn btn-gold">Request a Home Quote</Link>
            <Link to="/services" className="btn btn-ghost">Discover Our Services</Link>
          </div>
        </div>
      </section>

      <section className="sec intro">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">Our promise</p>
            <h2>More Than Just a Cleaning Service</h2>
            <p>We are a family-run cleaning business. The owner works alongside her daughters, and together they visit homes across Leeds.</p>
            <p>That means you deal directly with the people who clean your home — from your first enquiry to the final tidy-up. No middlemen, no rotating strangers; just a friendly team who care how your home looks and feels.</p>
            <Link to="/about" className="link-arrow">Meet the family</Link>
          </Reveal>
          <Reveal delay={150}><Photo name="intro" ratio="4/5" parallax={0.06} /></Reveal>
        </div>
      </section>

      <section className="sec detail">
        <div className="wrap split">
          <Reveal delay={0} className="detail-media"><ScrollBottle alt="A cream spray bottle with a brushed gold trigger, turning slowly" /></Reveal>
          <Reveal delay={150}>
            <p className="eyebrow">Attention to detail</p>
            <h2>The small things are the ones you notice.</h2>
            <p>They are the ones we notice too. Every home is cleaned with care, from the corners people forget to the finish you see every day.</p>
            <Link to="/services" className="link-arrow">See what we do</Link>
          </Reveal>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <Reveal className="head"><p className="eyebrow">Services</p><h2>Cleaning, tailored to your home</h2></Reveal>
          <div className="svc-list">
            {services.map((s, i) => (
              <Reveal key={s.slug} className={`svc ${i % 2 ? 'flip' : ''}`}>
                <Photo name={s.image} ratio="4/3" parallax={0.06} />
                <div>
                  <span className="num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <Link to={`/quote?service=${s.slug}`} className="link-arrow">Enquire about this service</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <Reveal className="head"><p className="eyebrow gold">Why choose us</p><h2>The Care of a Family. The Standards of a Professional Service.</h2></Reveal>
          <div className="why">
            {whyUs.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="head"><p className="eyebrow">How it works</p><h2>Four simple steps</h2></Reveal>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 90}><span className="step-n">{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <Reveal><Photo name="family" ratio="5/4" parallax={0.06} /></Reveal>
          <Reveal delay={150}>
            <p className="eyebrow">Our story</p>
            <h2>A Family Business Built on Care</h2>
            <p>This is a mother and her daughters, working side by side to look after homes throughout Leeds. It is a service built on trust, good standards and the simple belief that a home deserves to be treated with respect.</p>
            <Link to="/about" className="link-arrow">Read our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal className="price-copy">
            <p className="eyebrow">Pricing</p>
            <h2>Every Home Is Different. So Is Every Quote.</h2>
            <p>We believe in fair, personalised pricing. Before providing a quote, we take the time to understand your home, its size and the cleaning required. This allows us to give you an accurate price with no unnecessary surprises.</p>
            <div className="price-cta"><Link to="/quote" className="btn btn-green">Arrange Your Home Assessment</Link></div>
          </Reveal>
          <Reveal delay={150} className="price-list">
            <p className="eyebrow">Your quote considers</p>
            <ol className="factors">{pricingFactors.map((f, i) => <li key={f}><span className="fn">{String(i + 1).padStart(2, '0')}</span><span className="ft">{f}</span></li>)}</ol>
            <p className="factors-note">A property assessment may be required before a final quotation.</p>
          </Reveal>
        </div>
      </section>

      <Reviews />

      <Faq />

      <CtaBand />
    </>
  );
}

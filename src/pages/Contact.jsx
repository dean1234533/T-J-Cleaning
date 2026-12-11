import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import Reveal from '../components/Reveal.jsx';
import { useSeo } from '../lib/seo.js';
import { site } from '../content/site.js';

export default function Contact() {
  useSeo({ title: 'Contact | Domestic Cleaners Leeds', description: 'Get in touch with our family-run Leeds cleaning team by phone, email or WhatsApp, or request a personalised quote online.', path: '/contact' });
  const tel = site.phoneHref ? `tel:+${site.phoneHref.replace(/^\+/, '')}` : null;
  const wa = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hello, I would like to ask about home cleaning in Leeds.')}` : null;
  return (
    <>
      <PageHead eyebrow="Contact" title="Let’s talk about your home" text="Call, message or send an enquiry — whichever suits you." />
      <section className="sec"><div className="wrap split">
        <Reveal className="contact-list">
          <div><h3>Telephone</h3><p>{tel ? <a href={tel}>{site.phone}</a> : site.phone}</p></div>
          <div><h3>Email</h3><p>{site.emailHref ? <a href={`mailto:${site.emailHref}`}>{site.email}</a> : site.email}</p></div>
          <div><h3>WhatsApp</h3><p>{wa ? <a href={wa} target="_blank" rel="noopener">Message us on WhatsApp</a> : '[WhatsApp number — add in site.js]'}</p></div>
          <div><h3>Service area</h3><p>Leeds and selected surrounding areas. <Link to="/areas" className="inline">See areas</Link></p></div>
          <div><h3>Hours</h3><p>{site.hours}</p></div>
        </Reveal>
        <Reveal delay={150} className="contact-cta">
          <h2>Prefer to send an enquiry?</h2>
          <p>Our short enquiry form takes a couple of minutes. Submitting it does not confirm a booking or a price — we’ll be in touch to discuss your home first.</p>
          <Link to="/quote" className="btn btn-green">Request a Home Quote</Link>
        </Reveal>
      </div></section>
    </>
  );
}

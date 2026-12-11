import PageHead from '../components/PageHead.jsx';
import { useSeo } from '../lib/seo.js';
import { site } from '../content/site.js';

export default function Privacy() {
  useSeo({ title: 'Privacy Policy', description: 'How we collect and use the information you give us when you make a cleaning enquiry.', path: '/privacy' });
  return (
    <>
      <PageHead eyebrow="Legal" title="Privacy Policy" text="Last updated: 11 December 2026. Template wording — please have it reviewed before launch." />
      <section className="sec"><div className="wrap narrow prose">
        <h2 className="h3">Who we are</h2>
        <p>{site.name} is a family-run domestic cleaning business serving Leeds. Contact: {site.email}.</p>
        <h2 className="h3">What we collect</h2>
        <p>When you submit an enquiry we collect your name, email, phone number, property postcode and details, cleaning requirements, preferred days, any notes you add, and any photographs you choose to upload.</p>
        <h2 className="h3">How we use it</h2>
        <p>We use this information only to respond to your enquiry, assess your property, prepare a personalised quote (including travel to your location) and arrange cleaning. We do not sell your data or use it for unrelated marketing.</p>
        <h2 className="h3">Your postcode</h2>
        <p>We use your postcode to work out roughly where you are, so we can consider travel in your quote. Your postcode may be checked with a postcode lookup service for that purpose.</p>
        <h2 className="h3">Legal basis &amp; retention</h2>
        <p>We process your data to take steps at your request before entering into a contract (UK GDPR Art. 6(1)(b)). We keep enquiries for 12 months unless you become a customer.</p>
        <h2 className="h3">Your rights</h2>
        <p>You can ask to see, correct or delete your data at any time by contacting us. You may also complain to the Information Commissioner’s Office (ico.org.uk).</p>
        <h2 className="h3">Cookies &amp; spam protection</h2>
        <p>This site does not use advertising or tracking cookies. Our enquiry form may use Cloudflare Turnstile to prevent spam.</p>
      </div></section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../content/site.js';
// Mobile-only bottom action bar: call / WhatsApp / quote
export default function StickyBar() {
  const tel = site.phoneHref ? `tel:+${site.phoneHref.replace(/^\+/, '')}` : '/contact';
  const wa = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hello, I would like to ask about home cleaning in Leeds.')}` : '/contact';
  return (
    <div className="sticky" role="region" aria-label="Quick contact">
      <a href={tel}>Call</a>
      <a href={wa} {...(site.whatsappNumber ? { target: '_blank', rel: 'noopener' } : {})}>WhatsApp</a>
      <Link to="/quote" className="primary">Get a Quote</Link>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../content/site.js';
export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <p className="brand-name">{site.name}</p>
          <p className="muted-l">Family-run. Personally delivered. Proudly serving Leeds.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/services">Our Services</Link><Link to="/about">About Us</Link>
          <Link to="/areas">Areas We Cover</Link><Link to="/quote">Request a Quote</Link>
          <Link to="/contact">Contact</Link><Link to="/privacy">Privacy Policy</Link>
        </nav>
        <div>
          <p>{site.phoneHref ? <a href={`tel:+${site.phoneHref.replace(/^\+/, '')}`}>{site.phone}</a> : site.phone}</p>
          <p>{site.emailHref ? <a href={`mailto:${site.emailHref}`}>{site.email}</a> : site.email}</p>
          <p className="muted-l">{site.hours}</p>
        </div>
      </div>
      <div className="wrap ftr-base">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  );
}

import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../content/site.js';

const links = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/areas', 'Areas We Cover'], ['/contact', 'Contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.classList.toggle('lock', open); }, [open]);
  const overHero = pathname === '/' && !solid && !open;
  return (
    <header className={`hdr ${overHero ? 'over' : 'solid'}`}>
      <div className="wrap hdr-in">
        <Link to="/" className="brand" aria-label={`${site.name} – home`}>
          <span className="brand-name">{site.name}</span>
          <span className="brand-tag">{site.tagline}</span>
        </Link>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <Link to="/quote" className="btn btn-gold nav-cta">Request a Quote</Link>
        </nav>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

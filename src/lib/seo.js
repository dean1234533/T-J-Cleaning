import { useEffect } from 'react';
import { site, services, areas } from '../content/site.js';

const confirmed = (v) => v && !/[\[\]]/.test(v);

export function useSeo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    document.title = title;
    const set = (sel, attr, val, create) => {
      let el = document.head.querySelector(sel);
      if (!el) { el = document.createElement(create.tag); Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el); }
      el.setAttribute(attr, val);
    };
    const url = site.domain + path;
    set('meta[name="description"]', 'content', description, { tag: 'meta', attrs: { name: 'description' } });
    set('meta[property="og:title"]', 'content', title, { tag: 'meta', attrs: { property: 'og:title' } });
    set('meta[property="og:description"]', 'content', description, { tag: 'meta', attrs: { property: 'og:description' } });
    set('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } });
    set('meta[property="og:type"]', 'content', 'website', { tag: 'meta', attrs: { property: 'og:type' } });
    set('meta[property="og:locale"]', 'content', 'en_GB', { tag: 'meta', attrs: { property: 'og:locale' } });
    set('meta[name="robots"]', 'content', noindex ? 'noindex,nofollow' : 'index,follow', { tag: 'meta', attrs: { name: 'robots' } });
    set('meta[name="geo.region"]', 'content', 'GB-ENG', { tag: 'meta', attrs: { name: 'geo.region' } });
    set('meta[name="geo.placename"]', 'content', 'Leeds', { tag: 'meta', attrs: { name: 'geo.placename' } });
    set('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });
  }, [title, description, path, noindex]);
}

// LocalBusiness JSON-LD from CONFIRMED details only (no address, no ratings).
export function LocalBusinessJsonLd() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'HouseCleaningService',
      areaServed: [{ '@type': 'City', name: 'Leeds', containedInPlace: { '@type': 'AdministrativeArea', name: 'West Yorkshire' } },
        ...Object.values(areas).flat().filter(confirmed).map((n) => ({ '@type': 'Place', name: n }))],
      address: { '@type': 'PostalAddress', addressLocality: 'Leeds', addressRegion: 'West Yorkshire', addressCountry: 'GB' }, // town only — never a street address
      url: site.domain,
      description: 'Family-run domestic cleaning service in Leeds: regular, deep, one-off and move-in/move-out home cleaning. Personalised quotes — no fixed prices.',
      knowsAbout: ['Domestic cleaning', 'House cleaning', 'Deep cleaning', 'Move-in and move-out cleaning'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Cleaning services',
        itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.blurb } })) },
    };
    if (confirmed(site.name)) data.name = site.name;
    if (site.phoneHref) data.telephone = '+' + site.phoneHref.replace(/^\+/, '');
    if (site.emailHref) data.email = site.emailHref;
    let el = document.getElementById('ld-localbusiness');
    if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld-localbusiness'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
  }, []);
  return null;
}
export { confirmed };

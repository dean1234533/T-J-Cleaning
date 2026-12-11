// ─────────────────────────────────────────────────────────────
//  EDIT ME — all public-facing content lives in this one file.
//  Anything in [square brackets] is a placeholder to replace.
//  Do not add facts (years, insurance, reviews) until confirmed.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'T & J Cleaning',
  tagline: 'Family-run home cleaning · Leeds',
  domain: 'https://t-and-j-cleaning.pages.dev', // used for canonical/OG/structured data
  phone: '0113 496 0123',            // MADE-UP demo number (Ofcom drama range) — replace
  phoneHref: '441134960123',
  email: 'hello@tandjcleaning.example', // MADE-UP demo address — replace
  emailHref: 'hello@tandjcleaning.example',
  whatsappNumber: '447700900123',      // MADE-UP demo number (Ofcom drama range) — replace
  hours: 'Mon–Fri, 8am–6pm', // MADE-UP — replace
  // Structured data is only emitted for fields you have confirmed (non-empty, no brackets).
  // NEVER put a home address here.
};

// Set to a real image filename inside /public/images to replace a placeholder.
// Recommended: warm, natural, real photography. Landscape for hero & services.
export const images = {
  hero:     { src: '/images/hero.jpg',     alt: 'A bright, calm living room in a freshly cleaned Leeds home', caption: 'Hero · bright living room, soft natural light' },
  intro:    { src: '/images/intro.jpg',    alt: 'Fresh linen and flowers in a tidy bedroom', caption: 'Detail · fresh linen, flowers' },
  regular:  { src: '/images/regular.jpg',  alt: 'A tidy, welcoming family kitchen', caption: 'Regular · lived-in kitchen, tidy' },
  deep:     { src: '/images/deep.jpg',     alt: 'A spotless bathroom with gleaming taps and tiles', caption: 'Deep · spotless bathroom' },
  oneoff:   { src: '/images/oneoff.jpg',   alt: 'A freshly cleaned living room ready for guests', caption: 'One-off · ready for guests' },
  move:     { src: '/images/move.jpg',     alt: 'An empty, freshly cleaned room ready to move into', caption: 'Move · empty bright room' },
  family:   { src: '/images/family.jpg',   alt: 'Three smiling women together in a warm family kitchen', caption: 'Owner & daughters — add your own photo' },
  detail:   { src: '/images/detail.jpg',   alt: 'A bright, spotless kitchen with white cabinets, brass handles and a polished floor', caption: 'Detail · gleaming kitchen' },
  owner:    { src: '/images/owner.jpg',    alt: 'The business owner', caption: 'Owner portrait' },
  areas:    { src: '/images/areas.jpg',    alt: 'A Leeds street on a bright day', caption: 'Leeds streets' },
};

export const services = [
  {
    slug: 'regular',
    title: 'Regular Home Cleaning',
    blurb: 'A dependable rhythm of care that keeps your home feeling fresh, week after week.',
    points: ['Weekly cleaning', 'Fortnightly cleaning', 'General household upkeep'],
    image: 'regular',
  },
  {
    slug: 'deep',
    title: 'Deep Cleaning',
    blurb: 'An unhurried, detailed clean for the places that everyday cleaning rarely reaches.',
    points: ['Detailed kitchen cleaning', 'Bathroom deep cleaning', 'Hard-to-reach areas', 'Close attention to surfaces and fixtures'],
    image: 'deep',
  },
  {
    slug: 'one-off',
    title: 'One-Off Cleaning',
    blurb: 'A single visit when you need it — a seasonal refresh or a home ready for visitors.',
    points: ['Occasional home cleaning', 'Seasonal cleaning', 'Preparing a home for visitors'],
    image: 'oneoff',
  },
  {
    slug: 'move',
    title: 'Move-In / Move-Out Cleaning',
    blurb: 'A thorough clean on either side of a move, so a property starts — or ends — well.',
    points: ['Cleaning before moving in', 'Cleaning after moving out', 'Detailed property preparation'],
    image: 'move',
  },
];

// Public list of areas (shown on the site). Edit freely.
// The private travel pricing/zone settings live in functions/_travel.config.js
export const areas = {
  local: ['[Local area 1]', '[Local area 2]', '[Local area 3]', '[Local area 4]'],
  extended: ['[Extended area 1]', '[Extended area 2]', '[Extended area 3]'],
  surrounding: ['[Surrounding town 1]', '[Surrounding town 2]'],
};

export const pricingFactors = [
  'Property size',
  'Number of bedrooms',
  'Number of bathrooms',
  'Type of cleaning required',
  'General condition of the property',
  'Frequency of cleaning',
  'Location and travel requirements',
];

export const whyUs = [
  ['A personal, family-run approach', 'You deal with the people who actually clean your home — not a call centre.'],
  ['Direct communication', 'One friendly point of contact, from first enquiry to finished clean.'],
  ['Attention to detail', 'The small things are the ones you notice. They are the ones we notice too.'],
  ['Cleaning tailored to each home', 'No generic checklist. We clean around how you live.'],
  ['Honest, personalised quotations', 'A fair price based on your home, with no unnecessary surprises.'],
  ['A friendly, respectful service', 'We treat your home as we would want ours to be treated.'],
];

export const steps = [
  ['Tell Us About Your Home', 'Complete the enquiry form.'],
  ['We Assess Your Requirements', 'We discuss the property and arrange a viewing where needed.'],
  ['Receive Your Personalised Quote', 'Your price is based on the property, cleaning requirements and location.'],
  ['Enjoy Your Clean Home', 'Arrange a suitable cleaning date.'],
];

export const ownerStory = [
  '[Owner: add a few sentences about yourself here — why you started, what you love about the work, what customers can expect when you and your daughters arrive.]',
];

// ── REVIEWS ── add ONLY genuine reviews from real customers, with their permission.
// Never invent or edit reviews — that is illegal under UK consumer law (CMA/DMCC Act).
// Example: { quote: 'Exact words from the customer.', name: 'First name, Area', source: 'Google', date: 'March 2027' }
export const reviews = [];
export const reviewLinks = { google: '' }; // optional: your Google review link, e.g. 'https://g.page/r/…/review'

// ── DEMO REVIEWS (made up, for design preview only) ──
// While showDemoReviews is true these made-up reviews appear on the home page.
// Before launch: set showDemoReviews = false and add real reviews to `reviews` above.
export const showDemoReviews = true;
export const demoReviews = [
  { quote: 'Our kitchen and bathrooms have never looked so good. Friendly, careful and always on time.', name: 'Sarah, Headingley' },
  { quote: 'It makes such a difference dealing with the same lovely people each visit. The house feels fresh all week.', name: 'Helen, Roundhay' },
  { quote: 'They did a thorough deep clean before we moved in. Honest quote, no surprises.', name: 'Mark, Chapel Allerton' },
];

// ── FAQ (also feeds FAQPage structured data for search & AI answer engines) ──
// Only state facts the business has confirmed. Keep each answer short and direct (1–3 sentences).
export const faqs = [
  { q: 'Do you offer domestic cleaning in Leeds?', a: 'Yes. We are a family-run domestic cleaning service based in Leeds, offering regular, deep, one-off and move-in/move-out cleaning for homes in Leeds and selected surrounding areas.' },
  { q: 'How much does home cleaning cost?', a: 'We do not have fixed prices because every home is different. Your quote is personalised and based on property size, bedrooms and bathrooms, type of cleaning, condition, frequency and location. A property assessment may be needed before a final quote.' },
  { q: 'How do I get a quote?', a: 'Complete our short enquiry form with your postcode and a few details about your home. We will get in touch to discuss your requirements and, where needed, arrange a viewing before giving you a personalised price.' },
  { q: 'Who will clean my home?', a: 'The owner works alongside her daughters, so you deal directly with the people who clean your home.' },
  { q: 'What types of cleaning do you offer?', a: 'Regular home cleaning (weekly or fortnightly), deep cleaning, one-off cleaning, and move-in / move-out cleaning.' },
  { q: 'Which areas do you cover?', a: 'We serve Leeds and selected surrounding areas. Travel is considered as part of your personalised quote. If you are outside our listed areas, get in touch and we will let you know whether we can help.' },
  { q: 'Does sending an enquiry confirm a booking?', a: 'No. Sending an enquiry does not confirm a booking or a price. We will discuss your home with you first and agree the next steps together.' },
  { q: 'How can I contact you?', a: `You can call ${site.phone}, email ${site.email}, message us on WhatsApp, or use the online enquiry form. ${site.hours}.` },
];

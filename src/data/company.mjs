// Central company config. Change these values and rebuild to re-skin the whole site.
export const company = {
  name: 'Ironside Excavation & Site Work',
  short: 'Ironside',
  legal: 'Ironside Excavation & Site Work, LLC',
  tagline: 'Groundwork you can build on.',
  founded: 2006,
  founder: 'Dale Harmon',
  phone: '(615) 555-0148',
  phoneHref: 'tel:+16155550148',
  emergency: '(615) 555-0199',
  emergencyHref: 'tel:+16155550199',
  email: 'estimates@ironside-excavation.example',
  address: { street: '2200 Cedar Ridge Pkwy', city: 'Mt. Juliet', state: 'TN', zip: '37122' },
  geo: { lat: 36.2001, lng: -86.5186 },
  region: 'Middle Tennessee',
  counties: ['Davidson', 'Wilson', 'Rutherford', 'Sumner', 'Williamson', 'Maury', 'Smith', 'Trousdale'],
  hours: [
    { d: 'Mon – Fri', h: '6:30 am – 6:00 pm' },
    { d: 'Saturday', h: '7:00 am – 12:00 pm' },
    { d: 'Emergency', h: '24 / 7 / 365' },
  ],
  rating: { avg: 4.9, count: 312, dist: [289, 17, 4, 1, 1] },
  stats: [
    { n: 2400, suffix: '+', label: 'Projects completed' },
    { n: 20, suffix: '', label: 'Years in business' },
    { n: 42, suffix: '', label: 'Machines we own' },
    { n: 1412, suffix: '', label: 'Days without a lost-time injury' },
  ],
  social: [
    { name: 'Facebook', icon: 'facebook', href: '#' },
    { name: 'Instagram', icon: 'instagram', href: '#' },
    { name: 'YouTube', icon: 'youtube', href: '#' },
  ],
  // Build-time settings. Override with env vars, e.g. SITE_URL=https://example.com NOINDEX=1 TARGET=web node build.mjs
  siteUrl: (process.env.SITE_URL ?? 'https://ironside-excavation.example').replace(/\/+$/, ''),
  noindex: process.env.NOINDEX === '1',   // keep a demo out of search engines
  target: process.env.TARGET || 'artifact', // 'web' drops Claude-artifact-only tags
  // Shown as a slim, dismissible notice on every page. Set to '' to remove.
  demoNotice: 'Concept website — Ironside is a fictional company. All names, reviews and project details are sample content. Photos via Unsplash.',
  demoNoticeShort: 'Concept site: Ironside is fictional and all content is sample.',
};

// Towns placed on the service-area radar (lat/lng are approximate town centers).
export const towns = [
  { n: 'Nashville', lat: 36.162, lng: -86.781, big: true },
  { n: 'Lebanon', lat: 36.208, lng: -86.291, big: true },
  { n: 'Murfreesboro', lat: 35.846, lng: -86.390, big: true },
  { n: 'Franklin', lat: 35.925, lng: -86.869, big: true },
  { n: 'Gallatin', lat: 36.388, lng: -86.447 },
  { n: 'Hendersonville', lat: 36.305, lng: -86.620 },
  { n: 'Smyrna', lat: 35.983, lng: -86.519 },
  { n: 'Brentwood', lat: 36.033, lng: -86.783 },
  { n: 'Spring Hill', lat: 35.751, lng: -86.930 },
  { n: 'Watertown', lat: 36.100, lng: -86.131 },
  { n: 'Carthage', lat: 36.252, lng: -85.951 },
  { n: 'Goodlettsville', lat: 36.323, lng: -86.713 },
  { n: 'La Vergne', lat: 36.016, lng: -86.582 },
  { n: 'Columbia', lat: 35.615, lng: -87.035 },
  { n: 'Springfield', lat: 36.509, lng: -86.885 },
  { n: 'Hartsville', lat: 36.391, lng: -86.168 },
];

export const nav = [
  { label: 'Services', href: 'services.html', mega: true },
  { label: 'Projects', href: 'projects.html' },
  { label: 'Reviews', href: 'reviews.html' },
  { label: 'About', href: 'about.html' },
  { label: 'Calculator', href: 'calculator.html' },
];

export const homeFaqs = [
  { q: 'How fast can you give me a price?', a: 'Most residential bids are delivered within 48 hours of the site visit. Commercial bids from plans typically take 3–5 business days. Every bid is fixed-price and line-itemed, so you can see exactly what you are paying for.' },
  { q: 'Do you handle permits and 811 locates?', a: 'Yes. We call Tennessee 811 on every job and wait for all utilities to be marked before a bucket hits the ground. We also pull or coordinate grading, septic, demolition and right-of-way permits so you do not have to chase paperwork.' },
  { q: 'Are you licensed and insured?', a: 'Ironside is a licensed Tennessee contractor carrying $5M in general liability, full workers’ compensation and commercial auto coverage. Certificates of insurance are emailed to builders and owners on request — usually same day.' },
  { q: 'What areas do you serve?', a: 'We work across Middle Tennessee from our yard in Mt. Juliet: Davidson, Wilson, Rutherford, Sumner, Williamson, Maury, Smith and Trousdale counties. Larger commercial projects can go farther — just ask.' },
  { q: 'What happens if you hit rock?', a: 'In Middle Tennessee, it is a matter of when, not if. Our excavators carry hydraulic hammers and our bids spell out rock pricing up front, so a limestone shelf never turns into a surprise invoice.' },
  { q: 'Do you work with my builder or engineer?', a: 'Every day. We build from stamped grading and utility plans, load CAD files directly into our GPS machine control, and keep your GC updated with daily photo reports.' },
];

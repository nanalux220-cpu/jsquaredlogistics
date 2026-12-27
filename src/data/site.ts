// All the words, links and images on the site live here, so content can change without touching layout code.

export const site = {
  name: 'Jsquaredlogistics',
  short: 'J Squared',
  tagline: 'Graphic design studio, Leeds',
  logo: '/media/logo.png',
  heroImage: '/media/hero-mobile.webp',
};

export const hero = {
  title: 'Design that makes your brand impossible to ignore',
  text: 'Brand identity, print, digital and packaging design from a Leeds studio that cares about every detail, for clients in Leeds and worldwide.',
};

export const contact = {
  addressLines: ['83 Roseville Road', 'Leeds (Safestore)', 'LS8 5DT'],
  phone: '+44 7427 259935',
  phoneHref: '+447427259935',
  email: 'admin@jsquaredlogistics.co.uk',
  mapEmbed: 'https://www.google.com/maps?q=83%20Roseville%20Road%2C%20Leeds%20LS8%205DT%2C%20United%20Kingdom&z=15&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=83%20Roseville%20Road%2C%20Leeds%20LS8%205DT%2C%20United%20Kingdom',
};

// Paste the studio's real profile links here. A button only shows once its link is filled in.
const allSocials = [
  { label: 'Facebook', icon: 'facebook', href: '' },
  { label: 'Instagram', icon: 'instagram', href: '' },
  { label: 'X (Twitter)', icon: 'twitter', href: '' },
  { label: 'YouTube', icon: 'youtube', href: '' },
] as const;
export const socials = allSocials.filter((s) => s.href);

export const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export type ServiceIcon = 'brand' | 'print' | 'digital' | 'info' | 'uiux' | 'pack';

export const services: {
  title: string; icon: ServiceIcon; text: string; img: string; alt: string; items: string[];
}[] = [
  {
    title: 'Brand Identity',
    icon: 'brand',
    text: 'The whole look of your business, drawn once and used consistently everywhere, so every touchpoint sounds like the same voice.',
    img: '/media/services/brand.webp',
    alt: 'Brand identity kit with letterhead, business cards and brand guidelines',
    items: ['Logo design', 'Typography and colour', 'Brand guidelines'],
  },
  {
    title: 'Print Design',
    icon: 'print',
    text: 'Brochures, flyers and business cards prepared properly for press: the right stock, the right bleed, and proofs you can sign off with confidence.',
    img: '/media/services/print.webp',
    alt: 'Printed brochure spread, business cards and flyer',
    items: ['Brochures and flyers', 'Business cards', 'Print-ready files'],
  },
  {
    title: 'Digital Design',
    icon: 'digital',
    text: 'Visuals for websites, social media and online ads, sized for every placement and ready to hand straight to your marketing team.',
    img: '/media/services/digital.webp',
    alt: 'Social media campaign and website screens',
    items: ['Social media graphics', 'Email templates', 'Online ads'],
  },
  {
    title: 'Infographics',
    icon: 'info',
    text: 'Complex numbers turned into graphics people actually read, with clear hierarchy, honest charts and a story that carries.',
    img: '/media/services/infographics.webp',
    alt: 'Infographic poster with charts and icons',
    items: ['Reports and data', 'Charts and icons', 'Presentation visuals'],
  },
  {
    title: 'UI/UX Design',
    icon: 'uiux',
    text: 'Websites and app screens designed journey first: wireframes, flows and a clickable prototype agreed before any code is written.',
    img: '/media/services/uiux.webp',
    alt: 'Mobile app flow and dashboard screens',
    items: ['Wireframes and flows', 'Clickable prototypes', 'Interface design'],
  },
  {
    title: 'Packaging Design',
    icon: 'pack',
    text: 'Labels, cartons and sleeves that work on the shelf and in the hand, with dielines and print files that match the mock-up.',
    img: '/media/services/packaging.webp',
    alt: 'Printed cartons and label mock-ups',
    items: ['Labels and cartons', 'Dielines and mock-ups', 'Shelf-ready artwork'],
  },
];

// Captions for the image gallery ("Featured work").
export const work = [
  { title: 'Brand identity kit', tag: 'Brand Identity', img: '/media/services/brand.webp', alt: services[0].alt },
  { title: 'Brochure and stationery', tag: 'Print Design', img: '/media/services/print.webp', alt: services[1].alt },
  { title: 'Campaign for web and social', tag: 'Digital Design', img: '/media/services/digital.webp', alt: services[2].alt },
  { title: 'Report infographic poster', tag: 'Infographics', img: '/media/services/infographics.webp', alt: services[3].alt },
  { title: 'App and dashboard screens', tag: 'UI/UX Design', img: '/media/services/uiux.webp', alt: services[4].alt },
  { title: 'Cartons and labels', tag: 'Packaging Design', img: '/media/services/packaging.webp', alt: services[5].alt },
];

export const processSteps = [
  { n: '01', title: 'Brief', text: 'A short call or email about your brand, audience and deadline. We agree scope, budget and timing before anything is drawn.', result: 'Clear scope and quote' },
  { n: '02', title: 'Concepts', text: 'Moodboards, sketches and type ideas. You see two or three directions and we talk through what each is trying to say.', result: '2 to 3 creative directions' },
  { n: '03', title: 'Design', text: 'The chosen direction is built out properly across every social, digital and print format you need.', result: 'Every format you need' },
  { n: '04', title: 'Proof & handover', text: 'Proofs are signed off, then print-ready and digital files arrive with a short brand guide to keep things consistent.', result: 'Final files and brand guide' },
];

export const stats = [
  { value: '6', label: 'Design services under one roof' },
  { value: '4', label: 'Clear steps from brief to handover' },
  { value: '1 day', label: 'Typical reply to new enquiries' },
  { value: '20 mi', label: 'In-person radius around Leeds' },
];

export const about = {
  eyebrow: 'Welcome to J Squared',
  title: 'A Leeds studio for everyday business design',
  subtitle: 'Designs that inspire, communicate and drive results.',
  body: [
    'We are a Leeds-based creative studio specialising in graphic design for everyday life and business. Known for creativity and attention to detail, we make designs that inspire, communicate and drive results.',
    'We meet local clients in person and work online with clients worldwide, so collaboration stays easy wherever you are.',
  ],
  operatingArea:
    'We currently operate in the Leeds area. Businesses outside a 20 mile radius may need to cover travel costs for in-person work. Get in touch for details.',
};

// "Why choose us" points, all drawn from how the studio already works.
export const reasons = [
  { icon: 'pin', title: 'Local and in person', text: 'We meet clients face to face across Leeds and within 20 miles.' },
  { icon: 'globe', title: 'Worldwide online', text: 'Calls, proofs and handover work just as smoothly wherever you are.' },
  { icon: 'clock', title: 'Quick replies', text: 'New enquiries usually hear back within one working day.' },
  { icon: 'file', title: 'Print-ready files', text: 'Every format you need, checked and ready for press or screen.' },
] as const;

export const serviceOptions = [...services.map((s) => s.title), 'Not sure yet'];

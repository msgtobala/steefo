export const homeStrings = {
  hero: {
    titleLine1: 'Engineering the backbone',
    titleLine2: 'of modern steel.',
    /** Follow the title, one after the other, as the film plays on. */
    followUps: [
      ['through every', 'mill we build.'],
      ['Precision manufacturing', 'that powers nations.'],
    ],
    mediaAriaLabel: 'Steefo manufacturing facility',
  },
  mission: {
    eyebrow: 'SINCE 1982',
    titleBefore: 'Beyond equipment.',
    titleHighlight1: 'Engineering',
    titleHighlight2: 'steel',
    titleAfter: ' for generations.',
    body: 'Government-recognized Star Export House. ISO 9001 certified. NSIC-CRISIL 1A rated.',
    aboutCta: 'About Steefo',
    contactCta: 'Contact Us',
  },
  stats: {
    ariaLabel: 'Steefo by the numbers',
    items: [
      { value: '45+', label: 'YEARS OF LEGACY' },
      { value: '20+', label: 'COUNTRIES SERVED' },
      { value: '50M', label: 'TONS PRODUCED ANNUALLY' },
      { value: 'ISO', label: '9001 • STAR EXPORT' },
    ],
  },
  deliver: {
    eyebrow: 'WHAT WE DELIVER',
    mediaAriaLabel: 'Delivery capability visual',
  },
  brand: {
    lead: 'That’s',
    titleLine1: 'Steefo',
    titleLine2: 'Engineering.',
  },
  projects: {
    eyebrow: 'OUR PROJECTS',
    titleBefore: 'Core ',
    titleHighlight: 'Project ',
    titleAfter: 'Line',
    body: 'Explore plants delivered across 15+ countries — turnkey rolling mills, furnaces, and casting lines engineered for reliable, round-the-clock production.',
    viewAll: 'View All',
    knowMore: 'Know More',
    prevAriaLabel: 'Previous projects',
    nextAriaLabel: 'Next projects',
    mediaAriaLabel: 'Project image placeholder',
  },
  products: {
    eyebrow: 'OUR PRODUCTS',
    titleBefore: 'Core ',
    titleHighlight: 'Product ',
    titleAfter: 'Line',
    body: 'Explore rolling mills, furnaces, and casting systems engineered for reliable, high-throughput steel production.',
    viewAll: 'View All',
    knowMore: 'Know More',
    prevAriaLabel: 'Previous products',
    nextAriaLabel: 'Next products',
    mediaAriaLabel: 'Product image placeholder',
  },
  partners: {
    eyebrow: 'ABOUT OUR GLOBAL IMPACT',
    titleBefore: 'Trusted by steel manufacturers',
    titleHighlight: 'across 4 continents.',
  },
  presence: {
    eyebrow: 'GLOBAL PRESENCE',
    titleLine1: 'From India',
    titleHighlight: 'to the world.',
    mapAriaLabel: 'World map of Steefo market presence',
  },
  insights: {
    eyebrow: 'FROM THE FLOOR',
    titleBefore: 'Insights from the',
    titleHighlight: 'rolling mill industry.',
    viewAll: 'View All',
    prevAriaLabel: 'Previous insights',
    nextAriaLabel: 'Next insights',
  },
  testimonials: {
    eyebrow: 'CLIENT TESTIMONIALS',
    title: 'What Our Clients Say',
    body: 'Trusted by leading steel manufacturers across the globe for over four decades.',
  },
} as const

export type HomeStrings = typeof homeStrings

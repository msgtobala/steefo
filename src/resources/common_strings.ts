/**
 * Shared UI copy — header, footer, CTAs, a11y labels.
 * Page-specific copy lives in `*_strings.ts`.
 */
export const commonStrings = {
  brand: {
    logoAlt: 'Steefo Engineering Corporation — Shaping the future of steel',
    logoAltShort: 'Steefo Engineering Corporation',
    homeAriaLabel: 'Steefo home',
  },

  nav: {
    mainAriaLabel: 'Main',
    aboutUs: 'About us',
    productsAndSolutions: 'Products & Solutions',
    projects: 'Projects',
    insights: 'Insights',
    career: 'Career',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  /** Panel under “About us” in the desktop header. */
  aboutMenu: {
    title: 'About Us',
    body: 'India’s premier steel plant equipment manufacturer since 1982. A Government-recognized Star Export House.',
    learnMore: 'Learn More',
    whoWeAre: 'Who we are',
    ourReach: 'Our reach',
    links: {
      company: { title: 'Company Overview', body: 'Our story and mission' },
      leadership: { title: 'Our Leadership', body: 'Meet the team' },
      facilities: {
        title: 'Our Facilities',
        body: '25,000 sqm manufacturing campus',
      },
      certifications: {
        title: 'Certifications',
        body: 'ISO 9001 & quality standards',
      },
      globalClients: { title: 'Global Clients', body: '50+ countries served' },
      caseStudies: {
        title: 'Case Studies',
        body: 'Real-world success stories',
      },
    },
    joinTitle: 'Join our team',
    joinBody:
      'Work with world-class engineers on cutting-edge steel plant projects across the globe.',
    viewOpenings: 'View Openings',
  },

  cta: {
    letsTalk: 'Let’s talk',
    letsTalkAriaLabel: "Let's talk",
    getAQuote: 'GET A QUOTE',
  },

  /** Shared mid-page “Ready to Build” banner — Insights / Projects */
  subscribe: {
    titleBefore: 'Ready to Build ',
    titleHighlight: 'Your Steel Plant?',
    body: "Partner with India's most trusted heavy machinery manufacturer.",
    emailPlaceholder: 'Your Email Address',
    submit: 'Submit',
    mailSubject: 'Steel plant inquiry',
    bannerAriaLabel: 'Steel plant worker at machinery',
  },

  footer: {
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    copyright: 'All Rights reserved by Steefo',
    primaryNavAriaLabel: 'Footer',
    legalNavAriaLabel: 'Legal',
    facebookAriaLabel: 'Facebook',
    instagramAriaLabel: 'Instagram',
    whatsappAriaLabel: 'Chat on WhatsApp',
    whatsappMessage:
      'Hello Steefo Team\n\nWe would like to know more about your products and services.\n\nLooking forward to your response.\n\nThank you',
    headline: {
      before: 'Your ',
      highlight: 'next steel',
      after: 'plant starts today.',
    },
    primaryLinks: {
      home: 'Home',
      aboutUs: 'About us',
      products: 'Products',
      blog: 'Blog',
      contactUs: 'Contact Us',
    },
    secondaryLinks: {
      career: 'Career',
      terms: 'Terms',
      privacy: 'Privacy Policy',
      disclaimer: 'Disclaimer',
    },
  },
} as const

export type CommonStrings = typeof commonStrings

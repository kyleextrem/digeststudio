/**
 * Single source of truth for shared Digest Studio business information.
 * Prefer importing from here over hardcoding facts across pages.
 */

export const SITE_URL = 'https://www.digeststudio.com.au';
export const SITE_HOST = 'www.digeststudio.com.au';
export const SITE_NAME = 'Digest Studio';
export const LEGAL_PARENT_NAME = 'Digest Media';

export const BUSINESS = {
  name: SITE_NAME,
  legalName: SITE_NAME,
  parentName: LEGAL_PARENT_NAME,
  description:
    'Digest Studio is an independent marketing studio based in Newcastle, NSW. We help local businesses get found, trusted and chosen through website development, SEO, content marketing, reputation management and local advertising. Specialist AI search optimisation is delivered through Foundside, Digest Media\'s dedicated AI search agency.',
  shortDescription:
    'Independent Newcastle marketing studio specialising in websites, local SEO, content, reputation management and local advertising, with AI search optimisation through Foundside.',
  email: 'info@digeststudio.com.au',
  phoneDisplay: '+61 417 668 744',
  phoneE164: '+61417668744',
  addressLocality: 'Newcastle',
  addressRegion: 'NSW',
  addressCountry: 'AU',
  foundingLocation: 'Newcastle, New South Wales, Australia',
  priceRange: '$$',
  logoPath: '/logo-lightning.png',
  ogImagePath: '/og-image.png',
  strategyCallUrl: 'https://cal.com/digest/digest-studio',
} as const;

export const FOUNDER = {
  name: 'Kyle Extrem',
  givenName: 'Kyle',
  familyName: 'Extrem',
  jobTitle: 'Founder',
  aboutPath: '/about',
  imagePath: '/kyle-profile.jpg',
  description:
    'Founder of Digest Studio and Foundside. Built Newcastle Digest and Testimo. Marketing and CRM background. Works directly with clients.',
} as const;

export const SERVICE_AREAS = [
  'Newcastle',
  'Lake Macquarie',
  'Port Stephens',
  'Maitland',
  'Cessnock',
] as const;

export const SERVICE_AREA_LABEL =
  'Newcastle and the Hunter region, New South Wales, Australia';

/** Digest Studio profiles only — not sibling or parent brand pages. */
export const DIGEST_STUDIO_SAME_AS = [
  'https://www.instagram.com/digeststudio_/',
] as const;

/** Parent / group profiles. */
export const DIGEST_MEDIA_SAME_AS = [
  'https://www.linkedin.com/company/digestmediaco/',
] as const;

export const NEWCASTLE_DIGEST = {
  name: 'Newcastle Digest',
  url: 'https://www.newcastledigest.com',
  brandPath: '/brands/newcastle-digest',
  /** Current verified marketing figures used on commercial pages. */
  subscribersDisplay: '7,500+',
  subscribersPlain: 'more than 7,500',
  averageOpenRateDisplay: '60%',
  averageOpenRatePlain: '60% average open rate',
  /** Earlier published figure retained for dated case-study context only. */
  historicalSubscribersDisplay: '7,300+',
  facebookUrl: 'https://www.facebook.com/newcastledigest/',
  description:
    'A weekly local newsletter covering food, events and Newcastle news, part of the Digest Media brand group and operated alongside Digest Studio.',
} as const;

export const TESTIMO = {
  name: 'Testimo',
  url: 'https://www.testimo.com.au',
  brandPath: '/brands/testimo',
  description:
    'A customer growth product in the Digest Media portfolio, created by Kyle Extrem, that helps businesses request Google reviews, testimonials and related assets after completed jobs.',
} as const;

export const FOUNDSIDE = {
  name: 'Foundside',
  url: 'https://www.foundside.com.au',
  servicesUrl: 'https://www.foundside.com.au/services',
  freeCheckUrl: 'https://www.foundside.com.au/free-ai-visibility-check',
  description:
    "Digest Media's dedicated specialist AI search optimisation agency, covering managed AI search optimisation, AI visibility audits, recommendation monitoring, answer engine optimisation and generative engine optimisation.",
} as const;

export const CORE_SERVICES = [
  {
    name: 'Website Development',
    href: '/services/website-development',
    description:
      'Design and development of websites for local businesses, including structure, content and conversion-focused pages.',
  },
  {
    name: 'Web Design Newcastle NSW',
    href: '/web-design-newcastle-nsw',
    description:
      'Web design for Newcastle and Lake Macquarie small businesses, with published pricing from $2,500.',
  },
  {
    name: 'Local SEO',
    href: '/local-seo-newcastle-nsw',
    description:
      'Improving visibility in Google Search and Maps for businesses serving Newcastle and the Hunter region.',
  },
  {
    name: 'Google Ads Newcastle NSW',
    href: '/google-ads-newcastle-nsw',
    description:
      'Google Ads management for Newcastle and Lake Macquarie small businesses.',
  },
  {
    name: 'AI Search Optimisation',
    href: '/services/ai-search-optimisation',
    description:
      'AI search optimisation through Foundside, Digest Media\'s specialist AI search agency. Digest Studio can incorporate AI search considerations within broader marketing work; dedicated managed AI search engagements are directed to Foundside.',
  },
  {
    name: 'Advanced SEO',
    href: '/services/advanced-seo',
    description:
      'Deeper technical, content and authority SEO for businesses competing beyond basic local listings.',
  },
  {
    name: 'Content Marketing',
    href: '/services/content-marketing',
    description:
      'Planning and producing written and visual content for websites, email and social channels.',
  },
  {
    name: 'Reputation Management',
    href: '/services/reputation-management',
    description:
      'Helping businesses collect and manage Google reviews, testimonials and related customer feedback, including through Testimo.',
  },
  {
    name: 'Paid Advertising',
    href: '/services/paid-ads',
    description:
      'Meta and Google campaign strategy, setup and management for local demand.',
  },
  {
    name: 'Local Advertising',
    href: '/services/local-advertising',
    description:
      'Local reach through Newcastle Digest placements and related owned-media campaigns.',
  },
] as const;

export const PACKAGES = [
  {
    name: 'Visibility Boost',
    href: '/packages/visibility-boost',
    price: '$750',
    period: 'once-off',
  },
  {
    name: 'Local Launch Pack',
    href: '/packages/local-launch-pack',
    price: '$2,500',
    period: 'once-off',
  },
  {
    name: 'Growth Partner',
    href: '/packages/growth-partner',
    price: '$1,999',
    period: 'monthly',
  },
] as const;

export const ENTITY_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/#founder`,
  digestMedia: `${SITE_URL}/#digest-media`,
  newcastleDigest: `${SITE_URL}/#newcastle-digest`,
  testimo: `${SITE_URL}/#testimo`,
  foundside: `${SITE_URL}/#foundside`,
} as const;

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return SITE_URL;
  return path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

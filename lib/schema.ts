import {
  BUSINESS,
  CORE_SERVICES,
  DIGEST_MEDIA_SAME_AS,
  DIGEST_STUDIO_SAME_AS,
  ENTITY_IDS,
  FOUNDER,
  FOUNDSIDE,
  NEWCASTLE_DIGEST,
  SERVICE_AREA_LABEL,
  SERVICE_AREAS,
  SITE_NAME,
  SITE_URL,
  TESTIMO,
  absoluteUrl,
} from '@/lib/business';

export { SITE_URL, ENTITY_IDS };
export const ORG_ID = ENTITY_IDS.organization;
export const WEBSITE_ID = ENTITY_IDS.website;
export const FOUNDER_ID = ENTITY_IDS.founder;
export const LOGO_URL = absoluteUrl(BUSINESS.logoPath);

/** @deprecated Prefer ORG_ID — kept for existing imports during migration. */
export const LOCAL_BUSINESS_ID = ORG_ID;

export const AREAS_SERVED = SERVICE_AREAS;

export const SAME_AS = DIGEST_STUDIO_SAME_AS;

const areaServedPlaces = SERVICE_AREAS.map((name) => ({
  '@type': 'City' as const,
  name,
  containedInPlace: {
    '@type': 'AdministrativeArea' as const,
    name: 'New South Wales',
    containedInPlace: {
      '@type': 'Country' as const,
      name: 'Australia',
    },
  },
}));

const postalAddress = {
  '@type': 'PostalAddress' as const,
  addressLocality: BUSINESS.addressLocality,
  addressRegion: BUSINESS.addressRegion,
  addressCountry: BUSINESS.addressCountry,
};

const contactPoint = {
  '@type': 'ContactPoint' as const,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  contactType: 'customer service',
  areaServed: 'AU',
  availableLanguage: ['English'],
};

export const founderPerson = {
  '@type': 'Person' as const,
  '@id': FOUNDER_ID,
  name: FOUNDER.name,
  givenName: FOUNDER.givenName,
  familyName: FOUNDER.familyName,
  jobTitle: FOUNDER.jobTitle,
  url: absoluteUrl(FOUNDER.aboutPath),
  image: absoluteUrl(FOUNDER.imagePath),
  description: FOUNDER.description,
  worksFor: { '@id': ORG_ID },
  // Topics supported by visible founder experience on the About page.
  knowsAbout: [
    'Local marketing',
    'Content marketing',
    'CRM',
    'Website development',
    'Reputation management',
    'Local SEO',
  ],
};

/**
 * Overarching Digest Media brand — sibling brands relate here,
 * not as subsidiaries of Digest Studio.
 */
export const digestMediaOrganization = {
  '@type': 'Organization' as const,
  '@id': ENTITY_IDS.digestMedia,
  name: BUSINESS.parentName,
  url: SITE_URL,
  sameAs: [...DIGEST_MEDIA_SAME_AS],
  description:
    'Digest Media is the overarching business and brand. Digest Studio, Foundside, Newcastle Digest and Testimo sit within its portfolio as distinct brands.',
  founder: { '@id': FOUNDER_ID },
  brand: [
    { '@id': ORG_ID },
    { '@id': ENTITY_IDS.foundside },
    { '@id': ENTITY_IDS.newcastleDigest },
    { '@id': ENTITY_IDS.testimo },
  ],
};

export const newcastleDigestOrganization = {
  '@type': 'Organization' as const,
  '@id': ENTITY_IDS.newcastleDigest,
  name: NEWCASTLE_DIGEST.name,
  url: NEWCASTLE_DIGEST.url,
  description: NEWCASTLE_DIGEST.description,
  sameAs: [NEWCASTLE_DIGEST.facebookUrl],
  founder: { '@id': FOUNDER_ID },
  parentOrganization: { '@id': ENTITY_IDS.digestMedia },
};

export const testimoOrganization = {
  '@type': 'SoftwareApplication' as const,
  '@id': ENTITY_IDS.testimo,
  name: TESTIMO.name,
  url: TESTIMO.url,
  description: TESTIMO.description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  creator: { '@id': FOUNDER_ID },
  brand: { '@id': ENTITY_IDS.digestMedia },
};

/** Specialist AI search brand within Digest Media (operates at foundside.com.au). */
export const foundsideOrganization = {
  '@type': 'Organization' as const,
  '@id': ENTITY_IDS.foundside,
  name: FOUNDSIDE.name,
  url: FOUNDSIDE.url,
  description: FOUNDSIDE.description,
  founder: { '@id': FOUNDER_ID },
  parentOrganization: { '@id': ENTITY_IDS.digestMedia },
  brand: { '@id': ENTITY_IDS.digestMedia },
};

/**
 * Primary Digest Studio entity.
 * Single ProfessionalService node (not duplicated as a separate Organization).
 * Does not claim legal ownership of Newcastle Digest or Testimo.
 */
export const organizationSchema = {
  '@type': 'ProfessionalService' as const,
  '@id': ORG_ID,
  name: SITE_NAME,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  description: BUSINESS.description,
  image: LOGO_URL,
  logo: {
    '@type': 'ImageObject' as const,
    url: LOGO_URL,
  },
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  priceRange: BUSINESS.priceRange,
  founder: { '@id': FOUNDER_ID },
  foundingLocation: {
    '@type': 'Place' as const,
    name: BUSINESS.foundingLocation,
  },
  address: postalAddress,
  areaServed: areaServedPlaces,
  contactPoint,
  sameAs: [...DIGEST_STUDIO_SAME_AS],
  parentOrganization: { '@id': ENTITY_IDS.digestMedia },
  knowsAbout: [
    'Local SEO',
    'Website development',
    'Content marketing',
    'Reputation management',
    'Local advertising',
    'Digital marketing strategy',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog' as const,
    name: 'Digest Studio services',
    itemListElement: CORE_SERVICES.map((service) => ({
      '@type': 'Offer' as const,
      itemOffered: {
        '@type': 'Service' as const,
        name: service.name,
        description: service.description,
        url: absoluteUrl(service.href),
      },
    })),
  },
};

/** @deprecated Alias — primary entity is now organizationSchema. */
export const localBusinessSchema = organizationSchema;

export const websiteSchema = {
  '@type': 'WebSite' as const,
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-AU',
  description: BUSINESS.shortDescription,
};

/** Homepage JSON-LD graph */
export const homepageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    digestMediaOrganization,
    organizationSchema,
    foundsideOrganization,
    newcastleDigestOrganization,
    testimoOrganization,
    websiteSchema,
    founderPerson,
  ],
};

/** @deprecated Prefer homepageGraph or organizationSchema */
export const legacyLocalBusinessSchema = {
  '@context': 'https://schema.org',
  ...organizationSchema,
};

export function serviceSchema(
  name: string,
  description: string,
  path?: string,
  options?: {
    serviceType?: string;
    price?: string;
    priceCurrency?: string;
    /**
     * Optional city-level areaServed override. When omitted, defaults to the
     * Hunter region AdministrativeArea label used across service pages.
     */
    areaServedCities?: readonly string[];
    /** Defaults to Digest Studio. Use for sibling brands when they are the true provider. */
    provider?: {
      '@type': string;
      '@id': string;
      name: string;
      url: string;
    };
  },
) {
  const provider = options?.provider ?? {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
  };

  const areaServed = options?.areaServedCities?.length
    ? options.areaServedCities.map((cityName) => ({
        '@type': 'City' as const,
        name: cityName,
        containedInPlace: {
          '@type': 'AdministrativeArea' as const,
          name: 'New South Wales',
          containedInPlace: {
            '@type': 'Country' as const,
            name: 'Australia',
          },
        },
      }))
    : {
        '@type': 'AdministrativeArea' as const,
        name: SERVICE_AREA_LABEL,
      };

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: options?.serviceType ?? name,
    url: path ? absoluteUrl(path) : undefined,
    provider,
    areaServed,
    ...(options?.price
      ? {
          offers: {
            '@type': 'Offer',
            price: options.price.replace(/[^0-9.]/g, ''),
            priceCurrency: options.priceCurrency ?? 'AUD',
            url: path ? absoluteUrl(path) : SITE_URL,
          },
        }
      : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function personAboutSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      founderPerson,
      {
        ...organizationSchema,
        founder: { '@id': FOUNDER_ID },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${absoluteUrl(FOUNDER.aboutPath)}#webpage`,
        url: absoluteUrl(FOUNDER.aboutPath),
        name: `About ${FOUNDER.name} | ${SITE_NAME}`,
        about: { '@id': FOUNDER_ID },
        isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: `About ${FOUNDER.givenName}`,
              item: absoluteUrl(FOUNDER.aboutPath),
            },
          ],
        },
      },
    ],
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(input.path),
    },
    image: input.image ? [input.image] : [LOGO_URL],
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: FOUNDER.name,
      url: absoluteUrl(FOUNDER.aboutPath),
    },
    publisher: {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
      },
    },
    inLanguage: 'en-AU',
  };
}

export function faqPageSchema(
  faqs: readonly { question: string; answer: string }[],
  pageUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function caseStudySchema(input: {
  name: string;
  description: string;
  path: string;
  aboutName: string;
  aboutUrl?: string;
  image?: string;
  datePublished?: string;
  isInternalBrand?: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    image: input.image ? [input.image] : [LOGO_URL],
    datePublished: input.datePublished,
    author: { '@id': FOUNDER_ID },
    publisher: { '@id': ORG_ID },
    about: {
      '@type': input.isInternalBrand ? 'Organization' : 'LocalBusiness',
      name: input.aboutName,
      ...(input.aboutUrl ? { url: input.aboutUrl } : {}),
    },
    inLanguage: 'en-AU',
  };
}

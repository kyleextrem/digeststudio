import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import {
  BUSINESS,
  CORE_SERVICES,
  FOUNDER,
  FOUNDSIDE,
  NEWCASTLE_DIGEST,
  PACKAGES,
  SERVICE_AREAS,
  SITE_URL,
  TESTIMO,
  absoluteUrl,
} from '@/lib/business';
import { ENTITY_IDS } from '@/lib/business';
import {
  digestMediaOrganization,
  founderPerson,
  foundsideOrganization,
  newcastleDigestOrganization,
  organizationSchema,
  testimoOrganization,
  websiteSchema,
} from '@/lib/schema';

const CANONICAL = absoluteUrl('/about-digest-studio');
const PAGE_ID = `${CANONICAL}#webpage`;
const LAST_UPDATED = '17 December 2026';

export const metadata: Metadata = pageMetadata({
  title: 'About Digest Studio | Newcastle NSW Marketing Studio',
  description:
    'Digest Studio is an independent marketing studio in Newcastle NSW, founded by Kyle Extrem. Reference information on services, Foundside, Newcastle Digest, Testimo and how to work with us.',
  path: '/about-digest-studio',
  absoluteTitle: true,
});

const differences = [
  'Digest Studio is built around businesses the founder operates himself, including Newcastle Digest and Testimo.',
  'Digest Media is the overarching brand. Digest Studio, Foundside, Newcastle Digest and Testimo sit within its portfolio as distinct brands.',
  'Kyle Extrem founded Digest Studio, Foundside, Newcastle Digest and Testimo, and clients work with him directly.',
  'Work is focused on Newcastle NSW and nearby areas, with day-to-day familiarity of the local market.',
  'Specialist AI search optimisation is delivered through Foundside. Digest Studio remains the broader digital marketing business.',
] as const;

const faqs = [
  {
    question: 'What is Digest Studio?',
    answer:
      'Digest Studio is an independent marketing studio based in Newcastle, New South Wales. It helps businesses with websites, local SEO, reputation management, content marketing, CRM and related work. Specialist AI search optimisation is delivered through Foundside.',
  },
  {
    question: 'Who founded Digest Studio?',
    answer: `Digest Studio was founded and is run by ${FOUNDER.name}. Clients work with him directly.`,
  },
  {
    question: `Who is ${FOUNDER.name}?`,
    answer: `${FOUNDER.name} is the founder of Digest Studio. He also built Foundside, Newcastle Digest and Testimo, and has a background in marketing and CRM.`,
  },
  {
    question: 'Where is Digest Studio based?',
    answer:
      'Digest Studio is based in Newcastle, NSW, Australia. It does not publish a walk-in street address.',
  },
  {
    question: 'Which areas does Digest Studio serve?',
    answer: `Most work is with businesses in ${SERVICE_AREAS.join(', ')}. Enquiries from further afield are considered case by case.`,
  },
  {
    question: 'What services does Digest Studio offer?',
    answer:
      'Core services include website development, local SEO, advanced SEO, content marketing, reputation management, paid advertising and local advertising through Newcastle Digest. Specialist AI search optimisation is delivered through Foundside.',
  },
  {
    question: 'How does Digest Studio approach SEO and AI search optimisation?',
    answer:
      'Digest Studio focuses on traditional local SEO, websites and broader marketing foundations. Specialist managed AI search optimisation is delivered through Foundside. Digest Studio can still incorporate AI search considerations within wider marketing engagements. AI recommendations cannot be guaranteed.',
  },
  {
    question: 'What is Foundside?',
    answer: `${FOUNDSIDE.description} Visit ${FOUNDSIDE.url.replace('https://', '')}.`,
  },
  {
    question: 'What is Newcastle Digest?',
    answer: `${NEWCASTLE_DIGEST.description} Current audience: ${NEWCASTLE_DIGEST.subscribersPlain} subscribers with a ${NEWCASTLE_DIGEST.averageOpenRatePlain}.`,
  },
  {
    question: 'What is Testimo?',
    answer: `${TESTIMO.description} It is included with the Growth Partner package where appropriate.`,
  },
  {
    question: 'How is Digest Studio related to Digest Media?',
    answer:
      'Digest Media is the overarching business and brand. Digest Studio is the marketing studio, Foundside is the specialist AI search agency, Newcastle Digest is the local media publication, and Testimo is the software product. They are related brands under Digest Media, not separate unrelated companies, but they remain distinct entities.',
  },
  {
    question: 'What packages does Digest Studio offer?',
    answer: `Current packages include ${PACKAGES.map((p) => `${p.name} (${p.price} ${p.period})`).join(', ')}. Details are listed on the Services page.`,
  },
  {
    question: 'How can I contact Digest Studio?',
    answer: `You can book a strategy call via Cal.com (${BUSINESS.strategyCallUrl.replace('https://', '')}), use the contact form on ${SITE_URL.replace('https://', '')}, email ${BUSINESS.email}, or call ${BUSINESS.phoneDisplay}. For managed AI search, contact Foundside at ${FOUNDSIDE.url.replace('https://', '')}.`,
  },
] as const;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    digestMediaOrganization,
    organizationSchema,
    foundsideOrganization,
    newcastleDigestOrganization,
    testimoOrganization,
    {
      ...founderPerson,
      worksFor: { '@id': ENTITY_IDS.organization },
    },
    websiteSchema,
    {
      '@type': 'WebPage',
      '@id': PAGE_ID,
      url: CANONICAL,
      name: 'About Digest Studio',
      description:
        'Canonical reference page describing Digest Studio, its founder, services, related brands and frequently asked questions.',
      isPartOf: { '@id': ENTITY_IDS.website },
      about: { '@id': ENTITY_IDS.organization },
      dateModified: '2026-12-17',
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
      inLanguage: 'en-AU',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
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
          name: 'About Digest Studio',
          item: CANONICAL,
        },
      ],
    },
    ...CORE_SERVICES.map((service) => ({
      '@type': 'Service' as const,
      '@id': `${absoluteUrl(service.href)}#service`,
      name: service.name,
      description: service.description,
      url: absoluteUrl(service.href),
      provider: {
        '@id':
          service.href === '/services/ai-search-optimisation'
            ? ENTITY_IDS.foundside
            : ENTITY_IDS.organization,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Newcastle and Hunter Region, New South Wales, Australia',
      },
    })),
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
      isPartOf: { '@id': PAGE_ID },
    },
  ],
};

export default function AboutDigestStudioPage() {
  return (
    <div className="bg-white pt-16 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <header className="mb-14 border-b border-[#ececec] pb-10 md:mb-16 md:pb-12">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Reference
            </p>
            <h1 className="mb-6 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
              About Digest Studio
            </h1>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              {BUSINESS.description}
            </p>
            <p className="mt-4 text-[13px] text-accent/40">
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          <section className="mb-14 md:mb-16" aria-labelledby="what-heading">
            <h2
              id="what-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              What Digest Studio is
            </h2>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              Digest Studio is an independent Newcastle marketing studio. It is not
              a large multi-office agency. Work is founder-led and focused on helping
              local businesses get found, trusted and chosen through practical
              marketing systems rather than generic retainers.
            </p>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="founder-heading">
            <h2
              id="founder-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Who founded it
            </h2>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              {FOUNDER.name} founded Digest Studio. He built{' '}
              <Link
                href={NEWCASTLE_DIGEST.brandPath}
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                Newcastle Digest
              </Link>
              , a weekly local newsletter, and{' '}
              <Link
                href={TESTIMO.brandPath}
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                Testimo
              </Link>
              , a product for collecting reviews and related customer assets after
              completed jobs. He has a background in marketing and CRM, and works
              directly with Digest Studio clients.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-accent/60 md:text-base">
              A personal page is available at{' '}
              <Link
                href={FOUNDER.aboutPath}
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                /about
              </Link>
              .
            </p>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="where-heading">
            <h2
              id="where-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Where Digest Studio operates
            </h2>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              Digest Studio is based in Newcastle, NSW, and primarily serves
              businesses across {SERVICE_AREAS.join(', ')}. Most project work can
              be delivered remotely, with in-person meetings in Newcastle when useful.
            </p>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="services-heading">
            <h2
              id="services-heading"
              className="mb-6 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Core services
            </h2>
            <ul className="space-y-5 border-t border-[#ececec]">
              {CORE_SERVICES.map((service) => (
                <li
                  key={service.name}
                  className="border-b border-[#ececec] py-5"
                >
                  <Link
                    href={service.href}
                    className="font-heading text-lg font-bold tracking-tight text-accent hover:text-primary"
                  >
                    {service.name}
                  </Link>
                  <p className="mt-2 text-[15px] leading-relaxed text-accent/60">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="seo-heading">
            <h2
              id="seo-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Approach to SEO and AI search optimisation
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-accent/60 md:text-base">
              Digest Studio focuses on traditional SEO, local search, websites and
              broader marketing foundations. Specialist managed AI search
              optimisation is delivered through Foundside. The two approaches are
              complementary: Local SEO improves visibility in Google Search and Maps,
              while Foundside improves clarity for answer engines and generative
              systems.
            </p>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              See{' '}
              <Link
                href="/local-seo-newcastle-nsw"
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                Local SEO
              </Link>
              ,{' '}
              <Link
                href="/services/advanced-seo"
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                Advanced SEO
              </Link>{' '}
              and{' '}
              <Link
                href="/services/ai-search-optimisation"
                className="text-accent underline underline-offset-4 hover:text-primary"
              >
                AI Search Optimisation through Foundside
              </Link>
              . AI recommendations and citations cannot be guaranteed.
            </p>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="related-heading">
            <h2
              id="related-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Relationship with Foundside, Newcastle Digest and Testimo
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-accent/60 md:text-base">
              Foundside ({FOUNDSIDE.url.replace('https://', '')}) is Digest
              Media&apos;s dedicated specialist AI search optimisation agency. Dedicated
              AI search engagements are directed there. Digest Studio remains the
              broader digital marketing business.
            </p>
            <p className="mb-4 text-[15px] leading-relaxed text-accent/60 md:text-base">
              Newcastle Digest ({NEWCASTLE_DIGEST.url.replace('https://', '')}) is
              a separate media brand within Digest Media. It currently reaches{' '}
              {NEWCASTLE_DIGEST.subscribersPlain} subscribers with a{' '}
              {NEWCASTLE_DIGEST.averageOpenRatePlain}.
            </p>
            <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
              Testimo ({TESTIMO.url.replace('https://', '')}) is a separate software
              product within Digest Media, created by {FOUNDER.name}. Digest Studio
              uses Testimo in client reputation work where appropriate. These brands
              remain distinct from Digest Studio&apos;s marketing services while
              sharing the same overarching Digest Media brand group.
            </p>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="different-heading">
            <h2
              id="different-heading"
              className="mb-6 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              What differentiates Digest Studio
            </h2>
            <ul className="list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
              {differences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="work-with-heading">
            <h2
              id="work-with-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              How prospective clients can work with Digest Studio
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-accent/60 md:text-base">
              Most engagements start with a free strategy call or growth audit.
              From there, work usually fits into a published package or a scoped
              project.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-accent/60">
              {PACKAGES.map((pkg) => (
                <li key={pkg.href}>
                  <Link
                    href={pkg.href}
                    className="text-accent underline underline-offset-4 hover:text-primary"
                  >
                    {pkg.name}
                  </Link>
                  {` - ${pkg.price} ${pkg.period}`}
                </li>
              ))}
              <li>
                <Link
                  href="/work"
                  className="text-accent underline underline-offset-4 hover:text-primary"
                >
                  Case studies and brand work
                </Link>
              </li>
              <li>
                <Link
                  href="/growth-audit"
                  className="text-accent underline underline-offset-4 hover:text-primary"
                >
                  Free growth audit
                </Link>
              </li>
            </ul>
          </section>

          <section className="mb-14 md:mb-16" aria-labelledby="contact-heading">
            <h2
              id="contact-heading"
              className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Contact details
            </h2>
            <ul className="space-y-2 text-[15px] leading-relaxed text-accent/60 md:text-base">
              <li>
                Email:{' '}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                Phone:{' '}
                <a
                  href={`tel:${BUSINESS.phoneE164}`}
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                Strategy call:{' '}
                <a
                  href={BUSINESS.strategyCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {BUSINESS.strategyCallUrl.replace('https://', '')}
                </a>
              </li>
              <li>Location: Newcastle, NSW, Australia</li>
            </ul>
          </section>

          <section aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="mb-6 font-heading text-2xl font-bold tracking-tight text-accent md:text-[1.75rem]"
            >
              Frequently Asked Questions
            </h2>
            <dl className="space-y-8 border-t border-[#ececec] pt-8">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-heading text-base font-bold tracking-tight text-accent md:text-lg">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-accent/60">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <footer className="mt-16 border-t border-[#ececec] pt-8 text-[14px] text-accent/45">
            <p>
              Canonical URL:{' '}
              <a
                href={CANONICAL}
                className="underline underline-offset-4 hover:text-primary"
              >
                {CANONICAL}
              </a>
            </p>
            <p className="mt-2">Last updated: {LAST_UPDATED}</p>
            <p className="mt-2">
              Related:{' '}
              <Link href="/about" className="underline underline-offset-4 hover:text-primary">
                About Kyle
              </Link>
              {' · '}
              <Link href="/services" className="underline underline-offset-4 hover:text-primary">
                Services
              </Link>
              {' · '}
              <Link
                href="/services/ai-search-optimisation"
                className="underline underline-offset-4 hover:text-primary"
              >
                AI Search Optimisation
              </Link>
              {' · '}
              <Link href="/work" className="underline underline-offset-4 hover:text-primary">
                Work
              </Link>
              {' · '}
              <Link href="/faq" className="underline underline-offset-4 hover:text-primary">
                FAQ
              </Link>
            </p>
          </footer>
        </div>
      </article>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { OfferFaqItem } from '@/components/FaqAccordion';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { BUSINESS, NEWCASTLE_DIGEST, SITE_URL } from '@/lib/business';
import { LOCAL_ADVERTISING_FAQS } from '@/lib/local-advertising';

export const metadata: Metadata = pageMetadata({
  title: 'Newcastle Digest Local Advertising | Digest Studio',
  description:
    `Local advertising through Newcastle Digest (${NEWCASTLE_DIGEST.subscribersDisplay} subscribers, ${NEWCASTLE_DIGEST.averageOpenRateDisplay} average open rate) and related owned-media campaigns.`,
  path: '/services/local-advertising',
});

const schemas = [
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Local Advertising', path: '/services/local-advertising' },
  ]),
  serviceSchema(
    'Local Advertising Newcastle',
    'Local advertising and Newcastle Digest placements for Newcastle businesses.',
    '/services/local-advertising',
  ),
  faqPageSchema(LOCAL_ADVERTISING_FAQS, `${SITE_URL}/services/local-advertising`),
];

export default function LocalAdvertisingPage() {
  return (
    <div className="bg-white pt-16 md:pt-20">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <nav className="border-b border-[#f0f0f0] px-6 py-5" aria-label="Breadcrumb">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-[13px] font-medium text-accent/45">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li>
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li className="font-semibold text-accent" aria-current="page">
            Local Advertising
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden bg-accent px-6 py-20 text-white md:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 85% 10%, rgba(255,68,0,0.25), transparent 55%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Local advertising · Newcastle Digest
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              Reach Newcastle locals where they already look.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Place your offer in front of Newcastle Digest readers and support
              campaigns that use owned media, not rented attention alone.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Link href="/#contact" className="ds-btn-primary">
                Advertise locally
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={NEWCASTLE_DIGEST.brandPath}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                About Newcastle Digest
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="text-[13px] text-white/35">
              {NEWCASTLE_DIGEST.subscribersDisplay} subscribers ·{' '}
              {NEWCASTLE_DIGEST.averageOpenRateDisplay} average open rate
            </p>
          </div>
        </div>
      </section>

      <section className="ds-section !pb-16 md:!pb-20">
        <div className="ds-container max-w-3xl">
          <h2 className="ds-h2 mb-5">
            What local advertising means at Digest Studio
          </h2>
          <p className="ds-lede mb-5">
            Local advertising here centres on Newcastle Digest placements and
            related owned-media campaigns. Newcastle Digest is a weekly local
            newsletter covering food, events and Newcastle news, with{' '}
            {NEWCASTLE_DIGEST.subscribersPlain} subscribers and a{' '}
            {NEWCASTLE_DIGEST.averageOpenRatePlain}.
          </p>
          <p className="ds-lede">
            The aim is practical: put a clear offer in front of local readers who
            already open the Digest, then connect that attention back to a useful
            website, search presence and follow-up process. It is not a substitute
            for{' '}
            <Link
              href="/services/paid-ads"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              paid advertising
            </Link>{' '}
            on Meta or Google. Those channels solve different jobs, and often work
            better together on a launch.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">How it fits packages</span>
          <h2 className="ds-h2 mb-5">
            Available through Digest Studio packages
          </h2>
          <p className="ds-lede mb-5">
            Features and placements are available through packages such as{' '}
            <Link
              href="/packages/visibility-boost"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Visibility Boost
            </Link>
            ,{' '}
            <Link
              href="/packages/local-launch-pack"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Local Launch Pack
            </Link>{' '}
            and{' '}
            <Link
              href="/packages/growth-partner"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Growth Partner
            </Link>
            . Scope is agreed before anything goes out.
          </p>
          <p className="ds-lede">
            Readers are locals in Newcastle and nearby areas who want a weekly
            read on food, events and what is happening around the city. Full brand
            context lives on the{' '}
            <Link
              href={NEWCASTLE_DIGEST.brandPath}
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Newcastle Digest
            </Link>{' '}
            page.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">Related work</span>
          <h2 className="ds-h2 mb-5">Connect attention to a system that converts</h2>
          <p className="ds-lede mb-5">
            A Digest feature works harder when the website is clear, local search
            foundations exist, and reviews support trust. If those pieces are weak,
            fix them alongside or before a placement.
          </p>
          <ul className="space-y-3 text-[15px] leading-relaxed text-accent/60">
            <li>
              <Link
                href="/web-design-newcastle-nsw"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Web Design Newcastle NSW
              </Link>
            </li>
            <li>
              <Link
                href="/local-seo-newcastle-nsw"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Local SEO Newcastle NSW
              </Link>
            </li>
            <li>
              <Link
                href="/services/reputation-management"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Reputation management
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 md:mb-12">
            <span className="ds-eyebrow">FAQ</span>
            <h2 className="ds-h2">Common questions</h2>
          </div>
          <div>
            {LOCAL_ADVERTISING_FAQS.map((faq) => (
              <OfferFaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
          <p className="mt-10 text-[14px] text-accent/45">
            More answers on the{' '}
            <Link
              href="/faq#newcastle-digest"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Digest FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-20 md:py-28">
        <div className="ds-container">
          <div className="max-w-2xl">
            <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
              Ready to advertise to Newcastle locals?
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-accent/55 md:text-lg">
              Get in touch about Digest placements, or book a strategy call if you
              want local advertising as part of a wider plan.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/#contact" className="ds-btn-primary">
                Advertise locally
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.strategyCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-text-link"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { OfferFaqItem } from '@/components/FaqAccordion';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { BUSINESS, SITE_URL, TESTIMO } from '@/lib/business';
import { REPUTATION_MANAGEMENT_FAQS } from '@/lib/reputation-management';

export const metadata: Metadata = pageMetadata({
  title: 'Google Reviews & Reputation Newcastle | Digest Studio',
  description:
    'Reputation management for Newcastle businesses: Google review requests, testimonials and follow-up flows via Testimo, built in-house by Digest Studio.',
  path: '/services/reputation-management',
});

const schemas = [
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Reputation Management', path: '/services/reputation-management' },
  ]),
  serviceSchema(
    'Reputation Management',
    'Google reviews, testimonials and referrals for Newcastle businesses using Testimo.',
    '/services/reputation-management',
  ),
  faqPageSchema(
    REPUTATION_MANAGEMENT_FAQS,
    `${SITE_URL}/services/reputation-management`,
  ),
];

export default function ReputationManagementPage() {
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
            Reputation Management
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
              Reputation · Testimo
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              Reputation management for Newcastle businesses.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Collect Google reviews, testimonials and related customer feedback
              after completed jobs, primarily through Testimo, a product built
              in-house.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.strategyCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-primary"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={TESTIMO.brandPath}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                See how Testimo works
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ds-section !pb-16 md:!pb-20">
        <div className="ds-container max-w-3xl">
          <h2 className="ds-h2 mb-5">
            Why reviews matter for Newcastle buyers
          </h2>
          <p className="ds-lede mb-5">
            Local customers check Google before they call. Thin review profiles,
            outdated testimonials or no follow-up after a job make it harder to
            win trust, even when the work itself is strong. Reputation management
            at Digest Studio is about asking at the right moment and capturing
            useful proof without chasing people manually.
          </p>
          <p className="ds-lede">
            It pairs naturally with{' '}
            <Link
              href="/local-seo-newcastle-nsw"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              local SEO
            </Link>{' '}
            because reviews support both Maps visibility and buyer confidence.
            Accurate reviews and citations also support clearer business
            recognition when people research providers in AI-assisted search. See{' '}
            <Link
              href="/services/ai-search-optimisation"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              AI search optimisation through Foundside
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">How it works</span>
          <h2 className="ds-h2 mb-5">Testimo after completed jobs</h2>
          <p className="ds-lede mb-5">
            <Link
              href={TESTIMO.brandPath}
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Testimo
            </Link>{' '}
            is a customer growth product in the Digest Media portfolio. After a
            job is completed, it sends the customer through a simple flow to leave
            a Google review and other useful feedback. The same interaction can
            capture testimonials, photos, referrals and related assets.
          </p>
          <p className="ds-lede mb-5">
            Digest Studio helps with practical setup so the process fits how the
            business already works. Client businesses on{' '}
            <Link
              href="/packages/growth-partner"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Growth Partner
            </Link>{' '}
            get Testimo as part of the partnership, not a bolt-on upsell.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-accent/55">
            <li>Review request flows via Testimo after completed jobs</li>
            <li>Collection of Google reviews, testimonials and related assets</li>
            <li>Setup guidance matched to how you already finish jobs</li>
            <li>Private routing options for unhappy responses, depending on setup</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">Who it suits</span>
          <h2 className="ds-h2 mb-5">
            Built for local service businesses that sell on trust
          </h2>
          <p className="ds-lede">
            Trades, health and wellness providers, professional services and other
            Newcastle operators who rely on trust signals before a customer
            enquires. If reviews are scattered or never requested, this is usually
            the first gap to close before bigger advertising spend.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 md:mb-12">
            <span className="ds-eyebrow">FAQ</span>
            <h2 className="ds-h2">Common questions</h2>
          </div>
          <div>
            {REPUTATION_MANAGEMENT_FAQS.map((faq) => (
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
              href="/faq#reputation"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              reputation FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-20 md:py-28">
        <div className="ds-container">
          <div className="max-w-2xl">
            <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
              Ready to tighten your review system?
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-accent/55 md:text-lg">
              Book a free strategy call, or read the Testimo brand story first if
              you want the product detail.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.strategyCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-primary"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href={TESTIMO.brandPath} className="ds-text-link">
                About Testimo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { OfferFaqItem } from '@/components/FaqAccordion';
import { localBusinessSchema } from '@/lib/schema';
import { GOOGLE_ADS_NEWCASTLE_FAQS } from '@/lib/google-ads-newcastle';

const CAL = 'https://cal.com/digest/digest-studio';

export default function GoogleAdsNewcastlePage() {
  return (
    <div className="bg-white pt-16 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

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
            Google Ads Newcastle NSW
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
              Google Ads, Newcastle NSW
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              Google Ads management for Newcastle small businesses.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Digest Studio sets up and manages Google campaigns for local demand.
              Tight targeting, landing pages that can convert, and reporting you can
              actually read.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-primary"
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/services/paid-ads"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                Or see paid advertising overview
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="text-[13px] text-white/35">
              Media spend stays yours. Management fee quoted before anything starts.
            </p>
          </div>
        </div>
      </section>

      <section className="ds-section !pb-16 md:!pb-20">
        <div className="ds-container max-w-3xl">
          <h2 className="ds-h2 mb-5">
            How we run Google Ads for Newcastle businesses
          </h2>
          <p className="ds-lede mb-5">
            Most of the work is for operators across Newcastle and Lake Macquarie
            who need leads this month while SEO compounds, or who have burned budget
            on broad targeting and weak destinations. We also work across Port
            Stephens, Maitland and the wider Hunter when the fit is right.
          </p>
          <p className="ds-lede mb-5">
            The approach is practical: choose the channel that matches how locals
            decide, structure the account cleanly, align the landing page before
            spend ramps, then optimise weekly. You get cost-per-lead reporting and a
            clear note on what changed, in plain English.
          </p>
          <p className="ds-lede">
            Google Ads sits alongside the rest of the Digest Studio system when it
            helps: websites that convert,{' '}
            <Link
              href="/local-seo-newcastle-nsw"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              local SEO
            </Link>
            , and owned reach through Newcastle Digest. Broader Meta and search
            campaign options live on{' '}
            <Link
              href="/services/paid-ads"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              paid advertising
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">Pricing</span>
          <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
            Get a clear quote before spend starts
          </h2>
          <p className="mb-8 text-base leading-relaxed text-accent/55 md:text-lg">
            We do not publish a fixed Google Ads management price on this page.
            Media spend is yours, paid to Google. Our fee covers strategy and
            management, and a sensible test budget is recommended on the strategy
            call rather than guessed here.
          </p>
          <a
            href={CAL}
            target="_blank"
            rel="noopener noreferrer"
            className="ds-btn-primary"
          >
            Get a quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">Related</span>
          <h2 className="ds-h2 mb-5">Where Google Ads fits</h2>
          <p className="ds-lede mb-5">
            Paid search works best when the destination is strong and local
            foundations are not ignored. If the website cannot convert, fixing that
            first usually beats pouring budget into a weak page.
          </p>
          <ul className="space-y-3 text-[15px] leading-relaxed text-accent/60">
            <li>
              <Link
                href="/services/website-development"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Website development
              </Link>
              {' '}
              for landing pages and enquiry flows
            </li>
            <li>
              <Link
                href="/local-seo-newcastle-nsw"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Local SEO Newcastle NSW
              </Link>
              {' '}
              for map pack and organic local search
            </li>
            <li>
              <Link
                href="/services/local-advertising"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Local advertising
              </Link>
              {' '}
              through Newcastle Digest (7,500+ subscribers)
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
            {GOOGLE_ADS_NEWCASTLE_FAQS.map((faq) => (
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
              href="/faq"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              full FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-20 md:py-28">
        <div className="ds-container">
          <div className="max-w-2xl">
            <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
              Ready to talk about Google Ads in Newcastle?
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-accent/55 md:text-lg">
              Book a free strategy call. We will look at your offer, geography and
              whether paid search is the right next step.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-primary"
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/#contact" className="ds-text-link">
                Contact Digest Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#ececec] pt-8 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent/40">
            <Link href="/services" className="transition-colors hover:text-primary">
              All services
            </Link>
            <Link
              href="/services/paid-ads"
              className="transition-colors hover:text-primary"
            >
              Paid advertising
            </Link>
            <Link
              href="/local-seo-newcastle-nsw"
              className="transition-colors hover:text-primary"
            >
              Local SEO Newcastle
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

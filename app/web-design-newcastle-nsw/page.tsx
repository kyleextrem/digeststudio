import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  Gauge,
  Layout,
  MapPin,
  PenLine,
  Search,
  Smartphone,
} from 'lucide-react';
import { OfferFaqItem } from '@/components/FaqAccordion';
import TestimonialQuote from '@/components/TestimonialQuote';
import { localBusinessSchema } from '@/lib/schema';
import { WEB_DESIGN_NEWCASTLE_FAQS } from '@/lib/web-design-newcastle';

const inclusions = [
  {
    icon: Layout,
    title: 'Custom design & build',
    desc: 'Four to seven pages coded for your business — not a theme you will outgrow in a year.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first by default',
    desc: 'Built to work properly on phones, tablets and desktops. Most of your visitors are on phones.',
  },
  {
    icon: Gauge,
    title: 'Speed by default',
    desc: 'Light code and fast loads — better for users and better for Google.',
  },
  {
    icon: Search,
    title: 'Local SEO foundations',
    desc: 'Clean URLs, meta, headings and mobile performance from day one, so the site can actually be found.',
  },
  {
    icon: MapPin,
    title: 'GBP alignment',
    desc: 'Built to sit beside Google Business Profile setup and local optimisation from our packages.',
  },
  {
    icon: PenLine,
    title: 'Conversion-focused content',
    desc: 'Clear offers and calls to action written as part of the build. You approve everything before launch.',
  },
] as const;

const processSteps = [
  {
    title: 'Discovery',
    description: 'Business, customers, pages and conversion goals — locked in before design starts.',
  },
  {
    title: 'Build',
    description: 'Design and code with real content, not placeholders. Forms connected to how you take enquiries.',
  },
  {
    title: 'Launch',
    description: 'Domain and hosting handoff, forms tested, site live. Most custom builds land in around 14 days when content is ready.',
  },
  {
    title: 'Grow',
    description: 'Optional local SEO, content and Newcastle Digest distribution once the destination is strong.',
  },
] as const;

const pricingRows = [
  {
    name: 'Custom websites',
    price: 'From $2,500',
    period: 'project',
    detail: '4–7 pages, SEO-ready structure, conversion copy, forms, and 14 days post-launch support.',
    href: '/services/website-development',
    highlight: true,
  },
  {
    name: 'Local Launch Pack',
    price: '$2,500',
    period: 'once-off',
    detail: 'Conversion page, GBP setup, photo pack, social kit and a Newcastle Digest feature.',
    href: '/packages/local-launch-pack',
    highlight: false,
  },
  {
    name: 'Visibility Boost',
    price: '$750',
    period: 'once-off',
    detail: 'GBP optimisation, SEO fixes, conversion review and a Digest spotlight for existing sites.',
    href: '/packages/visibility-boost',
    highlight: false,
  },
  {
    name: 'Growth Partner',
    price: '$1,999',
    period: '/ month',
    detail: 'Ongoing local SEO, content, Testimo reviews, quarterly shoots and Digest features. No lock-in.',
    href: '/packages/growth-partner',
    highlight: false,
  },
] as const;

const caseStudies = [
  {
    name: 'Tiny Moves',
    href: '/work/tiny-moves',
    image: '/work/tiny-moves/homepage.png',
    imageAlt: 'Tiny Moves custom website homepage',
    tag: 'Custom build · Newcastle',
    summary:
      'Bespoke site for a children\'s music and movement program with venues in New Lambton, Adamstown and Belmont. Self-managed Sanity content, multi-venue booking, 90+ Lighthouse score.',
  },
  {
    name: 'Seed to Sleep',
    href: '/work/seed-to-sleep',
    image: '/work/seed-to-sleep/homepage.jpg',
    imageAlt: 'Rebuilt Seed to Sleep homepage',
    tag: 'Website rebuild · Newcastle',
    summary:
      'Rebuild for Anna Spiteri\'s sleep consultancy with clearer packages, secure guide downloads and online payments — so the next step for parents is obvious.',
  },
] as const;

const audiencePoints = [
  'Your site is slow or confusing, and visitors leave before they enquire.',
  'You are stuck on a template that looks like everyone else.',
  'You need a destination that supports SEO, Digest campaigns and ads.',
] as const;

const suburbs = [
  'Merewether',
  'Hamilton',
  'Charlestown',
  'Warners Bay',
  'Belmont',
  'Mayfield',
  'New Lambton',
  'Adamstown',
] as const;

export default function WebDesignNewcastlePage() {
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
            Web Design Newcastle NSW
          </li>
        </ol>
      </nav>

      {/* Hero */}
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
              Web design · Newcastle NSW
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              Web design for Newcastle small businesses.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Digest Studio is a Newcastle-based web design studio for local small
              businesses. Fast, conversion-focused websites that locals can find and
              act on — backed by Newcastle Digest.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Link href="/visibility-audit" className="ds-btn-primary">
                Take the Free Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                Or get in touch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="text-[13px] text-white/35">
              From $2,500 · Typically live in 14 days · Mobile-first · SEO foundations included
            </p>
          </div>
        </div>
      </section>

      {/* Opening answer */}
      <section className="ds-section !pb-16 md:!pb-20">
        <div className="ds-container max-w-3xl">
          <h2 className="ds-h2 mb-5">
            Who builds websites for small businesses in Newcastle?
          </h2>
          <p className="ds-lede mb-5">
            We do. Digest Studio designs and builds custom websites for businesses
            across Newcastle and Lake Macquarie — trades, hospitality, health,
            professional services and destination brands that need more than a DIY
            template.
          </p>
          <p className="ds-lede">
            Because we also run Newcastle Digest (7,500+ local subscribers), your
            site can sit beside local SEO, reviews and owned-media reach — not just
            look good on launch day. Full service detail is on{' '}
            <Link
              href="/services/website-development"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              website development
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="ds-eyebrow">What&apos;s included</span>
            <h2 className="ds-h2 mb-4">What you get when we build your site</h2>
            <p className="ds-lede">
              The same inclusions published on our website development service —
              without the agency waffle.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {inclusions.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="ds-card p-7 md:p-8">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/[0.04]">
                    <Icon className="h-5 w-5 stroke-[1.5] text-accent" />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-bold tracking-tight text-accent">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-accent/55">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="ds-container">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="ds-eyebrow">Pricing</span>
            <h2 className="ds-h2 mb-4">What does it cost?</h2>
            <p className="ds-lede">
              Exact prices already published on our packages and website service
              pages. Bigger or ecommerce builds are quoted on scope.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {pricingRows.map((row) => (
              <Link
                key={row.name}
                href={row.href}
                className={`ds-card-interactive group flex flex-col p-6 md:p-7 ${
                  row.highlight ? 'border-primary/30 ring-1 ring-primary/15' : ''
                }`}
              >
                <div className="mb-6 flex items-start justify-between gap-3">
                  <h3 className="font-heading text-lg font-bold tracking-tight text-accent">
                    {row.name}
                  </h3>
                  {row.highlight && (
                    <span className="shrink-0 rounded-lg bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Websites
                    </span>
                  )}
                </div>
                <div className="mb-4">
                  <span className="font-heading text-3xl font-bold tracking-tight text-accent">
                    {row.price}
                  </span>
                  <span className="ml-1.5 text-[13px] text-accent/40">{row.period}</span>
                </div>
                <p className="mb-6 flex-1 text-[14px] leading-relaxed text-accent/55">
                  {row.detail}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent/45 transition-colors group-hover:text-primary">
                  View details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-8 text-[14px] text-accent/45 md:text-[15px]">
            Longer breakdown:{' '}
            <Link
              href="/blog/how-much-does-a-website-cost-for-a-newcastle-small-business-in-2026"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              How much does a website cost for a Newcastle small business in 2026?
            </Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container">
          <div className="mb-10 md:mb-14">
            <span className="ds-eyebrow">Process</span>
            <h2 className="ds-h2">How it works</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="mb-4 font-heading text-4xl font-bold tabular-nums text-primary/20">
                  0{i + 1}
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold tracking-tight text-accent">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-accent/55">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="ds-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="ds-eyebrow">Who it&apos;s for</span>
            <h2 className="ds-h2 mb-5">
              Built for Newcastle &amp; Lake Macquarie operators.
            </h2>
            <p className="ds-lede mb-6">
              Including suburbs such as {suburbs.slice(0, -1).join(', ')} and{' '}
              {suburbs[suburbs.length - 1]}. We also work across Port Stephens,
              Maitland and the wider Hunter.
            </p>
          </div>
          <ul className="space-y-5 lg:col-span-7 lg:pt-10">
            {audiencePoints.map((item) => (
              <li
                key={item}
                className="border-l-2 border-primary pl-5 text-[15px] leading-relaxed text-accent/70 md:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case studies — visual cards */}
      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="ds-eyebrow">Case studies</span>
            <h2 className="ds-h2 mb-4">Newcastle websites we have built</h2>
            <p className="ds-lede">
              Real local projects — facts taken only from the published work pages.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {caseStudies.map((study) => (
              <Link
                key={study.name}
                href={study.href}
                className="ds-card-interactive group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f4f5]">
                  <Image
                    src={study.image}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent/35">
                    {study.tag}
                  </span>
                  <h3 className="mb-3 font-heading text-xl font-bold tracking-tight text-accent md:text-2xl">
                    {study.name}
                  </h3>
                  <p className="mb-6 flex-1 text-[14px] leading-relaxed text-accent/55 md:text-[15px]">
                    {study.summary}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent/45 transition-colors group-hover:text-primary">
                    Read the case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-t border-[#ececec] bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="ds-eyebrow">Client feedback</span>
          <TestimonialQuote context="website-seo" />
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center md:mb-12">
            <span className="ds-eyebrow">FAQ</span>
            <h2 className="ds-h2">Questions Newcastle buyers ask</h2>
          </div>
          <div>
            {WEB_DESIGN_NEWCASTLE_FAQS.map((faq) => (
              <OfferFaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
          <p className="mt-10 text-center text-[14px] text-accent/45">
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

      {/* CTA */}
      <section className="border-t border-[#f0f0f0] px-6 py-20 md:py-28">
        <div className="ds-container">
          <div className="max-w-2xl">
            <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
              See where locals can&apos;t find you.
            </h2>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-accent/55 md:text-lg">
              Take the free visibility audit, or get in touch if you already know
              the website is the bottleneck.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/visibility-audit" className="ds-btn-primary">
                Take the Free Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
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
              href="/services/website-development"
              className="transition-colors hover:text-primary"
            >
              Website development
            </Link>
            <Link
              href="/local-seo-newcastle-nsw"
              className="transition-colors hover:text-primary"
            >
              Local SEO Newcastle
            </Link>
            <Link
              href="/visibility-audit"
              className="transition-colors hover:text-primary"
            >
              Free visibility audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

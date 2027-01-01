import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import {
  breadcrumbSchema,
  faqPageSchema,
  foundsideOrganization,
  serviceSchema,
} from '@/lib/schema';
import { ENTITY_IDS, FOUNDSIDE, SITE_URL } from '@/lib/business';
import { OfferFaqItem } from '@/components/FaqAccordion';

export const metadata: Metadata = pageMetadata({
  title: 'AI Search Optimisation Newcastle | Digest Studio',
  description:
    'How Newcastle businesses get recommended in ChatGPT and Google AI Overviews. Specialist managed AI search through Foundside, alongside Digest Studio marketing.',
  path: '/services/ai-search-optimisation',
  absoluteTitle: true,
  ogTitle: 'AI Search Optimisation Newcastle | Digest Studio',
});

const faqs = [
  {
    question: 'What is Answer Engine Optimisation?',
    answer:
      'Answer Engine Optimisation (AEO) focuses on making your business information clear, accurate and useful enough to be selected when AI systems and answer engines summarise or recommend providers. It builds on traditional SEO rather than replacing it.',
  },
  {
    question: 'What is Generative Engine Optimisation?',
    answer:
      'Generative Engine Optimisation (GEO) focuses on how generative AI systems assemble answers from websites, reviews, directories and other sources. The practical work still centres on clarity, credibility, crawlability and useful content.',
  },
  {
    question: 'What is the difference between SEO and AEO?',
    answer:
      'SEO improves visibility in traditional search results. AEO improves the chance that answer engines and AI assistants can correctly understand and cite your business when people ask conversational questions. They are complementary disciplines.',
  },
  {
    question: 'Who delivers managed AI search optimisation?',
    answer:
      'Dedicated managed AI search optimisation, AI visibility audits and recommendation monitoring are delivered through Foundside, Digest Media\'s specialist AI search agency. Digest Studio remains the broader digital marketing business and can incorporate AI search considerations within wider marketing engagements.',
  },
  {
    question: 'Can you guarantee that ChatGPT recommends my business?',
    answer:
      'No. AI recommendations, citations and rankings cannot be guaranteed. Models change, sources vary, and results depend on many factors outside any agency\'s control. The work focuses on improving foundations that make accurate recommendations more likely.',
  },
  {
    question: 'Does my business still need traditional SEO?',
    answer:
      'Yes. Strong technical SEO, local search foundations and useful pages remain essential. AI search optimisation complements traditional SEO; it does not replace Google Business Profile work, local SEO or quality website content.',
  },
  {
    question: 'When should I choose Digest Studio vs Foundside?',
    answer:
      'Choose Digest Studio when you need broader marketing support such as websites, local SEO, content, paid ads, reputation or local advertising. Choose Foundside when you need specialist managed AI search optimisation, AI visibility audits or ongoing AI recommendation monitoring.',
  },
  {
    question: 'Can AI search work sit alongside an existing Digest Studio engagement?',
    answer:
      'Yes. Digest Studio can incorporate AI search considerations within broader marketing work. When a dedicated managed AI search engagement is the right fit, that work is directed to Foundside so each business stays focused on what it owns.',
  },
] as const;

const schemas = [
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'AI Search Optimisation', path: '/services/ai-search-optimisation' },
  ]),
  serviceSchema(
    'AI Search Optimisation',
    'Specialist AI search optimisation delivered through Foundside, Digest Media\'s dedicated AI search agency, introduced here as a complementary capability alongside Digest Studio marketing.',
    '/services/ai-search-optimisation',
    {
      serviceType: 'AI Search Optimisation',
      provider: {
        '@type': 'Organization',
        '@id': ENTITY_IDS.foundside,
        name: FOUNDSIDE.name,
        url: FOUNDSIDE.url,
      },
    },
  ),
  {
    '@context': 'https://schema.org',
    ...foundsideOrganization,
  },
  faqPageSchema(faqs, `${SITE_URL}/services/ai-search-optimisation`),
];

export default function AiSearchOptimisationPage() {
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
            AI Search Optimisation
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
              Newcastle · Through Foundside · AEO · GEO
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              AI search optimisation for Newcastle businesses, through Foundside.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Digest Studio works alongside Foundside, our specialist AI search
              optimisation business, to help Newcastle and Australian businesses
              improve how they appear when customers use AI to research and compare
              providers.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <a
                href={FOUNDSIDE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-accent"
              >
                Explore Foundside
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={FOUNDSIDE.freeCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                Get a free AI visibility check
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="text-[13px] text-white/35">
              Foundside is Digest Media&apos;s specialist AI search agency · Complements
              Digest Studio marketing
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            What is AI search optimisation?
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            AI search optimisation is the practice of improving how clearly and
            credibly your business can be understood by traditional search engines
            and AI systems that generate answers, summaries and recommendations.
          </p>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            It sits alongside SEO, Answer Engine Optimisation (AEO) and Generative
            Engine Optimisation (GEO). In practical terms, that means stronger
            technical foundations, clearer business identity, answer-first content
            and trustworthy external signals, not keyword stuffing or unsupported
            claims.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            For a deeper look at how Foundside approaches the work, see{' '}
            <a
              href={FOUNDSIDE.servicesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Foundside services
            </a>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            How Newcastle businesses get recommended by AI
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            When someone asks ChatGPT, Google AI Overviews or similar tools for a
            plumber in Newcastle, a cafe near Lake Macquarie, or who to trust for a
            local service, those systems lean on public information they can
            reconcile: your website, Google Business Profile, reviews, directories and
            other credible mentions. If that picture is thin, inconsistent or
            missing local detail, you are harder to recommend accurately.
          </p>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            The honest work looks familiar. Clear service pages for Newcastle and
            nearby suburbs, consistent name and contact details, genuine reviews,
            and content that answers how locals actually ask questions. Digest Studio
            strengthens those foundations through websites,{' '}
            <Link
              href="/local-seo-newcastle-nsw"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              local SEO
            </Link>
            , content and{' '}
            <Link
              href="/services/reputation-management"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              reputation management
            </Link>
            . Specialist managed AI search optimisation, AI visibility audits and
            recommendation monitoring sit with Foundside.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            Recommendations, citations and rankings cannot be guaranteed. Models
            change, sources vary, and outcomes depend on factors outside any
            agency&apos;s control. The goal is clearer foundations that make accurate
            recommendations more likely, not hype about being first forever.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            How AI search fits a broader marketing strategy
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Customers still find businesses through websites, Google Search, Maps,
            reviews, content and advertising. AI-assisted discovery sits on top of
            those foundations. If your service pages are thin, your business
            information is inconsistent, or your local SEO is weak, AI systems have
            less reliable material to work with.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            Digest Studio helps with the broader system: websites, traditional and
            local SEO, content, reputation, paid media and local advertising through
            Newcastle Digest. Foundside focuses on specialist managed AI search
            optimisation when that is the priority engagement.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            Traditional SEO and AI search
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Traditional SEO improves how people find you in search results and Maps.
            AI search optimisation improves how clearly answer engines and generative
            systems can interpret, cite and recommend your business. They reinforce
            each other; neither replaces the other.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-accent/60">
            <li>
              <Link
                href="/local-seo-newcastle-nsw"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Local SEO Newcastle NSW
              </Link>{' '}
              - Maps, GBP and local search foundations with Digest Studio
            </li>
            <li>
              <Link
                href="/services/advanced-seo"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Advanced SEO
              </Link>{' '}
              - deeper technical, content and authority work with Digest Studio
            </li>
            <li>
              <a
                href={FOUNDSIDE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Foundside
              </a>{' '}
              - specialist managed AI search optimisation
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Choosing the right path
            </span>
            <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
              When to use Digest Studio or Foundside.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#ececec] bg-white p-7 md:p-8">
              <h3 className="mb-3 font-heading text-lg font-bold tracking-tight text-accent">
                Broader marketing support
              </h3>
              <p className="mb-4 text-[14px] leading-relaxed text-accent/55">
                Choose Digest Studio when you need websites, local SEO, content,
                paid advertising, reputation management, local advertising or a
                joined-up marketing strategy. AI search considerations can still sit
                inside that wider work.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-primary"
              >
                View Digest Studio services
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-2xl border border-[#ececec] bg-white p-7 md:p-8">
              <h3 className="mb-3 font-heading text-lg font-bold tracking-tight text-accent">
                Specialist managed AI search
              </h3>
              <p className="mb-4 text-[14px] leading-relaxed text-accent/55">
                Choose Foundside when you need dedicated AI search optimisation, AI
                visibility audits, recommendation monitoring, AEO or GEO research and
                ongoing specialist implementation.
              </p>
              <a
                href={FOUNDSIDE.servicesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-primary"
              >
                Explore Foundside services
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            About Foundside
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Foundside is Digest Media&apos;s dedicated specialist AI search
            optimisation agency. It is a related brand within the same group as
            Digest Studio, Newcastle Digest and Testimo - not an unrelated third-party
            endorsement.
          </p>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Digest Studio remains the broader digital marketing business. Dedicated
            AI search engagements are directed to Foundside so each brand stays clear
            about what it owns.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-accent/60">
            <li>
              <a
                href={FOUNDSIDE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                foundside.com.au
              </a>
            </li>
            <li>
              <a
                href={FOUNDSIDE.servicesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Foundside services
              </a>
            </li>
            <li>
              <a
                href={FOUNDSIDE.freeCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Free AI visibility check
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            Frequently asked questions
          </h2>
          <div className="border-t border-[#ececec]">
            {faqs.map((faq) => (
              <OfferFaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
          <p className="mt-8 text-[14px] leading-relaxed text-accent/45">
            Important: AI recommendations, citations and rankings cannot be
            guaranteed. Outcomes depend on competition, model behaviour and factors
            outside any agency&apos;s control.
          </p>
        </div>
      </section>

      <section className="border-t border-[#ececec] bg-accent px-6 py-20 text-white md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-3 font-heading text-2xl font-bold tracking-tight md:text-3xl">
              Ready for specialist AI search support?
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-white/55">
              Explore Foundside for managed AI search optimisation, or start with a
              free AI visibility check. For broader marketing support, stay with
              Digest Studio.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:items-end">
            <a
              href={FOUNDSIDE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-accent"
            >
              Explore Foundside
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={FOUNDSIDE.freeCheckUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-white/55 underline underline-offset-4 hover:text-white"
            >
              Get a free AI visibility check
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

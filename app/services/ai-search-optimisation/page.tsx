import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
} from '@/lib/schema';
import { BUSINESS, SITE_URL } from '@/lib/business';
import { OfferFaqItem } from '@/components/FaqAccordion';

export const metadata: Metadata = pageMetadata({
  title: 'AI Search Optimisation Newcastle | AEO & GEO | Digest Studio',
  description:
    'Digest Studio helps Newcastle businesses improve discoverability across traditional and AI-powered search through technical SEO, useful content, entity clarity and credible authority.',
  path: '/services/ai-search-optimisation',
  absoluteTitle: true,
  ogTitle: 'AI Search Optimisation Newcastle | AEO & GEO | Digest Studio',
});

const CAL = BUSINESS.strategyCallUrl;

const capabilities = [
  {
    title: 'AI search visibility assessments',
    description:
      'A practical review of how clearly your business appears across search results, AI answers and recommendation-style prompts relevant to your category.',
  },
  {
    title: 'Buyer question and prompt research',
    description:
      'Identify the questions customers ask when researching services like yours, then map those questions to pages, answers and proof points.',
  },
  {
    title: 'Competitor recommendation analysis',
    description:
      'Understand which businesses are currently being mentioned or cited for key prompts, and what evidence those systems appear to rely on.',
  },
  {
    title: 'Technical SEO and crawler accessibility',
    description:
      'Improve crawlability, indexing, structured data accuracy and page clarity so search engines and AI systems can interpret your content reliably.',
  },
  {
    title: 'Business entity optimisation',
    description:
      'Strengthen consistent business identity across your website, profiles and citations so your business is easier to recognise as a distinct local entity.',
  },
  {
    title: 'Answer-first content development',
    description:
      'Create clear, useful pages that answer real customer questions directly before expanding into supporting detail.',
  },
  {
    title: 'Service page optimisation',
    description:
      'Tighten commercial pages so they explain what you do, who you serve, where you operate and how engagement works.',
  },
  {
    title: 'Reputation and citation opportunity research',
    description:
      'Identify credible places where accurate business mentions, reviews and references can support trust and discoverability.',
  },
  {
    title: 'Visibility monitoring and reporting',
    description:
      'Track meaningful changes over time without pretending AI recommendations can be guaranteed or perfectly attributed.',
  },
] as const;

const processSteps = [
  {
    title: 'Establish a visibility baseline',
    description:
      'Review current search presence, content gaps, entity clarity and how your business appears across relevant prompts and queries.',
  },
  {
    title: 'Identify content, technical and authority gaps',
    description:
      'Prioritise the issues most likely to affect traditional rankings and AI answer inclusion for your service category.',
  },
  {
    title: 'Implement prioritised improvements',
    description:
      'Fix technical and on-page foundations first, then improve the pages and business information AI systems and search engines rely on.',
  },
  {
    title: 'Build useful content and credible recognition',
    description:
      'Publish answer-led service content and pursue accurate external mentions where they genuinely support local authority.',
  },
  {
    title: 'Monitor changes over time',
    description:
      'Review progress, refine priorities and report what changed - including limitations in measuring AI referral and citation behaviour.',
  },
] as const;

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
      'SEO improves visibility in traditional search results. AEO improves the chance that answer engines and AI assistants can correctly understand and cite your business when people ask conversational questions. Digest Studio treats them as complementary.',
  },
  {
    question: 'Can you guarantee that ChatGPT recommends my business?',
    answer:
      'No. AI recommendations, citations and rankings cannot be guaranteed. Models change, sources vary, and local results depend on many factors outside any agency’s control. We focus on improving the foundations that make accurate recommendations more likely.',
  },
  {
    question: 'How do you measure AI search visibility?',
    answer:
      'We combine traditional search metrics with practical checks against relevant prompts, referral signals where identifiable, and content or entity improvements that support clearer business representation. Not all AI-influenced visits can be attributed.',
  },
  {
    question: 'How long does AI search optimisation take?',
    answer:
      'Useful foundation work can begin quickly, but meaningful visibility changes usually take ongoing effort over months. Timelines depend on your current website, competition and content quality.',
  },
  {
    question: 'Does my business still need traditional SEO?',
    answer:
      'Yes. Strong technical SEO, local search foundations and useful pages remain essential. AI search optimisation complements traditional SEO; it does not replace Google Business Profile work, local SEO or quality website content.',
  },
  {
    question: 'Can AI search optimisation be included in an existing marketing engagement?',
    answer:
      'Yes. It can sit alongside Local SEO, Advanced SEO, website work or Growth Partner. Scope is agreed after a strategy call so the work matches your current foundations and priorities.',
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
    'AI search optimisation for Newcastle businesses covering AEO, GEO, technical SEO, entity clarity and answer-first content.',
    '/services/ai-search-optimisation',
    { serviceType: 'AI Search Optimisation' },
  ),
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
              AI Search · AEO · GEO
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              AI Search Optimisation for Newcastle Businesses
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              A practical engagement for Newcastle businesses that need clearer
              websites, stronger local search foundations and better readiness for
              AI-assisted discovery - without guaranteed rankings or AI
              recommendations.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <a
                href={CAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-accent"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/growth-audit"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/55 transition-colors hover:text-white"
              >
                Get a free growth audit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="text-[13px] text-white/35">
              Complements Local SEO and Advanced SEO · No guaranteed AI
              recommendations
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
            and trustworthy external signals - not keyword stuffing or unsupported
            claims.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            For Newcastle businesses, this usually builds on{' '}
            <Link
              href="/local-seo-newcastle-nsw"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              local SEO
            </Link>{' '}
            and can extend into{' '}
            <Link
              href="/services/advanced-seo"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              advanced SEO
            </Link>{' '}
            when competitive terms and authority work matter.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            Why AI search visibility matters
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Customers increasingly use conversational search and AI-generated
            answers to research products, services and local businesses before they
            click a traditional results page.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            If your website, Google presence, reviews and service pages are unclear
            or inconsistent, AI systems and search engines have less reliable
            material to work with. Improving those foundations helps people -
            and the systems they use - understand what you offer, where you operate
            and why you are a credible option.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              What Digest Studio can help with
            </span>
            <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
              Practical work, not vague AI promises.
            </h2>
            <p className="text-base leading-relaxed text-accent/50 md:text-lg">
              AI search optimisation at Digest Studio is grounded in useful content,
              accurate business information and technical clarity.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#ececec] bg-white p-7 md:p-8"
              >
                <h3 className="mb-3 font-heading text-lg font-bold tracking-tight text-accent">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-accent/55">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 md:mb-14">
            <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              How the process works
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
              A clear methodology.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-5">
            {processSteps.map((step, i) => (
              <div key={step.title}>
                <div className="mb-4 font-heading text-4xl font-bold tabular-nums text-primary/20">
                  0{i + 1}
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold tracking-tight text-accent">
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

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            How this relates to Local SEO and Advanced SEO
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            AI search optimisation complements traditional SEO rather than replacing
            it. Local SEO remains the foundation for Google Search and Maps
            visibility in Newcastle and the Hunter. Advanced SEO goes deeper on
            technical work, content clusters and authority for competitive terms.
          </p>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            This page focuses specifically on helping businesses become clearer,
            more citable and more useful across AI-assisted discovery - using the
            same evidence-based foundations that support strong SEO.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-accent/60">
            <li>
              <Link
                href="/local-seo-newcastle-nsw"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Local SEO Newcastle NSW
              </Link>{' '}
              - Maps, GBP and local search foundations
            </li>
            <li>
              <Link
                href="/services/advanced-seo"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Advanced SEO
              </Link>{' '}
              - deeper technical, content and authority work
            </li>
            <li>
              <Link
                href="/services/reputation-management"
                className="font-medium text-accent underline underline-offset-4 hover:text-primary"
              >
                Reputation management
              </Link>{' '}
              - reviews and trust signals via Testimo
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            What the proposed engagement includes
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Digest Studio scopes AI search optimisation as a practical marketing
            engagement, not a research paper. After a strategy call or growth audit,
            work typically focuses on the highest-priority gaps for your business:
            technical and crawl issues, unclear service pages, inconsistent business
            information, weak answers to buyer questions, and missing trust signals.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            Deliverables are agreed before work starts. Pricing is not published as a
            fixed package on this page. The engagement can stand alone or sit inside
            an existing{' '}
            <Link
              href="/packages/growth-partner"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Growth Partner
            </Link>
            ,{' '}
            <Link
              href="/local-seo-newcastle-nsw"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Local SEO
            </Link>{' '}
            or{' '}
            <Link
              href="/services/advanced-seo"
              className="font-medium text-accent underline underline-offset-4 hover:text-primary"
            >
              Advanced SEO
            </Link>{' '}
            engagement.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-accent md:text-[2.25rem]">
            Who is AI search optimisation suitable for?
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/60 md:text-base">
            Digest Studio works with local service businesses, professional
            services, hospitality, and health and wellness businesses that want to
            be easier to find and trust - including when customers research through
            AI-assisted tools.
          </p>
          <p className="text-[15px] leading-relaxed text-accent/60 md:text-base">
            It is especially relevant if your website under-explains what you do,
            your service pages are thin, your business information is inconsistent
            across the web, or you already have local SEO foundations and want the
            next layer of clarity for AI discovery.
          </p>
        </div>
      </section>

      <section className="border-t border-[#f0f0f0] px-6 py-16 md:py-20">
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
            guaranteed. Digest Studio improves the foundations that support accurate
            discovery; outcomes always depend on competition, model behaviour and
            factors outside our control.
          </p>
        </div>
      </section>

      <section className="border-t border-[#ececec] bg-accent px-6 py-20 text-white md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-3 font-heading text-2xl font-bold tracking-tight md:text-3xl">
              Want a clearer view of your AI search readiness?
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-white/55">
              Book a free strategy call, or start with a growth audit. We will look
              at your current foundations and whether AI search optimisation belongs
              in the next stage of work.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:items-end">
            <a
              href={CAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-accent"
            >
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/growth-audit"
              className="text-[14px] font-medium text-white/55 underline underline-offset-4 hover:text-white"
            >
              Or get a free growth audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

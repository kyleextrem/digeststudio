import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { OfferFaqItem } from '@/components/FaqAccordion';
import { localBusinessSchema } from '@/lib/schema';
import { WEB_DESIGN_NEWCASTLE_FAQS } from '@/lib/web-design-newcastle';

const CAL = 'https://cal.com/digest/digest-studio';

const caseStudies = [
  {
    name: 'Tiny Moves',
    href: '/work/tiny-moves',
    image: '/work/tiny-moves/homepage.png',
    imageAlt: 'Tiny Moves custom website homepage',
    tag: 'Custom build, Newcastle',
    summary:
      'A bespoke site for Tiny Moves, a Newcastle children\'s music and movement program with classes in New Lambton, Adamstown and Belmont. Built for self-managed Sanity content, multi-venue booking and a 90+ Lighthouse performance score.',
  },
  {
    name: 'Seed to Sleep',
    href: '/work/seed-to-sleep',
    image: '/work/seed-to-sleep/homepage.jpg',
    imageAlt: 'Rebuilt Seed to Sleep homepage',
    tag: 'Website rebuild, Newcastle',
    summary:
      'A rebuild for Seed to Sleep, Anna Spiteri\'s Newcastle sleep consultancy. Clearer packages, secure guide downloads and online payments, so parents know what to do next.',
  },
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
              Web design, Newcastle NSW
            </span>
            <h1 className="mb-6 font-heading text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem]">
              Web design for Newcastle small businesses.
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/55 md:text-xl">
              Digest Studio is a Newcastle-based studio that builds websites for
              local small businesses. Clear, fast sites that locals can find,
              understand and act on, backed by Newcastle Digest.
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
              Custom websites from $2,500. Typically live in around two weeks.
            </p>
          </div>
        </div>
      </section>

      <section className="ds-section !pb-16 md:!pb-20">
        <div className="ds-container max-w-3xl">
          <h2 className="ds-h2 mb-5">
            How we build websites for Newcastle businesses
          </h2>
          <p className="ds-lede mb-5">
            Most of the work is for operators across Newcastle and Lake Macquarie
            who have outgrown a DIY builder, or never had a site that earned its
            keep. Trades, hospitality, health and professional services show up
            most often. We also work across Port Stephens, Maitland and the wider
            Hunter when the fit is right.
          </p>
          <p className="ds-lede mb-5">
            A custom Digest Studio site is usually four to seven pages, coded for
            your business rather than dragged out of a theme. We write
            conversion-focused copy, connect forms to how you actually take
            enquiries, and include SEO foundations from day one: clean URLs,
            meta, headings and mobile performance. Most projects launch in around
            two weeks once content and access are ready.
          </p>
          <p className="ds-lede">
            Because we also run Newcastle Digest (7,500+ local subscribers), the
            website is built to sit beside local search, reviews and owned-media
            reach, not as a one-off brochure. More detail lives on{' '}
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

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="ds-container max-w-3xl">
          <span className="ds-eyebrow">Pricing</span>
          <h2 className="mb-5 font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
            Custom websites from $2,500
          </h2>
          <p className="mb-8 text-base leading-relaxed text-accent/55 md:text-lg">
            That typically covers four to seven pages, SEO-ready structure,
            conversion-focused copy, forms and booking hooks, and 14 days of
            support after launch. Bigger builds are quoted on scope. You get a
            clear figure before anything starts.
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
        <div className="ds-container">
          <div className="mb-10 max-w-2xl md:mb-12">
            <span className="ds-eyebrow">Work</span>
            <h2 className="ds-h2 mb-4">Newcastle websites we have built</h2>
            <p className="ds-lede">
              Two local projects from the published work pages.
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

      <section className="border-t border-[#f0f0f0] bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 md:mb-12">
            <span className="ds-eyebrow">FAQ</span>
            <h2 className="ds-h2">Common questions</h2>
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
              Ready to talk about a Newcastle website?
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
          </div>
        </div>
      </section>
    </div>
  );
}

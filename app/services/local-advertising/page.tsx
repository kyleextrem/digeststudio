import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';

export const metadata: Metadata = pageMetadata({
  title: 'Local Advertising Newcastle',
  description:
    'Reach thousands of Newcastle locals through Newcastle Digest, owned media and strategic local campaigns.',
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
];

export default function LocalAdvertisingPage() {
  return (
    <div className="pt-20">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <nav
        className="border-b border-accent/5 px-6 py-6"
        aria-label="Breadcrumb"
      >
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-sm font-medium text-accent/50">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li>
            <Link href="/services" className="transition-colors hover:text-primary">
              Services
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li className="font-bold text-accent" aria-current="page">
            Local Advertising
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden bg-accent px-6 py-28 text-white md:py-32">
        <div className="absolute right-0 top-0 h-full w-1/3 translate-x-1/2 -skew-x-12 bg-primary/10" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-6 block text-sm font-bold uppercase tracking-widest text-primary">
              Local Advertising
            </span>
            <h1 className="mb-8 font-heading text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Reach Newcastle locals{' '}
              <span className="text-primary italic">where they already look.</span>
            </h1>
            <p className="mb-12 max-w-2xl text-xl leading-relaxed text-white/60">
              Local advertising through Digest Studio means placing your offer in
              front of Newcastle Digest readers and supporting campaigns that use
              owned media rather than rented attention alone.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 rounded-2xl bg-primary px-10 py-5 text-lg font-bold text-white transition-all hover:bg-white hover:text-accent"
            >
              Advertise locally
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-heading text-2xl font-bold tracking-tight text-accent md:text-3xl">
            What does local advertising involve at Digest Studio?
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-accent/55 md:text-base">
            Local advertising here centres on Newcastle Digest placements and related
            owned-media campaigns. The aim is to put a clear offer in front of local
            readers who already open the Digest, then connect that attention back to a
            useful website, search presence and follow-up process.
          </p>
          <p className="mb-8 text-[15px] leading-relaxed text-accent/55 md:text-base">
            It is available through packages such as{' '}
            <Link
              href="/packages/visibility-boost"
              className="font-semibold text-accent underline underline-offset-4 hover:text-primary"
            >
              Visibility Boost
            </Link>
            ,{' '}
            <Link
              href="/packages/local-launch-pack"
              className="font-semibold text-accent underline underline-offset-4 hover:text-primary"
            >
              Local Launch Pack
            </Link>{' '}
            and{' '}
            <Link
              href="/packages/growth-partner"
              className="font-semibold text-accent underline underline-offset-4 hover:text-primary"
            >
              Growth Partner
            </Link>
            . Learn more in the{' '}
            <Link
              href="/brands/newcastle-digest"
              className="font-semibold text-primary underline underline-offset-4 hover:no-underline"
            >
              Newcastle Digest
            </Link>{' '}
            brand story or the{' '}
            <Link
              href="/faq#newcastle-digest"
              className="font-semibold text-accent underline underline-offset-4 hover:text-primary"
            >
              Digest FAQ
            </Link>
            .
          </p>
          <Link
            href="/services"
            className="text-sm font-bold uppercase tracking-widest text-accent/50 transition-colors hover:text-primary"
          >
            ← All Services
          </Link>
        </div>
      </section>
    </div>
  );
}

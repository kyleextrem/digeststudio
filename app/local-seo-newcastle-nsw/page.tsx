import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { localBusinessSchema, serviceSchema } from '@/lib/schema';
import TestimonialQuote from '@/components/TestimonialQuote';

const SERVICE_NAME = 'Local SEO';
const LOCATION = 'Newcastle';

const schema = serviceSchema(
    'Local SEO Newcastle NSW',
    'Local SEO for Newcastle NSW businesses. Google Business Profile optimisation, local citations, and geo-targeted content that gets you into the map pack.',
);

const deliverables = [
    'Google Business Profile audit and optimisation',
    'Local citation building and consistency fixes',
    'Geo-targeted content that actually ranks for Hunter Region searches',
    'Review generation via Testimo, our own review automation tool',
    'A summary report showing exactly what changed and why',
] as const;

export default function LocalSeoNewcastlePage() {
    return (
        <div className="pt-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            <nav className="px-6 py-6 border-b border-accent/5" aria-label="Breadcrumb">
                <ol className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm font-medium text-accent/50">
                    <li>
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    </li>
                    <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                    <li>
                        <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
                    </li>
                    <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                    <li className="text-accent font-bold" aria-current="page">
                        {SERVICE_NAME} {LOCATION} NSW
                    </li>
                </ol>
            </nav>

            <section className="bg-accent py-32 px-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-6 block">
                            {SERVICE_NAME}, {LOCATION} NSW
                        </span>
                        <h1 className="text-h1 font-heading font-bold mb-8">
                            Local SEO for {LOCATION} NSW{' '}
                            <span className="text-primary italic">Businesses</span>
                        </h1>
                        <p className="text-2xl text-white/60 mb-12 leading-relaxed">
                            If your business shows up on page two for &lsquo;your service +
                            Newcastle,&rsquo; you&apos;re invisible. Most Newcastle businesses lose
                            customers to competitors with worse products but better Google visibility.
                            We fix that properly, not with keyword-stuffed filler.
                        </p>
                        <Link
                            href="/visibility-audit"
                            className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white hover:text-accent transition-all active:scale-95"
                        >
                            Take the Free Audit
                            <ArrowRight className="w-6 h-6" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-h2 font-heading font-bold text-accent mb-8">
                        Why &lsquo;Newcastle&rsquo; Alone Doesn&apos;t Work
                    </h2>
                    <p className="text-xl text-accent/70 leading-relaxed font-medium mb-8">
                        Search &lsquo;marketing agency Newcastle&rsquo; and you&apos;ll mostly get
                        results for Newcastle-upon-Tyne in the UK, a bigger, older market that
                        dominates the generic term globally. If your website and Google Business Profile
                        aren&apos;t explicitly telling Google you&apos;re Newcastle, NSW, you&apos;re
                        competing in a fight you can&apos;t win, for traffic that was never going to
                        call you anyway.
                    </p>
                    <p className="text-xl text-accent/70 leading-relaxed font-medium">
                        Local SEO done properly means every signal (your website copy, your
                        Google Business Profile, your citations) makes it unmistakable you&apos;re
                        a Hunter Region business, serving Hunter Region customers. That&apos;s the
                        difference between showing up in the map pack for someone standing in Newcastle
                        right now, and getting buried under agencies on the other side of the planet.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 border-b border-accent/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-accent mb-4">
                        What does local SEO involve?
                    </h2>
                    <p className="text-lg text-accent/70 leading-relaxed mb-4">
                        Local SEO helps a Newcastle business appear in Google Search and Maps when
                        nearby customers look for the service you provide. At Digest Studio it usually
                        covers Google Business Profile optimisation, consistent citations, useful
                        geo-targeted content and review generation.
                    </p>
                    <p className="text-lg text-accent/70 leading-relaxed">
                        It complements{' '}
                        <Link href="/services/ai-search-optimisation" className="text-primary font-semibold underline underline-offset-4 hover:no-underline">
                            AI search optimisation through Foundside
                        </Link>{' '}
                        and{' '}
                        <Link href="/services/advanced-seo" className="text-primary font-semibold underline underline-offset-4 hover:no-underline">
                            advanced SEO
                        </Link>
                        , rather than replacing them. Local SEO remains the foundation for map-pack
                        and nearby search visibility.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 bg-accent/5">
                <div className="max-w-3xl mx-auto">
                    <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
                        The Approach
                    </span>
                    <h2 className="text-h2 font-heading font-bold text-accent mb-6">
                        What Local SEO Actually Involves
                    </h2>
                    <p className="text-xl text-accent/60 mb-10 leading-relaxed">
                        Not backlink spam. Not 2,000-word blog posts nobody reads. Three things
                        that move the needle for a local business.
                    </p>

                    <h3 className="text-2xl font-heading font-bold mb-3 text-accent">
                        Google Business Profile, done right
                    </h3>
                    <p className="text-accent/60 font-medium leading-relaxed mb-8">
                        Correct categories, a service area that actually matches where you work
                        (not a polygon covering half the state), photos, regular posts, and a review
                        strategy that doesn&apos;t rely on luck. This is the single biggest lever for
                        showing up in the map pack. Most businesses have it half set up and wonder
                        why they&apos;re invisible.
                    </p>

                    <h3 className="text-2xl font-heading font-bold mb-3 text-accent">
                        Citations that match, exactly
                    </h3>
                    <p className="text-accent/60 font-medium leading-relaxed mb-8">
                        Your business name, phone number, and service area need to be identical
                        everywhere: your website, directories, socials. Inconsistent listings quietly
                        tell Google you&apos;re not a trustworthy business to surface.
                    </p>

                    <h3 className="text-2xl font-heading font-bold mb-3 text-accent">
                        Content that&apos;s actually about Newcastle
                    </h3>
                    <p className="text-accent/60 font-medium leading-relaxed">
                        Not &lsquo;we service the greater metropolitan area&rsquo;. Specific suburbs,
                        specific local context, written by someone who&apos;s actually here. Generic
                        AI-written filler doesn&apos;t build authority. Being genuinely useful to a
                        Newcastle reader does.
                    </p>
                </div>
            </section>

            {/* TODO: swap for Alley Electrical case study once live */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/30 rounded-[32px] p-8 md:p-12">
                        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
                            Proof, Not Promises
                        </span>
                        <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-accent">
                            We&apos;re running this playbook on ourselves
                        </h3>
                        <p className="text-lg text-accent/60 leading-relaxed mb-6">
                            We&apos;re currently running this exact process on our own business.
                            Digest Studio&apos;s Google visibility is being rebuilt in public, using
                            the same playbook we&apos;re offering you.
                        </p>
                        <div className="flex items-start gap-4 bg-white/60 rounded-2xl p-6 border border-primary/10">
                            <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                            <p className="text-accent font-bold text-lg">
                                See how we&apos;re building visibility in Newcastle:{' '}
                                <Link href="/work" className="text-primary underline underline-offset-4 hover:no-underline">
                                    check our work
                                </Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 bg-accent/5">
                <div className="max-w-3xl mx-auto">
                    <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
                        Deliverables
                    </span>
                    <h2 className="text-h2 font-heading font-bold text-accent mb-10">
                        What You Get
                    </h2>

                    <ul className="space-y-4">
                        {deliverables.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-4 text-lg text-accent/70 font-medium leading-relaxed"
                            >
                                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-12 text-lg text-accent/60 font-medium">
                        Want to see the full range of what we offer?{' '}
                        <Link href="/services" className="text-primary font-bold underline underline-offset-4 hover:no-underline">
                            View all services
                        </Link>.
                    </p>
                </div>
            </section>

            <section className="border-t border-[#ececec] bg-white px-6 py-20 md:py-24">
                <div className="mx-auto max-w-3xl">
                    <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                        Client feedback
                    </span>
                    <TestimonialQuote context="website-seo" />
                </div>
            </section>

            <section className="py-24 px-6 bg-primary/5">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-accent/5 border border-accent/10 rounded-[48px] p-12 md:p-20 text-center">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-accent mb-6">
                            Find Out Where You&apos;re Actually Ranking
                        </h2>
                        <p className="text-lg text-accent/60 mb-10 max-w-xl mx-auto">
                            Take the free 2-minute visibility audit and see exactly where Newcastle
                            locals can&apos;t find you, and what to fix first.
                        </p>
                        <Link
                            href="/visibility-audit"
                            className="inline-flex items-center gap-4 bg-primary text-white text-xl px-10 py-5 rounded-2xl font-bold hover:bg-accent hover:shadow-2xl hover:shadow-primary/20 transition-all active:scale-95"
                        >
                            Take the Free Audit
                            <ArrowRight className="w-6 h-6" />
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm font-bold uppercase tracking-widest">
                        <Link href="/services" className="text-accent/50 hover:text-primary transition-colors">
                            ← All Services
                        </Link>
                        <span className="text-accent/20">|</span>
                        <Link href="/services/ai-search-optimisation" className="text-accent/50 hover:text-primary transition-colors">
                            AI Search Optimisation
                        </Link>
                        <span className="text-accent/20">|</span>
                        <Link href="/visibility-audit" className="text-accent/50 hover:text-primary transition-colors">
                            Free Visibility Audit →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

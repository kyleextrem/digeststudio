import { client, urlFor } from '../../../lib/sanity';
import { postQuery, postSlugsQuery } from '../../../lib/queries';
import PortableText from '../../../components/PortableText';
import VisibilityAuditCTA from '../../../components/VisibilityAuditCTA';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articleSchema, breadcrumbSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/seo';
import AuthorByline from '@/components/AuthorByline';
import { absoluteUrl, FOUNDER, SITE_NAME } from '@/lib/business';

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

/** Strip a trailing brand suffix from Sanity titles so the root title.template does not double it. */
function displayTitle(raw: string): string {
  return raw.replace(new RegExp(`\\s*\\|\\s*${SITE_NAME}\\s*$`, 'i'), '').trim();
}

export async function generateStaticParams() {
  const slugs = await client.fetch(postSlugsQuery);
  return slugs.map((slug: string) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await client.fetch(postQuery, { slug });

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const title = displayTitle(post.title);
  const imageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : `${SITE_URL}/og-image.png`;
  const canonical = absoluteUrl(`/blog/${slug}`);

  return {
    title,
    description: post.excerpt,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: post.excerpt,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'en_AU',
      type: 'article',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await client.fetch(postQuery, { slug });

  if (!post) {
    notFound();
  }

  const imageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).url()
    : undefined;

  const dateModified = post._updatedAt || post.publishedAt;
  const topics: string[] = Array.isArray(post.topics) ? post.topics : [];
  const title = displayTitle(post.title);

  const schemas = [
    articleSchema({
      title,
      description: post.excerpt || title,
      path: `/blog/${slug}`,
      image: imageUrl,
      datePublished: post.publishedAt,
      dateModified,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: title, path: `/blog/${slug}` },
    ]),
  ];

  return (
    <article className="px-6 pb-32 pt-32">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="mx-auto max-w-3xl">
        <header className="mb-12">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm font-bold uppercase tracking-widest text-primary">
            {post.publishedAt && (
              <span>
                {new Date(post.publishedAt).toLocaleDateString('en-AU', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            )}
            <span className="text-accent/25" aria-hidden="true">
              ·
            </span>
            <Link
              href={FOUNDER.aboutPath}
              className="normal-case tracking-normal text-accent/55 hover:text-primary"
            >
              {FOUNDER.name}
            </Link>
          </div>
          <h1 className="mb-8 font-heading text-4xl font-bold leading-tight text-accent md:text-6xl">
            {title}
          </h1>
          {post.mainImage && (
            <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-[32px]">
              <Image
                src={urlFor(post.mainImage).url()}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          )}
          {post.excerpt && (
            <p className="border-l-4 border-primary pl-8 text-2xl font-medium italic leading-relaxed text-accent/60">
              {post.excerpt}
            </p>
          )}
          {topics.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-[#ececec] px-3 py-1 text-[12px] font-medium text-accent/50"
                >
                  {topic}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="prose prose-lg max-w-none">
          <PortableText value={post.body} />
        </div>

        <AuthorByline
          publishedAt={post.publishedAt}
          modifiedAt={dateModified}
        />

        <p className="mt-12 text-[15px] text-accent/50">
          Related:{' '}
          <Link href="/services" className="underline underline-offset-4 hover:text-primary">
            Packages
          </Link>
          {' · '}
          <Link
            href="/services/ai-search-optimisation"
            className="underline underline-offset-4 hover:text-primary"
          >
            AI Search Optimisation
          </Link>
          {' · '}
          <Link href="/local-seo-newcastle-nsw" className="underline underline-offset-4 hover:text-primary">
            Local SEO
          </Link>
          {' · '}
          <Link href="/faq" className="underline underline-offset-4 hover:text-primary">
            FAQ
          </Link>
          {' · '}
          <Link href="/about" className="underline underline-offset-4 hover:text-primary">
            About {FOUNDER.givenName}
          </Link>
        </p>

        <VisibilityAuditCTA variant="blog" />
      </div>
    </article>
  );
}

import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/business';
import { client } from '../lib/sanity';
import { postSlugsQuery } from '../lib/queries';

type Freq = MetadataRoute.Sitemap[number]['changeFrequency'];

/**
 * Static commercial/editorial routes. lastmod is omitted for static pages
 * because reliable content modification dates are not tracked in-repo.
 * Blog posts use Sanity publishedAt when available.
 */
const staticRoutes: { path: string; freq: Freq; priority: number }[] = [
  { path: '', freq: 'weekly', priority: 1.0 },
  { path: '/services', freq: 'weekly', priority: 0.9 },
  { path: '/packages/visibility-boost', freq: 'weekly', priority: 0.9 },
  { path: '/packages/local-launch-pack', freq: 'weekly', priority: 0.9 },
  { path: '/packages/growth-partner', freq: 'weekly', priority: 0.9 },
  { path: '/services/website-development', freq: 'weekly', priority: 0.9 },
  { path: '/services/content-marketing', freq: 'weekly', priority: 0.9 },
  { path: '/services/paid-ads', freq: 'weekly', priority: 0.9 },
  { path: '/services/advanced-seo', freq: 'weekly', priority: 0.9 },
  { path: '/services/ai-search-optimisation', freq: 'weekly', priority: 0.9 },
  { path: '/services/reputation-management', freq: 'weekly', priority: 0.9 },
  { path: '/services/local-advertising', freq: 'weekly', priority: 0.9 },
  { path: '/about', freq: 'monthly', priority: 0.7 },
  { path: '/about-digest-studio', freq: 'monthly', priority: 0.8 },
  { path: '/work', freq: 'monthly', priority: 0.7 },
  { path: '/work/tiny-moves', freq: 'monthly', priority: 0.8 },
  { path: '/work/seed-to-sleep', freq: 'monthly', priority: 0.8 },
  { path: '/brands/newcastle-digest', freq: 'monthly', priority: 0.8 },
  { path: '/brands/testimo', freq: 'monthly', priority: 0.8 },
  { path: '/blog', freq: 'weekly', priority: 0.8 },
  { path: '/local-seo-newcastle-nsw', freq: 'weekly', priority: 0.9 },
  { path: '/web-design-newcastle-nsw', freq: 'weekly', priority: 0.9 },
  { path: '/google-ads-newcastle-nsw', freq: 'weekly', priority: 0.9 },
  { path: '/visibility-audit', freq: 'monthly', priority: 0.8 },
  { path: '/growth-audit', freq: 'weekly', priority: 0.9 },
  { path: '/faq', freq: 'monthly', priority: 0.7 },
  { path: '/privacy', freq: 'yearly', priority: 0.3 },
  { path: '/terms', freq: 'yearly', priority: 0.3 },
];

type SanityPostMeta = {
  slug: string;
  publishedAt?: string;
  _updatedAt?: string;
};

const postsWithDatesQuery = `*[_type == "post" && defined(slug.current)]{
  "slug": slug.current,
  publishedAt,
  _updatedAt
}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogPosts: MetadataRoute.Sitemap = [];

  try {
    const posts: SanityPostMeta[] = await client.fetch(postsWithDatesQuery);
    blogPosts = posts.map((post) => {
      const lastModified =
        post._updatedAt || post.publishedAt
          ? new Date(post._updatedAt || post.publishedAt!)
          : undefined;

      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: 'monthly' as Freq,
        priority: 0.7,
      };
    });
  } catch (e) {
    console.error('Sitemap: Sanity unavailable, skipping blog posts', e);
    try {
      const slugs: string[] = await client.fetch(postSlugsQuery);
      blogPosts = slugs.map((slug) => ({
        url: `${SITE_URL}/blog/${slug}`,
        changeFrequency: 'monthly' as Freq,
        priority: 0.7,
      }));
    } catch {
      // leave empty
    }
  }

  const pages: MetadataRoute.Sitemap = staticRoutes.map(
    ({ path, freq, priority }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: freq,
      priority,
    }),
  );

  return [...pages, ...blogPosts];
}

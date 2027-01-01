import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/business';
import { WEB_DESIGN_NEWCASTLE_FAQS } from '@/lib/web-design-newcastle';

export const metadata: Metadata = pageMetadata({
  title: 'Web Design Newcastle NSW | Digest Studio',
  description:
    'Web design for Newcastle NSW small businesses. Custom websites from $2,500 with mobile-first builds, SEO foundations and Google Business Profile alignment — backed by Newcastle Digest.',
  path: '/web-design-newcastle-nsw',
  absoluteTitle: true,
  ogTitle: 'Web Design Newcastle NSW | Digest Studio',
});

const schemas = [
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Web Design Newcastle NSW', path: '/web-design-newcastle-nsw' },
  ]),
  serviceSchema(
    'Web Design Newcastle NSW',
    'Custom web design and website development for small businesses in Newcastle and Lake Macquarie, NSW. Fast, conversion-focused sites with SEO foundations.',
    '/web-design-newcastle-nsw',
    {
      serviceType: 'Web Design',
      price: '2500',
      areaServedCities: ['Newcastle', 'Lake Macquarie'],
    },
  ),
  faqPageSchema(WEB_DESIGN_NEWCASTLE_FAQS, `${SITE_URL}/web-design-newcastle-nsw`),
];

export default function WebDesignNewcastleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {children}
    </>
  );
}

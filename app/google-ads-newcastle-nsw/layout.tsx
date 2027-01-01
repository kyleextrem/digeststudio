import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { SITE_URL } from '@/lib/business';
import { GOOGLE_ADS_NEWCASTLE_FAQS } from '@/lib/google-ads-newcastle';

export const metadata: Metadata = pageMetadata({
  title: 'Google Ads Management Newcastle NSW | Digest Studio',
  description:
    'Google Ads management for Newcastle NSW small businesses. Local Search and campaign setup, ongoing optimisation and plain-English reporting. Get a quote.',
  path: '/google-ads-newcastle-nsw',
  absoluteTitle: true,
  ogTitle: 'Google Ads Management Newcastle NSW | Digest Studio',
});

const schemas = [
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Google Ads Newcastle NSW', path: '/google-ads-newcastle-nsw' },
  ]),
  serviceSchema(
    'Google Ads Management Newcastle NSW',
    'Google Ads management for small businesses in Newcastle and Lake Macquarie, NSW. Campaign strategy, setup, optimisation and clear reporting.',
    '/google-ads-newcastle-nsw',
    {
      serviceType: 'Google Ads Management',
      areaServedCities: ['Newcastle', 'Lake Macquarie'],
    },
  ),
  faqPageSchema(GOOGLE_ADS_NEWCASTLE_FAQS, `${SITE_URL}/google-ads-newcastle-nsw`),
];

export default function GoogleAdsNewcastleLayout({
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

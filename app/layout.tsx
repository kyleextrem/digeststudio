import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupCTA from '@/components/PopupCTA';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { homepageGraph } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/business';
import { ConsentBanner } from '@/components/analytics/ConsentBanner';
import { FacebookPixel } from '@/components/analytics/FacebookPixel';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { HubSpotTracking } from '@/components/analytics/HubSpotTracking';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const homeMeta = pageMetadata({
  title: 'Marketing Agency Newcastle NSW | Digest Studio',
  description: `Digest Studio is a Newcastle marketing agency specialising in website design, local SEO and content, backed by Newcastle Digest. Specialist AI search optimisation is delivered through Foundside.`,
  path: '/',
  absoluteTitle: true,
});

export const metadata: Metadata = {
  // Trailing slash so homepage relative canonical resolves to ...com.au/
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: 'Marketing Agency Newcastle NSW | Digest Studio',
    template: '%s | Digest Studio',
  },
  description: homeMeta.description,
  keywords: [
    'Newcastle marketing',
    'Newcastle business growth',
    'local advertising Newcastle',
    'Newcastle Digest',
    'Digest Studio',
    'marketing agency Newcastle',
  ],
  authors: [{ name: 'Digest Studio' }],
  openGraph: homeMeta.openGraph,
  twitter: homeMeta.twitter,
  robots: { index: true, follow: true },
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  other: {
    'facebook-domain-verification': 'gh6u8b9yc7sw2apy6ldii04pcl9wz8',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageGraph) }}
        />
      </head>
      <body className="font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <PopupCTA />
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
        <FacebookPixel />
        <HubSpotTracking />
        <ConsentBanner />
      </body>
    </html>
  );
}

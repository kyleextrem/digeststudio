/** @type {import('next').NextConfig} */
const isVercel = process.env.VERCEL === '1';

// Local only: keep build output off iCloud Desktop (syncing .next causes white pages / hung "Starting...")
// Vercel always uses the default `.next` so it can find routes-manifest.json.
const distDir = isVercel
  ? '.next'
  : process.env.NEXT_DIST_DIR || '.next';

const nextConfig = {
  distDir,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  // Apex → www is already configured on Vercel. Keep app URLs on www.
  // Preserve equity for any historical non-www absolute links emitted by older builds.
  async redirects() {
    return [
      {
        source: '/services/website-design',
        destination: '/services/website-development',
        permanent: true,
      },
      {
        source: '/services/growth-partner',
        destination: '/packages/growth-partner',
        permanent: true,
      },
    ];
  },
  // Next Metadata strips the trailing slash from HTML rel=canonical on '/'.
  // HTTP Link is a valid canonical signal and keeps the self-referencing www URL.
  async headers() {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: '<https://www.digeststudio.com.au/>; rel="canonical"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

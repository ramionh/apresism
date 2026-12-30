import type { NextConfig } from 'next'

// Preserve old bookmarks, forum threads and query strings on the primary domain.
const config: NextConfig = {
  async redirects() {
    return ['apresism.org', 'apresism.com', 'www.apresism.org', 'www.apresism.com', 'americaafterai.org'].map(host => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value: host.replaceAll('.', '\\.') }],
      destination: 'https://americaafterai.com/:path*',
      permanent: true,
    }))
  },
}
export default config

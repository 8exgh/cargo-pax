/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['better-sqlite3', 'nodemailer', 'web-push'],

  // The site is only ever served over HTTPS (proxy.ts redirects anything
  // else), so browsers may as well stop asking. No includeSubDomains: the
  // mail hosts under this domain are not ours to promise for.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]
      }
    ];
  }
}

module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site for Hostinger (or any plain web host): `npm run build` writes every page as an HTML file, then
  // scripts/hostinger.mjs moves it to dist/ and adds the .htaccess. There is no server code.
  output: 'export',
  // Interactive features take over parts of the page after it loads; running them twice in development
  // (React's strict mode check) would double their effects, so the check is off.
  reactStrictMode: false,
  // Dev server only: let preview hosts such as AI Studio's (xyz.asia-east1.run.app) load scripts and styles.
  // `**` matches any number of subdomain levels; a single `*` matches only one.
  allowedDevOrigins: ['**.run.app'],
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  // Old addresses (fortune-one.html, apartments.html ...) are forwarded by the .htaccess, from src/data/redirects.mjs.
};

export default nextConfig;

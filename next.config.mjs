import { redirects } from './src/data/redirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Interactive features take over parts of the page after it loads; running them twice in development
  // (React's strict mode check) would double their effects, so the check is off.
  reactStrictMode: false,
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  // Old addresses of the previous site (fortune-one.html, apartments.html ...) forward to the new pages.
  async redirects() {
    return redirects;
  },
};

export default nextConfig;

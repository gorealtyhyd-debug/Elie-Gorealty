import { site } from '@/data/site';

/** The logo in browser tabs, on phone home screens and beside the site in Google results (npm run icons). */
export const icons = {
  icon: [
    { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
    { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
    { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
  ],
  apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
};

/** Settings every page shares. Each page adds its own title, description and canonical address. */
export const baseMetadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Hyderabad`, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.legalName,
  icons,
  formatDetection: { telephone: false },
};

export const baseViewport = { themeColor: '#0C1628', width: 'device-width', initialScale: 1 };

import { site } from '@/data/site';

/** Settings every page shares. Each page adds its own title, description and canonical address. */
export const baseMetadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Hyderabad`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: '/favicon.ico' },
  formatDetection: { telephone: false },
};

export const baseViewport = { themeColor: '#0C1628', width: 'device-width', initialScale: 1 };

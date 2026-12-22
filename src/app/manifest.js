import { site } from '@/data/site';

/* Web app manifest: name, colours and icon used when the site is saved to a phone's home screen. */
export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF8F2',
    theme_color: '#0C1628',
    lang: 'en-IN',
    icons: [192, 512].flatMap((size) =>
      ['any', 'maskable'].map((purpose) => ({
        src: `/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose,
      }))
    ),
  };
}

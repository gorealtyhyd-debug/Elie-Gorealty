import { absolute } from '@/lib/seo';

/**
 * robots.txt: everything may be crawled. Search engines and AI answer engines
 * (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple) are welcomed by name, so the projects can be found and
 * cited in AI answers too. Points crawlers at both sitemaps and at llms.txt.
 */
export const dynamic = 'force-static';

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'Googlebot',
  'Googlebot-Image',
  'DuckDuckBot',
  'YandexBot',
  'meta-externalagent',
  'CCBot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_CRAWLERS, allow: ['/', '/llms.txt', '/llms-full.txt'] },
    ],
    sitemap: [absolute('/sitemap.xml'), absolute('/image-sitemap.xml')],
    host: absolute('/'),
  };
}

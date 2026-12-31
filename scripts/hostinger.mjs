/*
 * Runs after `next build`: turns the static export (out/) into dist/, ready to upload to Hostinger's public_html.
 * Adds the .htaccess, which
 *   - serves /about from about.html (clean addresses without .html),
 *   - forwards the old site's addresses (src/data/redirects.mjs) with permanent 301 redirects,
 *   - sends http and bare-domain visits to https://www.<domain> (from NEXT_PUBLIC_SITE_URL),
 *   - shows 404.html for missing pages, and sets caching and compression.
 * On Windows it also gives Next's preload files the names the browser asks for.
 */
import { existsSync, readdirSync, renameSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { redirects } from '../src/data/redirects.mjs';

const OUT = 'out';
const DIST = 'dist';
if (!existsSync(OUT)) {
  console.error('No out/ folder: run `next build` first.');
  process.exit(1);
}
rmSync(DIST, { recursive: true, force: true });
renameSync(OUT, DIST);
// Next writes the not-found page as _not-found.html; Apache looks for 404.html
if (!existsSync(`${DIST}/404.html`) && existsSync(`${DIST}/_not-found.html`))
  copyFileSync(`${DIST}/_not-found.html`, `${DIST}/404.html`);

// The browser asks for about/__next.!X.about.__PAGE__.txt. A build made on Windows saves it as
// about/__next.!X/about/__PAGE__.txt, so copy each one to the dotted name.
for (const e of readdirSync(DIST, { recursive: true, withFileTypes: true })) {
  if (!e.isFile() || !e.name.endsWith('.txt')) continue;
  const file = join(e.parentPath, e.name);
  const parts = relative(DIST, file).split(sep);
  const at = parts.findIndex((p) => p.startsWith('__next.'));
  if (at < 0 || at === parts.length - 1) continue;
  copyFileSync(file, join(DIST, ...parts.slice(0, at), parts.slice(at).join('.')));
}

const host = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gorealty.co.in').hostname;
  } catch {
    return '';
  }
})();
const bare = host.replace(/^www\./, '');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const lines = [
  '# Made by scripts/hostinger.mjs on every build. Change src/data/redirects.mjs or the script, not this file.',
  'Options -MultiViews -Indexes',
  'DirectoryIndex index.html',
  'ErrorDocument 404 /404.html',
  'AddDefaultCharset UTF-8',
  '# responsive pictures are AVIF (with WebP for older browsers); the manifest is for saving the site to a phone',
  'AddType image/avif .avif',
  'AddType application/manifest+json .webmanifest',
  '# about.html sits next to an about/ folder of page data: do not add a slash to /about',
  '<IfModule mod_dir.c>',
  'DirectorySlash Off',
  '</IfModule>',
  '',
  '<IfModule mod_rewrite.c>',
  'RewriteEngine On',
  'RewriteBase /',
  '',
  '# https, and one spelling of the domain',
  'RewriteCond %{HTTPS} off [OR]',
  // send the other spelling (with or without www) to the main address
  host.startsWith('www.')
    ? `RewriteCond %{HTTP_HOST} ^${esc(bare)}$ [NC]`
    : `RewriteCond %{HTTP_HOST} ^www\\.${esc(bare)}$ [NC]`,
  `RewriteCond %{HTTP_HOST} ^(www\\.)?${esc(bare)}$ [NC]`,
  `RewriteRule ^(.*)$ https://${host}/$1 [R=301,L]`,
  '',
  '# old addresses of the previous site (only for what the visitor typed, never for the internal .html lookup below)',
  ...redirects.flatMap((r) => [
    `RewriteCond %{THE_REQUEST} \\s${esc(r.source)}[\\s?]`,
    `RewriteRule ^ ${r.destination} [R=301,L]`,
  ]),
  '',
  '# /about/ -> /about',
  'RewriteCond %{DOCUMENT_ROOT}/$1.html -f',
  'RewriteRule ^(.+)/$ /$1 [R=301,L]',
  '',
  '# clean addresses: /about is served from about.html',
  'RewriteCond %{REQUEST_FILENAME} !-f',
  'RewriteCond %{DOCUMENT_ROOT}/$1.html -f',
  'RewriteRule ^(.+?)/?$ $1.html [L]',
  '</IfModule>',
  '',
  '<IfModule mod_deflate.c>',
  'AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript application/json application/xml image/svg+xml',
  '</IfModule>',
  '',
  '<IfModule mod_expires.c>',
  'ExpiresActive On',
  'ExpiresDefault "access plus 1 week"',
  'ExpiresByType text/html "access plus 0 seconds"',
  'ExpiresByType application/xml "access plus 1 hour"',
  'ExpiresByType text/plain "access plus 1 hour"',
  'ExpiresByType image/avif "access plus 1 year"',
  'ExpiresByType image/webp "access plus 1 year"',
  'ExpiresByType image/jpeg "access plus 1 year"',
  'ExpiresByType image/png "access plus 1 year"',
  'ExpiresByType image/svg+xml "access plus 1 year"',
  'ExpiresByType video/mp4 "access plus 1 year"',
  'ExpiresByType font/woff2 "access plus 1 year"',
  'ExpiresByType text/css "access plus 1 month"',
  'ExpiresByType application/javascript "access plus 1 month"',
  'ExpiresByType text/javascript "access plus 1 month"',
  '</IfModule>',
  '',
  '<IfModule mod_headers.c>',
  'Header always set X-Content-Type-Options "nosniff"',
  'Header always set Referrer-Policy "strict-origin-when-cross-origin"',
  // Hostinger's CDN shrinks large pictures. The walkthroughs need their light maps at full size.
  '<FilesMatch "^lightmap(-m)?\\.jpg$">',
  'Header set Cache-Control "public, max-age=31536000, no-transform"',
  '</FilesMatch>',
  '</IfModule>',
  '',
];
writeFileSync(`${DIST}/.htaccess`, lines.join('\n'));
console.log(
  `dist/ is ready for Hostinger: upload everything inside it (including .htaccess) to public_html. ${redirects.length} old addresses forwarded.`
);

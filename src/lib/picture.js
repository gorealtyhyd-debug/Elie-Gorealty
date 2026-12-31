/**
 * Responsive pictures. Every photo, plan and logo under /assets is published (by scripts/build-images.mjs) as
 *   <name>.avif / <name>.webp       full size, at most 2000 px wide
 *   <name>-480w.* / <name>-960w.*   smaller copies for phones and tablets (always there)
 *   <name>-1440w.*                  for laptops, only for pictures wider than 1440 px
 *   <name>-ultra-hd.*               pictures kept up to 3840 px wide; they also have a -1920w copy
 * Pages refer to a picture by its full-size WebP; these helpers list the rest so the browser picks the
 * smallest file that is sharp enough, in AVIF where it can show it and WebP otherwise.
 */
export const WIDTHS = [480, 960, 1440];

/** True for pictures that have AVIF and smaller copies (everything under /assets except 3D textures). */
export const isResponsive = (src) => typeof src === 'string' && /^\/assets\/.+\.webp$/.test(src) && !/\/walkthrough\/lightmap|\/img\/walk\/(lightmap|sky)/.test(src);

/**
 * srcset for one format: the smaller widths, then the full size. `fullWidth` (the full-size width, known on the
 * server from data/image-sizes.json) adds the 1440 copy where there is one and labels the full size exactly.
 */
export function srcSet(src, format = 'webp', fullWidth) {
  const base = src.replace(/\.webp$/, '');
  const ultra = base.endsWith('-ultra-hd');
  const widths = ultra ? [...WIDTHS, 1920] : WIDTHS;
  const steps = fullWidth ? widths.filter((w) => w < fullWidth) : [480, 960];
  return [...steps.map((w) => `${base}-${w}w.${format} ${w}w`), `${base}.${format} ${fullWidth || 2000}w`].join(', ');
}

/** A smaller copy of a picture, for CSS backgrounds and social cards that take a single address. */
export const sized = (src, width) => (isResponsive(src) && (width === 480 || width === 960) ? src.replace(/\.webp$/, `-${width}w.webp`) : src);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The same <picture> as the Picture component, as an HTML string, for page scripts that build markup. */
export function pictureHtml(src, { sizes = '100vw', ...attrs } = {}) {
  const a = Object.entries(attrs)
    .filter(([, v]) => v != null && v !== false)
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join('');
  if (!isResponsive(src)) return `<img src="${esc(src)}"${a}>`;
  return `<picture><source type="image/avif" srcset="${srcSet(src, 'avif')}" sizes="${sizes}"><source type="image/webp" srcset="${srcSet(src, 'webp')}" sizes="${sizes}"><img src="${esc(src)}"${a}></picture>`;
}

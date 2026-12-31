#!/usr/bin/env node
/**
 * Makes the responsive AVIF and WebP copies of every photo, plan and logo on the site.
 *
 *   media-src/assets/...          the originals (JPG, PNG or WebP), already named for search:
 *                                 builder-project-type-locality-what-it-shows, e.g.
 *                                 urbanrise-the-lifescape-villas-rajendra-nagar-modern-villa-with-pool.jpg
 *   media-src/aliases.json        extra copies under another name, e.g. a representative photo shown on a
 *                                 project page gets that project's name: { "<public path without extension>": "<original>" }
 *   public/assets/...             what this script writes, next to where the page asks for it:
 *                                 <name>.avif and <name>.webp (full size, at most 2000 px wide) and
 *                                 <name>-480w and -960w (always) and -1440w (for larger pictures) in both formats.
 *                                 A name ending in -ultra-hd keeps up to 3840 px and also gets -1920w.
 *   src/data/image-sizes.json     width and height of every picture (for the image sitemap and the page code).
 *
 * Pages refer to a picture by its full-size WebP (/assets/.../<name>.webp); the <Picture> component adds the
 * AVIF and the smaller widths. Run `npm run images` after adding or replacing a picture in media-src. Pictures
 * that have not changed since the last run are skipped (it compares a hash of each original).
 */
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'media-src');
const OUT = path.join(ROOT, 'public');
const SIZES = path.join(ROOT, 'src/data/image-sizes.json');
const CACHE = path.join(SRC, '.image-cache.json');

export const WIDTHS = [480, 960, 1440];
export const MAX = 2000;
/** A picture whose name ends in -ultra-hd is kept up to 3840 px wide, with one more copy at 1920 px. */
const ultra = (base) => /-ultra-hd$/.test(base);
const maxFor = (base) => (ultra(base) ? 3840 : MAX);
const widthsFor = (base) => (ultra(base) ? [...WIDTHS, 1920] : WIDTHS);
const ALWAYS = 960;
const RASTER = /\.(jpe?g|png|webp)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (RASTER.test(e.name)) out.push(p);
  }
  return out;
}

/** Plans and drawings keep more detail than photos; logos keep their edges and transparency. */
function quality(base) {
  if (/floor-plan|master-plan|plan-|logo/.test(base)) return { avif: { quality: 62, effort: 2 }, webp: { quality: 86, effort: 4, alphaQuality: 100 } };
  return { avif: { quality: 50, effort: 2 }, webp: { quality: 78, effort: 4 } };
}

const outputs = (base, full = 0) => [
  ...['avif', 'webp'].map((f) => `${base}.${f}`),
  ...widthsFor(base).filter((w) => w <= ALWAYS || w < full).flatMap((w) => ['avif', 'webp'].map((f) => `${base}-${w}w.${f}`)),
];

async function build(srcFile, base, q) {
  const img = sharp(srcFile, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  const srcW = meta.autoOrient?.width || meta.width;
  const srcH = meta.autoOrient?.height || meta.height;
  const full = Math.min(srcW, maxFor(base));
  const fullH = Math.round((srcH * full) / srcW);
  const abs = (p) => path.join(OUT, p);
  await mkdir(path.dirname(abs(base)), { recursive: true });
  for (const fmt of ['avif', 'webp']) {
    await img.clone().resize({ width: full, withoutEnlargement: true })[fmt](q[fmt]).toFile(abs(`${base}.${fmt}`));
    for (const w of widthsFor(base)) {
      if (w < full) await img.clone().resize({ width: w })[fmt](q[fmt]).toFile(abs(`${base}-${w}w.${fmt}`));
      // The phone and tablet sizes always exist (a smaller picture is copied at its own size), so code in the
      // browser can list them without knowing each picture's size. The 1440 copy is made only when it is smaller.
      else if (w <= ALWAYS) await copyFile(abs(`${base}.${fmt}`), abs(`${base}-${w}w.${fmt}`));
    }
  }
  return srcW === full ? [full, fullH] : [full, fullH, srcW, srcH];
}

async function main() {
  const files = await walk(SRC);
  const jobs = files.map((f) => ({ src: f, base: '/' + path.relative(SRC, f).replace(/\\/g, '/').replace(RASTER, '') }));
  const aliasFile = path.join(SRC, 'aliases.json');
  if (existsSync(aliasFile)) {
    for (const [base, from] of Object.entries(JSON.parse(await readFile(aliasFile, 'utf8')))) {
      jobs.push({ src: path.join(SRC, from), base });
    }
  }
  const cache = existsSync(CACHE) ? JSON.parse(await readFile(CACHE, 'utf8')) : {};
  const sizes = existsSync(SIZES) ? JSON.parse(await readFile(SIZES, 'utf8')) : {};
  const seen = new Set();
  let made = 0;
  let i = 0;
  const force = process.argv.includes('--force');
  async function worker() {
    while (i < jobs.length) {
      const job = jobs[i++];
      if (seen.has(job.base)) throw new Error(`Two pictures would be saved as ${job.base}`);
      seen.add(job.base);
      const buf = await readFile(job.src);
      const hash = createHash('sha1').update(buf).digest('hex').slice(0, 16);
      const key = `${job.base}.webp`;
      const done = !force && cache[job.base] === hash && sizes[key] && outputs(job.base, sizes[key]?.[0]).every((o) => existsSync(path.join(OUT, o)));
      if (done) continue;
      sizes[key] = await build(buf, job.base, quality(job.base));
      cache[job.base] = hash;
      made++;
      if (made % 25 === 0) {
        console.log(`  ${made} pictures made…`);
        await save();
      }
    }
  }
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
  async function save() {
    await writeFile(SIZES, JSON.stringify(sorted(sizes), null, 0).replace(/\],"/g, '],\n"') + '\n');
    await writeFile(CACHE, JSON.stringify(sorted(cache), null, 0).replace(/,"/g, ',\n"') + '\n');
  }
  const t0 = Date.now();
  await Promise.all(Array.from({ length: Math.max(1, Math.min(4, os.availableParallelism?.() || 2)) }, worker));
  for (const k of Object.keys(sizes)) if (!seen.has(k.replace(/\.webp$/, ''))) delete sizes[k];
  for (const k of Object.keys(cache)) if (!seen.has(k)) delete cache[k];
  await save();
  console.log(`Images: ${jobs.length} pictures, ${made} made in ${((Date.now() - t0) / 1000).toFixed(0)}s.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

/*
 * Makes the browser tab, phone and Google icons from the logo: the red GO on a white square.
 * Run `npm run icons` after changing the logo. The files keep fixed names, because Google asks for a stable address.
 */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const LOGO = 'media-src/assets/brand/gorealty-property-hub-logo-navy.webp';
const GO = { left: 20, top: 0, width: 420, height: 227 }; // where the red GO sits in the logo

const mark = await sharp(await sharp(LOGO).extract(GO).png().toBuffer()).trim().png().toBuffer();

/** A white square of `size` pixels with the GO across `fill` of its width. */
async function icon(size, fill) {
  const go = await sharp(mark).resize({ width: Math.round(size * fill) }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 3, background: '#ffffff' } })
    .composite([{ input: go, gravity: 'centre' }])
    .png()
    .toBuffer();
}

/** Packs PNG pictures into one .ico file. */
function ico(entries) {
  const head = Buffer.alloc(6 + 16 * entries.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(entries.length, 4);
  let offset = head.length;
  entries.forEach(({ size, png }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(png.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([head, ...entries.map((e) => e.png)]);
}

const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await icon(size, size === 16 ? 1 : 0.92) })));
writeFileSync('public/favicon.ico', ico(small));
writeFileSync('public/icon-96.png', await icon(96, 0.88));
writeFileSync('public/icon-192.png', await icon(192, 0.76)); // room for the round crop phones use
writeFileSync('public/icon-512.png', await icon(512, 0.76));
writeFileSync('public/apple-touch-icon.png', await icon(180, 0.8));
console.log('Icons written to public/.');

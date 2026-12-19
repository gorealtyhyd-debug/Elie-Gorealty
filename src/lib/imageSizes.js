import sizes from '@/data/image-sizes.json';

/**
 * Size of a published picture, from scripts/build-images.mjs: [width, height] of the full-size file and, when the
 * original was larger, [.., .., originalWidth, originalHeight]. Server code only (the list covers every picture).
 */
export const imageSize = (src) => sizes[src] || null;
export const allImageSizes = sizes;

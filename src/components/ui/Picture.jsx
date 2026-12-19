import { isResponsive, srcSet } from '@/lib/picture';

/**
 * An <img> that the browser serves as AVIF or WebP at the width it needs (see lib/picture). Takes the same props
 * as <img>, plus `sizes` (how wide the picture is shown; defaults to the full screen width). The <picture>
 * wrapper is `display: contents`, so it does not change the layout around the image.
 */
export default function Picture({ src, sizes = '100vw', fullWidth, alt = '', ...img }) {
  if (!isResponsive(src)) return <img src={src} alt={alt} {...img} />;
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(src, 'avif', fullWidth)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(src, 'webp', fullWidth)} sizes={sizes} />
      <img src={src} alt={alt} {...img} />
    </picture>
  );
}

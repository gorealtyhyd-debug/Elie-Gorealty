/**
 * Where the films live. Photos ship with the site (public/assets), but the films are large, so they can be served
 * from a media store (Vercel Blob, Cloudflare R2 ...) by setting NEXT_PUBLIC_MEDIA_URL. Without it they are read
 * from public/assets/video like everything else.
 */
const MEDIA = (process.env.NEXT_PUBLIC_MEDIA_URL || '').replace(/\/$/, '');

export const poster = (film) => `/assets/video/${film}-poster.jpg`;

/** Ultra-HD on screens that can show it (and not in data-saver mode), HD otherwise. Browser only. */
export function filmUrl(film) {
  const big = screen.width * (devicePixelRatio || 1) > 1920 && !(navigator.connection && navigator.connection.saveData);
  return `${MEDIA}/assets/video/${film}-${big ? 'uhd' : 'hd'}.mp4`;
}

/** Smooth scroll to a page position, through Lenis when it is running. */
export function scrollToY(y) {
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
  else scrollTo({ top: y, behavior: 'smooth' });
}

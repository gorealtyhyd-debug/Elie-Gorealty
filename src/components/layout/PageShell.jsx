import SiteChrome from './SiteChrome';
import Footer from './Footer';

/**
 * The frame of an inner page: header and phone menu, the page, then the footer.
 * `variant` is the page's design family (listing, about, faqs, proj); its styles hang off this wrapper.
 * `after` goes between the page and the footer (the plan viewer and the phone action bar on project pages).
 */
export default function PageShell({ variant, active, mainClass, after, children }) {
  return (
    <div className={variant}>
      <SiteChrome active={active} />
      <main className={mainClass}>{children}</main>
      {after}
      <Footer />
    </div>
  );
}

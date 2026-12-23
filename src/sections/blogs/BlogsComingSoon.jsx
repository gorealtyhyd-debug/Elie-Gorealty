import Link from 'next/link';
import Img from '@/components/ui/Img';

/** Blogs, not ready yet: one full-screen photo with the "coming soon" badge. Uses the Open plots design (variant "plots"). */
export default function BlogsComingSoon() {
  return (
    <section className="op-hero max-[700px]:pb-[108px]" data-dark>
      <Img
        src="/assets/img/gorealty-hyderabad-luxury-wood-panelled-living-room.webp"
        alt=""
        sizes="max(100vw, 150vh)"
      />
      <div className="op-in">
        <div className="op-tx">
          <span className="op-badge">
            <i></i>Coming soon
          </span>
          <h1 className="op-d">
            {'Blogs, '}
            <em className="whitespace-nowrap">coming soon.</em>
          </h1>
          <p className="op-lead">
            We are writing clear, simple reads on buying property in Hyderabad. Until they are here, our FAQs answer the
            questions buyers ask most.
          </p>
          <div className="op-acts">
            <Link href="/faqs">Read the FAQs</Link>
            <Link href="/apartments">See projects</Link>
          </div>
          <nav className="op-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {' · Blogs'}
          </nav>
        </div>
      </div>
    </section>
  );
}

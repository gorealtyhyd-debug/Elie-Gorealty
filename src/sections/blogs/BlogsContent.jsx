import Link from 'next/link';
import Img from '@/components/ui/Img';
import ShortlistBand from '@/sections/listings/ShortlistBand';
import { blogs } from '@/data/blogs';
import BlogCard from './BlogCard';

/** The Blogs page: a photo with the title, then every article as a card. */
export default function BlogsContent() {
  return (
    <>
      <section className="lhero col-hero" data-dark>
        <div className="media" aria-hidden="true">
          <Img
            src="/assets/img/gorealty-hyderabad-luxury-wood-panelled-living-room.webp"
            alt=""
            fetchPriority="high"
            sizes="max(100vw, 120vh)"
          />
        </div>
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> · <b>Blogs</b>
        </nav>
        <h1>
          Hyderabad property, <em>explained.</em>
        </h1>
        <p>Clear, simple reads to help you choose the right area, the right project and the right home.</p>
      </section>
      <section className="bl-list" aria-label="Articles">
        <h2 className="sr-only">Articles</h2>
        <div className="bl-g">
          {blogs.map((b, i) => (
            <BlogCard key={b.slug} b={b} eager={i < 3} />
          ))}
        </div>
      </section>
      <ShortlistBand />
    </>
  );
}

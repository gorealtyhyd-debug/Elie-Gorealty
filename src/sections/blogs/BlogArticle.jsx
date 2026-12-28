import Link from 'next/link';
import Img from '@/components/ui/Img';
import ShortlistBand from '@/sections/listings/ShortlistBand';
import { blogDate, readingTime } from '@/lib/blogs';
import BlogCard from './BlogCard';

/** One article: headline, cover picture, the text, then other articles to read. */
export default function BlogArticle({ b, more }) {
  return (
    <>
      <article className="bl-art">
        <header className="bl-hd">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> · <Link href="/blogs">Blogs</Link>
          </nav>
          <h1>{b.title}</h1>
          <p>
            {b.topic}
            {b.date && (
              <>
                {' · '}
                <time dateTime={b.date}>{blogDate(b.date)}</time>
              </>
            )}
            {` · ${readingTime(b)} min read`}
          </p>
        </header>
        <div className="bl-cover">
          <Img src={b.img} alt={b.alt} fetchPriority="high" sizes="(max-width: 1240px) 92vw, 1160px" />
        </div>
        <div className="bl-body" dangerouslySetInnerHTML={{ __html: b.body }} />
        <p className="bl-note">
          Prices, growth figures and plans are as described when this article was published and may change. Please check
          them with our team before you decide.
        </p>
      </article>
      {b.links?.length > 0 && (
        <p className="qa-l bl-links">
          <span>See the projects</span>
          {b.links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </p>
      )}
      {more.length > 0 && (
        <section className="bl-more">
          <h2>
            Keep <em>reading.</em>
          </h2>
          <div className="bl-g">
            {more.map((m) => (
              <BlogCard key={m.slug} b={m} />
            ))}
          </div>
        </section>
      )}
      <ShortlistBand />
    </>
  );
}

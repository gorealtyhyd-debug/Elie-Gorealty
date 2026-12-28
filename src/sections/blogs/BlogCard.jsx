import Link from 'next/link';
import Img from '@/components/ui/Img';
import { blogDate, blogPath, readingTime } from '@/lib/blogs';

/** One article on the Blogs page. The whole card is the link. */
export default function BlogCard({ b, eager = false }) {
  return (
    <Link className="bl-card" href={blogPath(b)}>
      <span className="bl-ph">
        <Img
          src={b.img}
          alt={b.alt}
          loading={eager ? 'eager' : 'lazy'}
          sizes="(max-width: 700px) 92vw, (max-width: 1080px) 46vw, 600px"
        />
      </span>
      <span className="bl-k">{b.topic}</span>
      <h3>{b.title}</h3>
      <p>{b.description}</p>
      <small>
        {b.date && `${blogDate(b.date)} · `}
        {readingTime(b)} min read
      </small>
    </Link>
  );
}

import GoogleMark from '@/components/ui/GoogleMark';
import TimeAgo from '@/components/ui/TimeAgo';
import { avatarColors } from '@/data/home';

/** One Google review. */
export default function ReviewCard({ r, i, hidden }) {
  return (
    <article className="gcard" aria-hidden={hidden || undefined}>
      <div className="top">
        <span className="av" style={{ background: avatarColors[i % avatarColors.length] }}>
          {r.name.trim()[0].toUpperCase()}
        </span>
        <div className="nm">
          <b>{r.name}</b>
          <small>{r.profile}</small>
        </div>
        <GoogleMark />
      </div>
      <div className="meta">
        <span className="gstars" role="img" aria-label="5 out of 5 stars">
          ★★★★★
        </span>
        <TimeAgo date={r.date} />
      </div>
      <p>{r.text}</p>
      <div className="ft">
        <span className="pj">{r.project}</span>
        <span className="vf">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.4 14.2-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4z" />
          </svg>
          Posted on Google
        </span>
      </div>
    </article>
  );
}

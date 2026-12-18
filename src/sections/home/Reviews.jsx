import GoogleMark from '@/components/ui/GoogleMark';
import ReviewCard from '@/components/cards/ReviewCard';
import ReviewsMotion from '@/features/home/ReviewsMotion';
import { reviews, reviewSummary as S } from '@/data/home';

/** Google rating summary and a slowly drifting row of reviews. */
export default function Reviews() {
  return (
    <section className="sec reviews" id="reviews">
      <div className="px">
        <div className="head-grid">
          <div>
            <div className="label r">Client reviews</div>
            <h2 className="display h2 r d1">
              Rated <em>{S.score}</em> on Google.
            </h2>
          </div>
          <p className="lede r d2">
            Rated by the home buyers, investors and NRI families we have helped across Hyderabad — in their own words.
          </p>
        </div>
        <div className="gsum r">
          <div className="brand">
            <GoogleMark />
            <div>
              Google Reviews<small>GoRealty Property Hub LLP</small>
            </div>
          </div>
          <div className="score">
            <b className="num">{S.score}</b>
            <div>
              <span className="gstars" role="img" aria-label={`Rated ${S.score} out of 5`}>
                ★★★★★
              </span>
              <small>Based on {S.count} reviews</small>
            </div>
          </div>
          <div className="topics" aria-label="What reviewers mention most">
            <i>Often mentioned</i>
            {S.topics.map(([t, n]) => (
              <span key={t}>
                {t}
                <em>{n}</em>
              </span>
            ))}
          </div>
          <a className="pill pill-ink" href={S.url} target="_blank" rel="noopener">
            Read on Google
          </a>
        </div>
      </div>
      <div className="gr-wrap" aria-label="Google reviews, scrolling">
        <div className="gr-row">
          <div className="gr-track" id="grA">
            {reviews.map((r, i) => (
              <ReviewCard key={r.name} r={r} i={i} />
            ))}
            {reviews.map((r, i) => (
              <ReviewCard key={r.name + '2'} r={r} i={i} hidden />
            ))}
          </div>
        </div>
      </div>
      <ReviewsMotion />
    </section>
  );
}

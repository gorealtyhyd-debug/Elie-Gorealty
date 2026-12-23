import HeroFilm from '@/features/home/HeroFilm';
import HeroFinder from '@/features/home/HeroFinder';
import { poster } from '@/lib/media';

/** Full-screen film, the headline and the property finder. */
export default function Hero() {
  return (
    <section className="hero">
      <HeroFilm poster={poster('project')} />
      <div className="hero-in px">
        <div className="label h-in">GoRealty Property Hub · Hyderabad</div>
        <h1 className="display">
          <span className="ln">
            <span>Beyond Property</span>
          </span>{' '}
          <span className="ln">
            <span>
              <em>Building Prosperity</em>
            </span>
          </span>
        </h1>
        <div className="sub h-in">Turning real estate dreams into profitable investments</div>
        <HeroFinder />
      </div>
    </section>
  );
}

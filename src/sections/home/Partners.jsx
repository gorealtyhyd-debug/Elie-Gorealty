import { builders } from '@/data/home';
import Img from '@/components/ui/Img';

const Tile = ({ b, hidden }) => (
  <div className={`lg ${b.tone || ''}`} title={b.name} aria-hidden={hidden || undefined}>
    <Img sizes="180px" src={b.logo} alt={hidden ? '' : b.name} loading="lazy" decoding="async" />
    <small>{b.name}</small>
  </div>
);

/** Builder partners: the numbers and a scrolling wall of logos. */
export default function Partners() {
  return (
    <section className="sec partners" id="partners">
      <div className="pt-top px">
        <div>
          <div className="label r">Builder partners</div>
          <h2 className="display h2 r d1">
            We deal with{' '}
            <em>
              top<span className="hy">-</span>tier
            </em>{' '}
            builders.
          </h2>
        </div>
        <div>
          <p className="lede r d2">
            Long-standing relationships with Hyderabad’s most respected developers mean priority access, exclusive
            inventory and sharper pricing for our clients.
          </p>
          <div className="pt-stats r d2">
            <div>
              <b>20+</b>
              <span>Developers</span>
            </div>
            <div>
              <b>29</b>
              <span>Elite projects</span>
            </div>
            <div>
              <b>100+</b>
              <span>Projects promoted</span>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-wall" aria-label="Our builder partners">
        <div className="logo-track" id="logoA">
          {builders.map((b) => (
            <Tile key={b.name} b={b} />
          ))}
          {builders.map((b) => (
            <Tile key={b.name + '2'} b={b} hidden />
          ))}
        </div>
      </div>
      <div className="pt-note px">
        <span>Elite collection · 29 projects</span>
        <span>Logos are the developers’ own</span>
      </div>
    </section>
  );
}

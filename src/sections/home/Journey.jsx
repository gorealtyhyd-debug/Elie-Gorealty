'use client';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { phases, steps } from '@/data/home';
import { filmUrl, poster } from '@/lib/media';
import Picture from '@/components/ui/Picture';

const DUR = 3800; /* time on each step while the section is on screen */
const nn = (i) => String(i + 1).padStart(2, '0');
const phaseOf = (i) => phases.findIndex((p) => i >= p.from && i <= p.to);

/**
 * Our journey: ten steps in four phases over a film. It moves from 01 to 10 and round again while on screen;
 * a click on a step, phase or arrow jumps there and restarts the wait. Focus with the keyboard pauses it.
 */
export default function Journey() {
  const sec = useRef(null);
  const list = useRef(null);
  const bar = useRef(null);
  const film = useRef(null);
  const [cur, setCur] = useState(0); /* the step that is marked */
  const [shown, setShown] = useState(0); /* the step whose words are on screen (changes after the fade) */
  const [swap, setSwap] = useState(false);
  const [run, setRun] = useState(false);
  const t = useRef({ tm: 0, left: DUR, t0: 0, vis: false, reduce: false, first: true });

  const go = useCallback(() => {
    const s = t.current;
    if (s.tm || s.reduce || !s.vis || sec.current.querySelector(':focus-visible')) return;
    s.t0 = performance.now();
    setRun(true);
    s.tm = setTimeout(() => {
      s.tm = 0;
      setCur((c) => (c + 1) % 10);
    }, s.left);
  }, []);
  const stop = useCallback(() => {
    const s = t.current;
    if (!s.tm) return;
    clearTimeout(s.tm);
    s.tm = 0;
    s.left = Math.max(500, s.left - (performance.now() - s.t0));
    setRun(false);
  }, []);
  const set = (i) => setCur(((i % 10) + 10) % 10);

  /* every change of step: restart the wait and the progress bar, scroll the list, fade the words */
  useEffect(() => {
    const s = t.current;
    clearTimeout(s.tm);
    s.tm = 0;
    s.left = DUR;
    go();
    const b = bar.current;
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
    const L = list.current;
    const it = L.querySelectorAll('.ps-st')[cur];
    if (L.scrollHeight > L.clientHeight + 2)
      L.scrollTo({ top: it.offsetTop - (L.clientHeight - it.offsetHeight) / 2, behavior: s.first ? 'auto' : 'smooth' });
    if (s.first) {
      s.first = false;
      return;
    }
    setSwap(true);
    const k = setTimeout(() => {
      setShown(cur);
      setSwap(false);
    }, 220);
    return () => clearTimeout(k);
  }, [cur, go]);

  useEffect(() => {
    const s = t.current;
    s.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      (e) => {
        s.vis = e[0].isIntersecting;
        s.vis ? go() : stop();
      },
      { threshold: 0.2 }
    );
    io.observe(sec.current);
    /* the film plays only while the section is on screen */
    const v = film.current;
    const fio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (s.reduce) return;
          if (e.isIntersecting) {
            if (!v.src) v.src = filmUrl('patio');
            v.preload = 'auto';
            v.play().catch(() => {});
          } else v.pause();
        }),
      { threshold: 0.15 }
    );
    fio.observe(v);
    return () => {
      io.disconnect();
      fio.disconnect();
      clearTimeout(s.tm);
    };
  }, [go, stop]);

  const st = steps[shown];
  const k = phaseOf(cur);
  return (
    <section
      className={`ps${swap ? ' swap' : ''}${run ? ' run' : ''}`}
      id="process"
      aria-label="Our journey"
      ref={sec}
      onFocus={() => sec.current.querySelector(':focus-visible') && stop()}
      onBlur={() => setTimeout(go, 0)}
    >
      <div className="ps-film" aria-hidden="true">
        <Picture src={poster('patio')} alt="" loading="lazy" decoding="async" />
        <video
          id="procVid"
          ref={film}
          data-film="patio"
          muted
          loop
          playsInline
          preload="none"
          poster={poster('patio')}
        />
      </div>
      <div className="ps-stage">
        <div className="ps-mhead">
          <div className="label">Our journey</div>
          <h2 className="display h2">
            A full <em>circle</em> of care.
          </h2>
        </div>
        <span className="ps-giant ps-sw" id="psN" aria-hidden="true">
          {nn(shown)}
        </span>
        <div className="ps-cap" aria-live="polite">
          <span className="ps-phase ps-sw" id="psP">
            Phase {phases[phaseOf(shown)].numeral} · {st.phase}
          </span>
          <h3 className="ps-sw" id="psT">
            {st.title}
          </h3>
          <p className="ps-sw" id="psD">
            {st.text}
          </p>
          <div className="ps-out ps-sw">
            You receive · <b id="psO">{st.receive}</b>
          </div>
          <div className="ps-nav">
            <button type="button" id="psPrev" aria-label="Previous step" onClick={() => set(cur - 1)}>
              ←
            </button>
            <button type="button" id="psNext" aria-label="Next step" onClick={() => set(cur + 1)}>
              →
            </button>
            <span id="psC">{nn(shown)} / 10</span>
            <i className="ps-prog" aria-hidden="true">
              <i id="psBar" ref={bar}></i>
            </i>
          </div>
        </div>
      </div>
      <aside className="ps-panel glass">
        <div className="label">Our journey</div>
        <h2 className="display h2">
          A full <em>circle</em> of care.
        </h2>
        <div className="ps-tabs" id="psTabs" role="group" aria-label="Phases">
          {phases.map((p, j) => (
            <button
              key={p.name}
              type="button"
              className={`glass${j === k ? ' on' : ''}`}
              aria-pressed={j === k}
              onClick={() => set(p.from)}
            >
              {p.numeral} · {p.name}
            </button>
          ))}
        </div>
        <div className="ps-list" id="psList" ref={list}>
          {steps.map((s, i) => (
            <Fragment key={i}>
              {phases.some((p) => p.from === i) && (
                <div className="ps-ph">
                  Phase {phases[phaseOf(i)].numeral} · {s.phase}
                </div>
              )}
              <button
                type="button"
                className={`ps-st${i === cur ? ' on' : ''}${i < cur ? ' done' : ''}`}
                aria-current={i === cur ? 'step' : undefined}
                onClick={() => set(i)}
              >
                <span>{nn(i)}</span>
                <b>{s.title}</b>
              </button>
              <div className="ps-more">
                <div>
                  <p>{s.text}</p>
                  <small>
                    You receive · <b>{s.receive}</b>
                  </small>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </aside>
    </section>
  );
}

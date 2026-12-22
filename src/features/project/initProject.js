import { pictureHtml } from '@/lib/picture';

/**
 * Project page behaviour: floor buttons and the tower marker, 2D / 3D plan, the enlarged plan viewer, the price
 * table and calculator, the master plan (choose, zoom, drag, pinch), the gallery strip, the amenity pins and the
 * phone action bar. It works on the markup rendered by sections/project.
 *
 * Runs through useBehaviour: `env` supplies addEventListener, timers and observers that are undone when the page
 * goes away. C is the project's data (units, bands, master plan points, amenity lines); PLAN is the floor plan model
 * (or null when the project has a 2D plan picture instead).
 */
export default function initProject(env, C, PLAN) {
  // eslint-disable-next-line no-unused-vars
  const { addEventListener, document, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame } =
    env;

  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const press = (list, on) => list.forEach((b) => b.setAttribute('aria-pressed', b === on));
  const fmt = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  const money = (n) =>
    n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${fmt(n)}`;
  const wa = (t) => `https://wa.me/919989860099?text=${encodeURIComponent(t)}`;

  /* ---- shared state: unit size and floor band ---- */
  const st = { unit: 0, band: 1 };
  const sizeBtns = $$('[data-unit]'),
    bandBtns = $$('[data-band]');
  const setUnit = (i) => {
    st.unit = i;
    sizeBtns.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.unit === i));
    $$('.pr-t tbody tr').forEach((r, k) => r.classList.toggle('on', k === i));
    calc();
  };
  const d2 = $('.ov-plan .d2'),
    img2d = (c) =>
      c === 'cover'
        ? pictureHtml(C.plan2d, { alt: C.plan2dAlt || '', decoding: 'async', sizes: '(max-width: 760px) 92vw, 480px', style: 'display:block;width:100%;aspect-ratio:1.3;object-fit:contain;border-radius:8px;filter:none;background:#5f8a43' })
        : pictureHtml(C.plan2d, { alt: C.plan2dAlt || '', decoding: 'async', sizes: '(max-width: 900px) 92vw, 60vw', style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain' });
  if (d2 && C.plan2d) d2.innerHTML = img2d('contain');
  else if (d2 && PLAN) d2.innerHTML = PLAN.svg();
  const pz = $('.pz'),
    big = $('.ov-big');
  if (pz && big && pz.showModal) {
    big.addEventListener('click', () => {
      const b = $('.pz-in', pz);
      b.replaceChildren($('.ov-plan>.on', document).firstElementChild.cloneNode(true));
      pz.showModal();
      b.scrollLeft = (b.scrollWidth - b.clientWidth) / 2;
      b.scrollTop = (b.scrollHeight - b.clientHeight) / 2;
    });
    $('.pz-x', pz).addEventListener('click', () => pz.close());
  } else if (big) big.remove();
  const setBand = (i) => {
    st.band = i;
    bandBtns.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.band === i));
    const p = $('.ov-pin');
    if (p && C.bands[i]) {
      p.style.top = C.bands[i].top;
      placePin();
      p.querySelector('span').textContent = C.bands[i].name;
    }
    ovTag();
    calc();
  };
  sizeBtns.forEach((b) =>
    b.addEventListener('click', () => {
      setUnit(+b.dataset.unit);
      if (b.dataset.go) $('#calc').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    })
  );
  function ovTag() {
    const t = $('.ov-tag'),
      on = $('.ov-plan>.on'),
      b = C.bands && C.bands[st.band];
    if (t && on && b) t.textContent = (C.planFloor || b.name) + ' · ' + (on.classList.contains('d2') ? '2D' : '3D');
  }
  /* put the floor marker on the tower itself, wherever the picture is drawn at this screen size */
  function placePin() {
    const p = $('.ov-pin'),
      im = $('.ov-t img'),
      b = C.bands[st.band];
    // b.at is in pixels of the original picture; the browser may have loaded a smaller copy, so use the original size
    const nw = im && (+im.dataset.nw || im.naturalWidth),
      nh = im && (+im.dataset.nh || im.naturalHeight);
    if (!p || !im || !b || !b.at || !nw) return;
    const box = p.offsetParent || im.parentElement,
      ib = im.getBoundingClientRect(),
      bb = box.getBoundingClientRect(),
      s = Math.min(ib.width / nw, ib.height / nh),
      cw = nw * s,
      ch = nh * s,
      x0 = ib.left + (ib.width - cw) / 2 - bb.left,
      y0 = ib.top + ib.height - ch - bb.top;
    p.style.right = 'auto';
    p.style.left = x0 + b.at[0] * s - 8 + 'px';
    p.style.top = y0 + b.at[1] * s - 8 + 'px';
  }
  {
    const im = $('.ov-t img');
    if (im) {
      im.complete ? placePin() : im.addEventListener('load', placePin);
      addEventListener('resize', placePin);
    }
  }
  bandBtns.forEach((b) => b.addEventListener('click', () => setBand(+b.dataset.band)));
  if (C.plan2d) $$('[data-plan2d]').forEach((e) => (e.innerHTML = img2d('cover')));
  else if (PLAN) $$('[data-plan2d]').forEach((e) => (e.innerHTML = PLAN.svg({ label: false })));
  const views = $$('[data-view]');
  const setView = (v) => {
    press(
      views,
      views.find((b) => b.dataset.view === v)
    );
    $$('.ov-plan>div').forEach((d) => d.classList.toggle('on', d.classList.contains(v)));
    ovTag();
  };
  views.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $$('[data-show2d]').forEach((b) => b.addEventListener('click', () => setView('d2')));

  /* ---- price and calculator ---- */
  const q = (id) => $('#' + id),
    val = (id) => Math.max(0, parseFloat(String(q(id).value).replace(/,/g, '')) || 0);
  function calc() {
    if (!q('cRate')) return;
    const rate = val('cRate'),
      u = C.units[st.unit],
      band = C.bands[st.band] || { name: '', rise: 0 },
      rise = band.rise,
      bhk = u.bhk || '4 BHK';
    $$('.pr-t tbody tr').forEach((r, k) => {
      r.querySelector('[data-rate]').textContent = '₹' + fmt(rate);
      r.querySelector('[data-price]').textContent = money(C.units[k].sft * rate);
    });
    const base = u.sft * rate,
      floor = u.sft * rise,
      other = val('cOther') * 1e5,
      agree = base + floor + other,
      gst = q('cGst').getAttribute('aria-pressed') === 'true' ? (agree * C.gst) / 100 : 0,
      reg = (agree * val('cReg')) / 100,
      tot = agree + gst + reg;
    q('oTot').innerHTML = money(tot).replace(/ (Cr|L)$/, '<small>$1</small>');
    q('oUnit').textContent = [bhk, fmt(u.sft) + ' sft', band.name.toLowerCase()].filter(Boolean).join(' · ');
    q('oBase').textContent = money(base);
    q('oFloor').textContent = money(floor + other);
    q('oGst').textContent = money(gst);
    q('oReg').textContent = money(reg);
    [base, floor + other, gst, reg].forEach((v, i) => {
      const e = $$('.bar i')[i];
      e.style.flex = `0 1 ${tot ? (v / tot) * 100 : 0}%`;
      e.style.display = v > 0 ? '' : 'none';
    });
    const down = val('cDown') / 100,
      loan = tot * (1 - Math.min(1, down)),
      r = val('cInt') / 1200,
      n = val('cYrs') * 12,
      emi = n ? (r ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan / n) : 0;
    q('oEmi').textContent = '₹' + fmt(emi);
    q('oLoan').textContent = `Loan ${money(loan)}`;
    q('oEff').textContent = u.sft ? `₹${fmt(tot / u.sft)} per sft, all in` : '';
    q('cWa').href = wa(
      `Hello GoRealty, please send me the exact price for ${C.name}: ${[bhk, fmt(u.sft) + ' sft', band.name.toLowerCase()].filter(Boolean).join(', ')}. My estimate with ₹${fmt(rate)} per sft is ${money(tot)}.`
    );
    $$('.fld input[type=range]').forEach((e) =>
      e.style.setProperty('--v', ((e.value - e.min) / (e.max - e.min)) * 100 + '%')
    );
  }
  $$('.calc [data-for]').forEach((r) => {
    const n = q(r.dataset.for);
    r.addEventListener('input', () => {
      n.value = r.value;
      calc();
    });
    n.addEventListener('input', () => {
      r.value = parseFloat(n.value) || 0;
      calc();
    });
  });
  $$('.calc input:not([data-for])').forEach((e) => e.addEventListener('input', calc));
  const gst = $$('#cGst,#cGst0');
  gst.forEach((b) =>
    b.addEventListener('click', () => {
      press(gst, b);
      calc();
    })
  );
  if (C.units.length) setUnit(0);
  if (C.bands.length) setBand(C.startBand ?? 1);

  /* ---- master plan: choose a place, zoom, drag ---- */
  const mp = $('.mp');
  if (mp) {
    const box = $('.mp-b', mp),
      inn = $('.mp-in', mp),
      items = $$('.mp-i', mp),
      M = C.master,
      v = { s: 1, x: 0.5, y: 0.5 },
      pts = new Map();
    let cur = -1,
      moved = 0,
      pin = null;
    const draw = () => {
      const w = inn.offsetWidth,
        h = inn.offsetHeight,
        W = box.clientWidth,
        H = box.clientHeight,
        lim = (c, a, b) => {
          const k = b / 2 / (a * v.s);
          return k >= 0.5 ? 0.5 : Math.max(k, Math.min(1 - k, c));
        };
      v.x = lim(v.x, w, W);
      v.y = lim(v.y, h, H);
      inn.style.setProperty('--s', v.s);
      inn.style.transform = `translate(${W / 2 - v.x * w * v.s}px,${H / 2 - v.y * h * v.s}px) scale(${v.s})`;
      box.classList.toggle('zoomed', v.s > 1.02);
    };
    const pick = (i) => {
      cur = cur === i ? -1 : i;
      const m = M[cur];
      $$('[data-mp]', mp).forEach((b) =>
        b.setAttribute(b.hasAttribute('aria-expanded') ? 'aria-expanded' : 'aria-pressed', +b.dataset.mp === cur)
      );
      items.forEach((e, k) => e.classList.toggle('on', k === cur));
      $$('.mp-u', mp).forEach((u) => u.classList.toggle('on', +u.dataset.of === cur));
      Object.assign(v, m ? { s: m.z, x: m.x, y: m.y } : { s: 1, x: 0.5, y: 0.5 });
      draw();
      card();
    };
    const cd = document.createElement('div');
    cd.className = 'mp-card';
    cd.setAttribute('aria-live', 'polite');
    box.appendChild(cd);
    const card = () => {
      const it = items[cur];
      if (!it) {
        cd.classList.remove('on');
        return;
      }
      const t = $('button span', it),
        d = $('.mp-d>div', it);
      cd.innerHTML = `<button type="button" class="x" aria-label="Close">×</button><b></b>${d ? d.innerHTML : ''}`;
      $('b', cd).textContent = t ? t.textContent : '';
      cd.classList.add('on');
    };
    cd.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target.closest('.x')) pick(cur);
    });
    cd.addEventListener('pointerdown', (e) => e.stopPropagation());
    mp.addEventListener('click', (e) => {
      if (moved > 8 && e.target.closest('.mp-b')) return;
      const b = e.target.closest('[data-mp]'),
        z = e.target.closest('[data-mz]');
      if (b) {
        pick(+b.dataset.mp);
        const q = box.getBoundingClientRect();
        if (cur >= 0 && innerWidth <= 1080 && !box.contains(b) && (q.top < 60 || q.bottom > innerHeight)) {
          const top = scrollY + q.top - 84;
          window.__lenis ? window.__lenis.scrollTo(top) : scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
        }
      } else if (z) {
        if (z.dataset.mz === 'full')
          return document.fullscreenElement
            ? document.exitFullscreen()
            : box.requestFullscreen && box.requestFullscreen();
        v.s = Math.max(1, Math.min(4, v.s * (z.dataset.mz > 0 ? 1.5 : 1 / 1.5)));
        draw();
      } else if (e.target.closest('.mp-all')) pick(cur < 0 ? -1 : cur);
    });
    box.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.mp-z,.mp-all')) {
        moved = 0;
        return;
      }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) moved = 0;
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pin = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: v.s };
        moved = 99;
      }
    });
    addEventListener('pointermove', (e) => {
      const o = pts.get(e.pointerId);
      if (!o) return;
      const dx = e.clientX - o[0],
        dy = e.clientY - o[1];
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pin && pts.size === 2) {
        box.classList.add('grab');
        const [a, b] = [...pts.values()];
        v.s = Math.max(1, Math.min(4, (pin.s * Math.hypot(a[0] - b[0], a[1] - b[1])) / pin.d));
        draw();
      } else if (pts.size === 1) {
        moved += Math.abs(dx) + Math.abs(dy);
        if (v.s > 1.02 && moved > 8) {
          box.classList.add('grab');
          v.x -= dx / (inn.offsetWidth * v.s);
          v.y -= dy / (inn.offsetHeight * v.s);
          draw();
        }
      }
    });
    ['pointerup', 'pointercancel'].forEach((n) =>
      addEventListener(n, (e) => {
        pts.delete(e.pointerId);
        if (pts.size < 2) pin = null;
        if (!pts.size) box.classList.remove('grab');
      })
    );
    box.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length > 1 && e.cancelable) e.preventDefault();
      },
      { passive: false }
    );
    addEventListener('resize', draw);
    document.addEventListener('fullscreenchange', () => setTimeout(draw, 80));
    draw();
  }

  /* ---- brochure pages: choose a home type, enlarge its plan ---- */
  const fp = $('.fp');
  if (fp) {
    const bs = $$('[data-fp]', fp),
      vs = $$('[data-fpv]', fp);
    bs.forEach((b) =>
      b.addEventListener('click', () => {
        bs.forEach((x) => x.setAttribute('aria-pressed', x === b));
        vs.forEach((v) => v.classList.toggle('on', v.dataset.fpv === b.dataset.fp));
      })
    );
    $$('[data-fpt]', fp).forEach((b) =>
      b.addEventListener('click', () => {
        const f = b.closest('figure');
        $$('[data-fpt]', f).forEach((x) => x.setAttribute('aria-pressed', x === b));
        $$('[data-fpx]', f).forEach((x) => x.classList.toggle('on', x.dataset.fpx === b.dataset.fpt));
      })
    );
    const pz = $('.pz'),
      big = $('[data-fpbig]', fp);
    if (pz && big && pz.showModal) {
      big.addEventListener('click', () => {
        const im = $('.fp-v figure.on .fp-x.on img, .fp-v figure.on .fp-x.on svg, .fp-v figure.on > img', fp);
        if (!im) return;
        const c = im.cloneNode();
        c.removeAttribute('loading');
        const b = $('.pz-in', pz);
        b.replaceChildren(c);
        pz.showModal();
      });
      $('.pz-x', pz).addEventListener('click', () => pz.close());
    }
  }

  /* ---- gallery strip ---- */
  const gs = $('.ga-s');
  if (gs) {
    const figs = $$('figure', gs),
      cap = $('.ga-c b'),
      cnt = $('.ga-c span');
    let cur = -1,
      t = 0;
    const mark = (i) => {
      if (i === cur) return;
      cur = i;
      figs.forEach((f, k) => f.classList.toggle('on', k === i));
      cap.textContent = figs[i].dataset.cap;
      cnt.textContent = `${i + 1} of ${figs.length}`;
    };
    const go = (i, sm = true) => {
      i = (i + figs.length) % figs.length;
      mark(i);
      const run = () =>
        gs.scrollTo({
          left: figs[i].offsetLeft - gs.offsetLeft + figs[i].offsetWidth / 2 - gs.clientWidth / 2,
          behavior: sm && !reduce ? 'smooth' : 'auto',
        });
      run();
      clearTimeout(t);
      if (sm) t = setTimeout(run, 420);
    };
    figs.forEach((f, i) => f.addEventListener('click', () => go(i)));
    $('[data-prev]').addEventListener('click', () => go(cur - 1));
    $('[data-next]').addEventListener('click', () => go(cur + 1));
    let touching = false,
      s2 = 0;
    gs.addEventListener('touchstart', () => (touching = true), { passive: true });
    gs.addEventListener(
      'scroll',
      () => {
        if (!touching) return;
        clearTimeout(s2);
        s2 = setTimeout(() => {
          touching = false;
          const m = gs.scrollLeft + gs.clientWidth / 2;
          let b = 0,
            bd = 1e9;
          figs.forEach((f, i) => {
            const d = Math.abs(f.offsetLeft - gs.offsetLeft + f.offsetWidth / 2 - m);
            if (d < bd) {
              bd = d;
              b = i;
            }
          });
          mark(b);
        }, 140);
      },
      { passive: true }
    );
    go(1, false);
    addEventListener('resize', () => go(cur, false));
    addEventListener('load', () => go(cur, false));
  }

  /* ---- amenities: pins on the building ---- */
  const am = $('.am');
  if (am) {
    const pins = $$('[data-am]', am),
      ims = $$('.am-c .im img', am),
      pts = $$('.am-p', am),
      inn = $('.am-in', am),
      im0 = $('.am-in img', am);
    let a = 0,
      tm = 0,
      held = false;
    const ar = () => im0.naturalWidth && inn.style.setProperty('--ar', im0.naturalWidth / im0.naturalHeight);
    im0.complete ? ar() : im0.addEventListener('load', ar);
    const set = (i, user) => {
      a = (i + pts.length) % pts.length;
      pins.forEach((p) => p.setAttribute('aria-pressed', +p.dataset.am === a));
      ims.forEach((m, k) => m.classList.toggle('on', k === a));
      const p = pts[a];
      $('.am-c b', am).textContent = $('span', p).textContent;
      $('.am-c p', am).textContent = C.amenities[a];
      if (user) {
        held = true;
        clearInterval(tm);
        if (!reduce && innerWidth > 760) {
          inn.style.setProperty('--ox', p.style.left);
          inn.style.setProperty('--oy', p.style.top);
          inn.style.setProperty('--s', 1.12);
        }
      }
      const bx = $('.am-im', am),
        ov = Math.max(0, (inn.offsetWidth - bx.clientWidth) / 2);
      inn.style.setProperty(
        '--px',
        ov > 60 ? Math.max(-ov, Math.min(ov, ((50 - parseFloat(p.style.left)) / 100) * inn.offsetWidth)) + 'px' : '0px'
      );
      const l = $$('.am-l button', am)[a],
        box = $('.am-l', am);
      if (l && box.scrollWidth > box.clientWidth)
        box.scrollTo({
          left: l.offsetLeft - box.clientWidth / 2 + l.offsetWidth / 2,
          behavior: reduce ? 'auto' : 'smooth',
        });
    };
    pins.forEach((p) =>
      p.addEventListener('click', () => {
        const i = +p.dataset.am;
        if (am.classList.contains('open') && i === a) {
          am.classList.remove('open');
          pins.forEach((q) => q.setAttribute('aria-pressed', 'false'));
          inn.style.setProperty('--s', 1);
          return;
        }
        set(i, true);
        am.classList.add('open');
      })
    );
    $('.nx', am).addEventListener('click', () => set(a + 1, true));
    /* nothing is open until a pin is clicked */ pins.forEach((q) => q.setAttribute('aria-pressed', 'false'));
    ims.forEach((m) => m.classList.remove('on'));
  }

  /* ---- phone action bar ---- */
  const mb = $('.mbar');
  if (mb) {
    const f = () => mb.classList.toggle('on', scrollY > innerHeight * 0.6);
    addEventListener('scroll', f, { passive: true });
    f();
  }
}

/**
 * A clean-up scope for imperative browser code (sliders, carousels, the walkthrough).
 *
 * Each interactive feature runs as `init(env, ...)` from a client component's useEffect. `env` hands the feature
 * look-alikes of the browser globals it uses (addEventListener, requestAnimationFrame, setTimeout, observers ...).
 * Everything registered through them is undone by `dispose()`, so leaving a page with client-side navigation
 * leaves no listeners, timers or animation loops behind.
 */
export function createScope() {
  const ac = new AbortController();
  const signal = ac.signal;
  const cleanups = [];
  const timers = new Set();
  let alive = true;

  const withSignal = (o) => (o && typeof o === 'object' ? { ...o, signal } : { capture: !!o, signal });
  const listen = (target) => (type, fn, o) => target.addEventListener(type, fn, withSignal(o));
  const tracked = (Base) =>
    class extends Base {
      constructor(...args) {
        super(...args);
        cleanups.push(() => this.disconnect());
      }
    };
  const documentProxy = new Proxy(document, {
    get(t, k) {
      if (k === 'addEventListener') return listen(t);
      const v = Reflect.get(t, k, t);
      return typeof v === 'function' ? v.bind(t) : v;
    },
  });

  const env = {
    signal,
    get alive() {
      return alive;
    },
    on: (target, type, fn, o) => target.addEventListener(type, fn, withSignal(o)),
    addEventListener: listen(window),
    removeEventListener: (type, fn, o) => window.removeEventListener(type, fn, o),
    document: documentProxy,
    requestAnimationFrame: (cb) => (alive ? requestAnimationFrame((t) => alive && cb(t)) : 0),
    cancelAnimationFrame: (id) => cancelAnimationFrame(id),
    setTimeout: (cb, ms, ...a) => {
      const id = setTimeout(() => {
        timers.delete(id);
        if (alive) cb(...a);
      }, ms);
      timers.add(id);
      return id;
    },
    clearTimeout: (id) => {
      timers.delete(id);
      clearTimeout(id);
    },
    setInterval: (cb, ms) => {
      const id = setInterval(() => alive && cb(), ms);
      cleanups.push(() => clearInterval(id));
      return id;
    },
    clearInterval: (id) => clearInterval(id),
    IntersectionObserver: tracked(IntersectionObserver),
    ResizeObserver: tracked(ResizeObserver),
    MutationObserver: tracked(MutationObserver),
    onCleanup: (fn) => cleanups.push(fn),
  };

  return {
    env,
    dispose() {
      alive = false;
      ac.abort();
      timers.forEach(clearTimeout);
      timers.clear();
      for (const fn of cleanups.splice(0).reverse()) {
        try {
          fn();
        } catch (e) {
          console.warn(e);
        }
      }
    },
  };
}

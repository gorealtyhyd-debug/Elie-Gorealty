'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * Motion on the home page: Lenis smooth scrolling driven by GSAP's clock, the hero intro, the film push-in on scroll,
 * and the process film easing in. Sections marked `.r` rise into view. Reduced motion: everything is shown at once.
 */
export default function HomeMotion() {
  useEffect(() => {
    /* reveal on scroll */
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      }
    );
    document.querySelectorAll('.r').forEach((el) => io.observe(el));

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => io.disconnect();

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.6 });
    window.__lenis = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* in-page links glide */
    const glide = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href');
      const t = id.length > 1 && document.querySelector(id);
      if (t) {
        e.preventDefault();
        lenis.scrollTo(t, { offset: 0, duration: 1.4 });
        history.replaceState(null, '', id);
      }
    };
    document.addEventListener('click', glide);

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero h1 .ln>span', { yPercent: 110, duration: 1.3, stagger: 0.14, delay: 0.15 })
        .from(
          '.hero .h-in',
          {
            opacity: 0,
            y: 28,
            filter: 'blur(10px)',
            duration: 1.1,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'filter',
          },
          '-=.9'
        );
      gsap.to('.hero .media', {
        scale: 1.14,
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-in', {
        y: -90,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: '25% top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo(
        '.ps-film',
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '#process', start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });
    /* trigger positions once fonts and images have settled */
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    /* arriving with #enquire etc. in the address */
    if (location.hash.length > 1)
      setTimeout(() => document.querySelector(location.hash) && lenis.scrollTo(location.hash, { immediate: true }), 50);

    return () => {
      io.disconnect();
      removeEventListener('load', refresh);
      document.removeEventListener('click', glide);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);
  return null;
}

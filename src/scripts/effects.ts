import { clamp, onFrame, reducedMotion } from './scroll';

/**
 * Inner-page heroes (UPDRAFT): as you scroll on, the photograph blurs, dims
 * and shrinks back — a camera pulling away rather than a fade.
 */
export function initPageHero() {
  const hero = document.querySelector<HTMLElement>('[data-page-hero]');
  const stage = hero?.querySelector<HTMLElement>('[data-page-hero-stage]');
  if (!hero || !stage || reducedMotion()) return;
  onFrame(() => {
    const r = hero.getBoundingClientRect();
    if (r.bottom < 0) return;
    const h = r.height || window.innerHeight;
    const p = clamp(-r.top / h);
    stage.style.transform = `translate3d(0, ${(p * h * 0.45).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
    stage.style.filter = p > 0.01 ? `blur(${(p * 16).toFixed(1)}px) brightness(${(1 - p * 0.5).toFixed(3)})` : 'none';
  });
}

/**
 * The three discipline panels (UPDRAFT's fleet): they slide in from the right
 * one after another the first time the section is seen.
 */
export function initPanels() {
  const el = document.querySelector<HTMLElement>('[data-panels]');
  if (!el) return;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('is-shown');
      io.disconnect();
    },
    { threshold: 0.2 },
  );
  io.observe(el);
}

/**
 * Sizes a single line of text so it spans its parent's content box exactly —
 * the footer wordmark runs edge to edge without guessing at vw values.
 */
export function initFitText() {
  const els = document.querySelectorAll<HTMLElement>('[data-fit]');
  els.forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const s = getComputedStyle(parent);
      const available = parent.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      const natural = el.offsetWidth;
      if (natural > 0) el.style.fontSize = `${(PROBE * available) / natural}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    new ResizeObserver(fit).observe(parent);
  });
}

/** The nav gains a firmer ground once the page has scrolled. */
export function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;
  let was = false;
  onFrame(() => {
    const is = window.scrollY > 40;
    if (is !== was) nav.classList.toggle('is-scrolled', is);
    was = is;
  });
}

/** The floating "start a project" box steps aside when the footer arrives. */
export function initFloatingCta() {
  const cta = document.querySelector<HTMLElement>('[data-float-cta]');
  const footer = document.querySelector('footer');
  if (!cta || !footer) return;
  new IntersectionObserver(([e]) => cta.classList.toggle('is-away', e.isIntersecting), {
    rootMargin: '0px 0px -80px 0px',
  }).observe(footer);
}

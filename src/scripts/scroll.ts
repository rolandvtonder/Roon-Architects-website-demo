import Lenis from 'lenis';

/**
 * One rAF loop for the whole page (UPDRAFT). Lenis advances first, then
 * every scroll-driven module reads its own rect and writes styles directly —
 * nothing re-renders mid-scroll.
 */

type Tick = (time: number) => void;

const subscribers = new Set<Tick>();
let lenis: Lenis | null = null;
let started = false;

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startScroll() {
  if (started) return;
  started = true;
  if (!reducedMotion()) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.9 });
  }
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

export function onFrame(fn: Tick): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** Glides to an absolute scroll position. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: reducedMotion() ? 'auto' : 'smooth' });
}

export function stopScroll(stop: boolean) {
  if (!lenis) return;
  if (stop) lenis.stop();
  else lenis.start();
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Linear 0→1 between a and b. */
export const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
/** Cubic ease-out 0→1 between a and b. */
export const span = (p: number, a: number, b: number) => 1 - Math.pow(1 - ramp(p, a, b), 3);

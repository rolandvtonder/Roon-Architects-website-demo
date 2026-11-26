/**
 * Adds `.is-in` to every `[data-reveal]` / `[data-reveal-group]` element the
 * first time it enters the viewport. Masked headline lines inside a group
 * stagger through their own `--d` delays.
 */
export function initReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]');
  if (!els.length) return;
  const make = (rootMargin: string) => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      },
      { rootMargin },
    );
    return io;
  };
  // In flowing content, wait until an element is well into view. On the
  // pinned stage nothing scrolls past the fold, so any visible pixel counts.
  const flow = make('0px 0px -12% 0px');
  const pinned = make('0px');
  els.forEach((el) => (el.closest('[data-stage]') ? pinned : flow).observe(el));
}

/** Counts `[data-count]` numbers up when they are first seen. */
export function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.count);
    const fmt = (n: number) => Math.round(n).toLocaleString(document.documentElement.lang).replace(/,/g, ' ');
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const t0 = performance.now();
    const dur = 1600;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      run(e.target as HTMLElement);
      io.unobserve(e.target);
    }
  });
  els.forEach((el) => io.observe(el));
}

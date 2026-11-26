import { stopScroll } from './scroll';

/**
 * The menu (UPDRAFT): three slabs wipe in from the right one after another —
 * ink, Atlantic, whitewash — and the whitewash one stays to hold the items.
 * Hovering an item ripples it like light on water: an SVG turbulence +
 * displacement filter whose strength and phase are animated per frame.
 *
 * Closed, the panel is `inert` so it can't take focus; open, focus is kept
 * inside it and Escape closes it.
 */
export function initMenu() {
  const root = document.querySelector<HTMLElement>('[data-menu]');
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]');
  if (!root || !toggles.length) return;
  const panel = root.querySelector<HTMLElement>('nav')!;
  const turb = root.querySelector<SVGFETurbulenceElement>('feTurbulence');
  const disp = root.querySelector<SVGFEDisplacementMapElement>('feDisplacementMap');
  const items = root.querySelectorAll<HTMLAnchorElement>('[data-menu-item]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let open = false;
  let opener: HTMLElement | null = null;

  const set = (next: boolean) => {
    open = next;
    root.classList.toggle('is-open', open);
    root.inert = !open;
    root.setAttribute('aria-hidden', String(!open));
    document.documentElement.classList.toggle('menu-open', open);
    toggles.forEach((b) => {
      b.setAttribute('aria-expanded', String(open));
      const label = b.querySelector('[data-menu-label]');
      if (label) label.textContent = open ? b.dataset.closeLabel! : b.dataset.openLabel!;
    });
    stopScroll(open);
    if (open) {
      opener = document.activeElement as HTMLElement;
      window.setTimeout(() => items[0]?.focus({ preventScroll: true }), reduce ? 0 : 420);
    } else {
      opener?.focus({ preventScroll: true });
    }
  };

  toggles.forEach((b) => b.addEventListener('click', () => set(!open)));
  root.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => set(false)));

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') {
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>('a[href], button:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      const closeBtn = document.querySelector<HTMLElement>('[data-menu-toggle]');
      if (closeBtn) focusables.unshift(closeBtn);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Water ripple, only while an item is hovered or focused.
  let raf = 0;
  const startRipple = (a: HTMLElement) => {
    if (reduce || !turb || !disp) return;
    cancelAnimationFrame(raf);
    items.forEach((i) => (i.style.filter = i === a ? 'url(#ripple)' : 'none'));
    let t = 0;
    let amp = 0;
    const loop = () => {
      t += 0.016;
      amp = Math.min(1, amp + 0.08);
      turb.setAttribute(
        'baseFrequency',
        `${(0.012 + Math.sin(t * 2.1) * 0.004).toFixed(4)} ${(0.06 + Math.cos(t * 1.7) * 0.02).toFixed(4)}`,
      );
      turb.setAttribute('seed', String(Math.floor(t * 12) % 50));
      disp.setAttribute('scale', (amp * 8).toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  };
  const stopRipple = () => {
    cancelAnimationFrame(raf);
    items.forEach((i) => (i.style.filter = 'none'));
  };
  items.forEach((a) => {
    a.addEventListener('mouseenter', () => {
      panel.classList.add('has-hover');
      a.classList.add('is-hover');
      startRipple(a);
    });
    a.addEventListener('mouseleave', () => {
      panel.classList.remove('has-hover');
      a.classList.remove('is-hover');
      stopRipple();
    });
    a.addEventListener('focus', () => startRipple(a));
    a.addEventListener('blur', stopRipple);
  });
}

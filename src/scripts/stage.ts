import { clamp, lerp, onFrame, ramp, reducedMotion, scrollToY, span } from './scroll';

/*
  The home stage — Marlin's scroll-choreographed scene, rebuilt on photographs.

  The wrapper is tall; its child is sticky and fills the viewport. Scroll
  progress p (0 → 1 through the wrapper) drives everything:

    film      five photographs crossfade at FRAME boundaries, each with a slow
              push-in, so the stills read as one continuous camera move
    groups    three content groups travel as a vertical filmstrip with
              parallax — they do not move as one block (Marlin's g53/g54/g55)
    scrims    one per group, keyed to the ink so copy never depends on the
              photo happening to be dark in the right place
    exit      over the last beat the film blurs, dims and pulls back
              (UPDRAFT's camera move) as the page hands over to the panels

  Offsets are in vh so the composition holds at every size. Without JS, or
  with reduced motion, `.stage-on` is never set and the three groups sit in
  normal flow — readable, indexable, nothing hidden.
*/

/** Where each photograph takes over (and the last one ends). */
const FRAMES = [0, 0.22, 0.42, 0.62, 0.82, 1];
const FADE = 0.035;

const P = {
  /* group 1 leaves while group 2 arrives and group 3 rises to its mid mark */
  move1: [0.26, 0.48],
  /* group 2 leaves while group 3 settles; lands at 0.82 so it holds a beat */
  move2: [0.6, 0.82],
  exit: [0.9, 1],
} as const;

/** Filmstrip positions in vh: start → mid (after move1) → end (after move2). */
const G = {
  g1: { start: 0, end: -105 },
  g2: { enter: 105, mid: 0, end: -115 },
  g3: { enter: 140, mid: 72, end: 0 },
} as const;

/** Where to park the scroll when focus lands in a group. */
const GROUP_P = [0, 0.54, 0.9];

export function initStage() {
  const stage = document.querySelector<HTMLElement>('[data-stage]');
  if (!stage || reducedMotion()) return;
  document.documentElement.classList.add('stage-on');

  const frames = Array.from(stage.querySelectorAll<HTMLElement>('[data-frame]'));
  const film = stage.querySelector<HTMLElement>('[data-film]')!;
  const groups = [1, 2, 3].map((n) => stage.querySelector<HTMLElement>(`[data-group="${n}"]`)!);
  const scrims = [1, 2, 3].map((n) => stage.querySelector<HTMLElement>(`[data-scrim="${n}"]`)!);
  const cards = Array.from(stage.querySelectorAll<HTMLElement>('[data-card]'));
  const rail = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-scene]'));
  const captions = Array.from(stage.querySelectorAll<HTMLElement>('[data-caption]'));
  const bar = stage.querySelector<HTMLElement>('[data-progress]');

  const progressToY = (p: number) => {
    const top = stage.getBoundingClientRect().top + window.scrollY;
    return top + p * (stage.offsetHeight - window.innerHeight);
  };

  rail.forEach((b, i) =>
    b.addEventListener('click', () => scrollToY(progressToY((FRAMES[i] + FRAMES[i + 1]) / 2))),
  );

  // Keyboard users tabbing into an off-screen group are carried to it.
  groups.forEach((g, i) =>
    g.addEventListener('focusin', () => {
      const y = progressToY(GROUP_P[i]);
      if (Math.abs(window.scrollY - y) > 40) window.scrollTo({ top: y });
    }),
  );

  let last = -1;
  onFrame(() => {
    const r = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh || r.top > vh * 1.5) return;
    const p = clamp(-r.top / Math.max(1, r.height - vh));
    if (Math.abs(p - last) < 0.0004) return;
    last = p;

    /* ---- film ---- */
    let active = 0;
    frames.forEach((f, i) => {
      const a = FRAMES[i];
      const b = FRAMES[i + 1];
      const fadeIn = i === 0 ? 1 : ramp(p, a - FADE, a + FADE);
      const fadeOut = i === frames.length - 1 ? 1 : 1 - ramp(p, b - FADE, b + FADE);
      const o = Math.min(fadeIn, fadeOut);
      const local = ramp(p, a - FADE, b + FADE);
      const drift = (i % 2 ? -1 : 1) * (local - 0.5) * 3;
      f.style.opacity = o.toFixed(3);
      f.style.transform = `translate3d(${drift.toFixed(2)}%,0,0) scale(${(1.14 - local * 0.14).toFixed(4)})`;
      if (p >= a) active = i;
    });
    const e = ramp(p, P.exit[0], P.exit[1]);
    film.style.filter = e > 0.001 ? `blur(${(e * 14).toFixed(1)}px) brightness(${(1 - e * 0.45).toFixed(3)})` : 'none';
    film.style.transform = `scale(${(1 - e * 0.06).toFixed(4)})`;

    /* ---- groups ---- */
    const m1 = ramp(p, P.move1[0], P.move1[1]);
    const m2 = ramp(p, P.move2[0], P.move2[1]);
    const y1 = lerp(G.g1.start, G.g1.end, m1);
    const y2 = lerp(lerp(G.g2.enter, G.g2.mid, m1), G.g2.end, m2);
    const y3 = lerp(lerp(G.g3.enter, G.g3.mid, m1), G.g3.end, m2);
    groups[0].style.transform = `translate3d(0,${y1.toFixed(2)}vh,0)`;
    groups[1].style.transform = `translate3d(0,${y2.toFixed(2)}vh,0)`;
    groups[2].style.transform = `translate3d(0,${y3.toFixed(2)}vh,0)`;
    groups[2].style.opacity = (1 - e * 0.6).toFixed(3);
    groups.forEach((g, i) => {
      const y = [y1, y2, y3][i];
      g.style.visibility = y < -125 || y > 135 ? 'hidden' : 'visible';
    });

    cards.forEach((c, i) => {
      const t = span(p, P.move1[0] + 0.04 + i * 0.025, P.move1[1] + i * 0.015);
      c.style.opacity = t.toFixed(3);
      c.style.transform = `translate3d(0,${((1 - t) * 40).toFixed(1)}px,0)`;
    });

    /* ---- scrims ---- */
    scrims[0].style.opacity = (1 - m1).toFixed(3);
    scrims[1].style.opacity = (m1 * (1 - m2)).toFixed(3);
    scrims[2].style.opacity = m2.toFixed(3);

    /* ---- index rail + captions ---- */
    rail.forEach((b, i) => b.classList.toggle('is-active', i === active));
    rail.forEach((b, i) => (i === active ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    captions.forEach((c, i) => c.classList.toggle('is-active', i === active));
    if (bar) bar.style.transform = `scaleY(${p.toFixed(4)})`;
  });
}

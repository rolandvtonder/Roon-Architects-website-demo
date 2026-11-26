import { stopScroll } from './scroll';

/**
 * Gallery lightbox on a native <dialog>: it brings its own focus trap, Escape
 * handling and backdrop. Arrow keys step through the gallery the photo came
 * from; the caption is the photo's alt text.
 */
export function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lb-src]'));
  if (!dialog || !triggers.length) return;
  const img = dialog.querySelector<HTMLImageElement>('img')!;
  const cap = dialog.querySelector<HTMLElement>('[data-lb-caption]')!;
  const count = dialog.querySelector<HTMLElement>('[data-lb-count]')!;
  let list: HTMLButtonElement[] = [];
  let index = 0;

  const show = (i: number) => {
    index = (i + list.length) % list.length;
    const b = list[index];
    img.src = b.dataset.lbSrc!;
    img.alt = b.dataset.lbAlt ?? '';
    img.width = Number(b.dataset.lbW);
    img.height = Number(b.dataset.lbH);
    cap.textContent = b.dataset.lbAlt ?? '';
    count.textContent = `${index + 1} / ${list.length}`;
    // Warm the next one.
    const next = list[(index + 1) % list.length];
    if (next) new Image().src = next.dataset.lbSrc!;
  };

  triggers.forEach((b) =>
    b.addEventListener('click', () => {
      const group = b.dataset.lbGroup;
      list = triggers.filter((t) => t.dataset.lbGroup === group);
      show(list.indexOf(b));
      dialog.showModal();
      stopScroll(true);
    }),
  );

  dialog.addEventListener('close', () => stopScroll(false));
  dialog.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lb-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-lb-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  // Swipe on touch screens.
  let x0 = 0;
  dialog.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  dialog.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
}

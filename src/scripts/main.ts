import { startScroll } from './scroll';
import { initCounters, initReveals } from './reveal';
import { initMenu } from './menu';
import { initStage } from './stage';
import { initFitText, initFloatingCta, initNav, initPageHero, initPanels } from './effects';
import { initLightbox } from './lightbox';

// The pinned stage depends on scroll position; always start at the top.
if ('scrollRestoration' in history && document.querySelector('[data-stage]')) {
  history.scrollRestoration = 'manual';
}

startScroll();
initStage();
initPageHero();
initNav();
initMenu();
initReveals();
initCounters();
initPanels();
initFitText();
initFloatingCta();
initLightbox();

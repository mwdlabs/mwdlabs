/**
 * Termine l'écran de chargement déclaré dans public/index.html :
 * attend que la page soit prête (et une durée minimale pour laisser
 * l'animation du logo se jouer), passe à 100 %, puis le retire.
 */

const FIRST_VISIT_MIN_MS = 1800;
const RETURN_VISIT_MIN_MS = 700;
const SEEN_KEY = 'mwd-preloader-seen';

const waitForPageLoad = () =>
  new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });

const waitForFonts = () => (document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve());

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const minimumDuration = () => {
  try {
    const seen = sessionStorage.getItem(SEEN_KEY);
    sessionStorage.setItem(SEEN_KEY, '1');
    return seen ? RETURN_VISIT_MIN_MS : FIRST_VISIT_MIN_MS;
  } catch {
    return RETURN_VISIT_MIN_MS;
  }
};

export async function finishPreloader() {
  const element = document.getElementById('mwd-preloader');
  if (!element) return;
  const controller = window.__mwdPreloader;
  const elapsed = performance.now();

  await Promise.all([waitForPageLoad(), waitForFonts()]);
  await wait(Math.max(0, minimumDuration() - elapsed));

  if (controller) {
    clearInterval(controller.timer);
    controller.set(100);
  }
  await wait(350);
  element.classList.add('is-done');
  element.addEventListener('transitionend', () => element.remove(), { once: true });
  setTimeout(() => element.remove(), 1600);
}

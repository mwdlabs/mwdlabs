/**
 * Traduit les choix de l'utilisateur en signaux Google Consent Mode v2
 * et les transmet au gtag déclaré dans public/index.html.
 */
import { COOKIE_CATEGORIES } from './cookieCategories';

/** { analytics: true, ... } -> { analytics_storage: 'granted', ... } */
export const toGoogleSignals = (choices) =>
  COOKIE_CATEGORIES.reduce((signals, category) => {
    const state = choices[category.id] ? 'granted' : 'denied';
    category.googleSignals.forEach((signal) => { signals[signal] = state; });
    return signals;
  }, {});

export const pushGoogleConsent = (signals) => {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', signals);
  }
};

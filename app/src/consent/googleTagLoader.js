/**
 * Charge le script Google tag (gtag.js) une seule fois, et seulement
 * quand une catégorie qui en a besoin est acceptée (Consent Mode « basique »).
 */
import { GA_MEASUREMENT_ID } from './trackingConfig';

let loaded = false;

export const loadGoogleTag = () => {
  if (loaded || !GA_MEASUREMENT_ID) return;
  loaded = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

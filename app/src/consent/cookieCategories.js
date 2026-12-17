/**
 * Catalogue des catégories de cookies du site.
 * Source unique de vérité : chaque catégorie décrit les traceurs réellement
 * utilisés et les signaux Google Consent Mode qu'elle pilote.
 * Les textes affichés sont dans translations.*.js (clé cookies.categories.<id>).
 */

export const CATEGORY_IDS = Object.freeze({
  NECESSARY: 'necessary',
  PREFERENCES: 'preferences',
  ANALYTICS: 'analytics',
  MARKETING: 'marketing',
});

export const COOKIE_CATEGORIES = Object.freeze([
  {
    id: CATEGORY_IDS.NECESSARY,
    locked: true,
    googleSignals: ['security_storage'],
    cookies: [
      { name: 'mwd-consent', provider: 'MWD Labs', duration: { fr: '12 mois', en: '12 months' }, storage: 'localStorage' },
      { name: 'language', provider: 'MWD Labs', duration: { fr: 'Persistant', en: 'Persistent' }, storage: 'localStorage' },
      { name: 'theme', provider: 'MWD Labs', duration: { fr: 'Persistant', en: 'Persistent' }, storage: 'localStorage' },
    ],
  },
  {
    id: CATEGORY_IDS.PREFERENCES,
    locked: false,
    googleSignals: ['functionality_storage', 'personalization_storage'],
    cookies: [
      { name: '__cf_bm, _cfuvid', provider: 'Calendly (Cloudflare)', duration: { fr: '30 min / session', en: '30 min / session' }, storage: 'cookie' },
      { name: 'OptanonConsent, _calendly_session', provider: 'Calendly', duration: { fr: "Jusqu'à 1 an", en: 'Up to 1 year' }, storage: 'cookie' },
    ],
  },
  {
    id: CATEGORY_IDS.ANALYTICS,
    locked: false,
    googleSignals: ['analytics_storage'],
    cookies: [
      { name: '_ga', provider: 'Google Analytics 4', duration: { fr: '2 ans', en: '2 years' }, storage: 'cookie' },
      { name: '_ga_*', provider: 'Google Analytics 4', duration: { fr: '2 ans', en: '2 years' }, storage: 'cookie' },
    ],
  },
  {
    id: CATEGORY_IDS.MARKETING,
    locked: false,
    googleSignals: ['ad_storage', 'ad_user_data', 'ad_personalization'],
    cookies: [
      { name: '_gcl_*', provider: 'Google Ads', duration: { fr: '90 jours', en: '90 days' }, storage: 'cookie' },
      { name: 'IDE, test_cookie', provider: 'Google (DoubleClick)', duration: { fr: "Jusqu'à 13 mois", en: 'Up to 13 months' }, storage: 'cookie' },
    ],
  },
]);

/** Motifs des cookies à effacer quand une catégorie est refusée. */
export const COOKIE_PATTERNS_BY_CATEGORY = Object.freeze({
  [CATEGORY_IDS.ANALYTICS]: [/^_ga$/, /^_ga_/, /^_gid$/, /^_gat/],
  [CATEGORY_IDS.MARKETING]: [/^_gcl_/, /^_gac_/],
  [CATEGORY_IDS.PREFERENCES]: [],
});

/** Choix par défaut : tout refusé sauf le strict nécessaire. */
export const buildChoices = (granted) =>
  COOKIE_CATEGORIES.reduce((acc, category) => {
    acc[category.id] = category.locked ? true : Boolean(granted);
    return acc;
  }, {});

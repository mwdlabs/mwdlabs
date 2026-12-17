/**
 * Lecture / écriture du consentement dans localStorage.
 * Ne connaît ni React ni Google : il ne fait que persister un enregistrement daté.
 */

export const CONSENT_STORAGE_KEY = 'mwd-consent';
export const CONSENT_VERSION = 1;
const LEGACY_KEY = 'cookieConsent';
const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

const isValidRecord = (record) =>
  record &&
  record.version === CONSENT_VERSION &&
  typeof record.choices === 'object' &&
  typeof record.expiresAt === 'number' &&
  record.expiresAt > Date.now();

/** Retourne l'enregistrement valide, ou null s'il faut redemander. */
export const readConsent = () => {
  try {
    localStorage.removeItem(LEGACY_KEY);
    const record = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY));
    return isValidRecord(record) ? record : null;
  } catch {
    return null;
  }
};

/**
 * Enregistre les choix. `googleSignals` est stocké tel quel pour que
 * public/index.html puisse le réappliquer avant le chargement de React.
 */
export const writeConsent = (choices, googleSignals) => {
  const now = Date.now();
  const record = {
    version: CONSENT_VERSION,
    choices,
    googleSignals,
    updatedAt: new Date(now).toISOString(),
    expiresAt: now + TWELVE_MONTHS_MS,
  };
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    /* Stockage indisponible (navigation privée stricte) : le choix vaut pour la session. */
  }
  return record;
};

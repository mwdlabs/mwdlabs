/**
 * État du consentement partagé dans l'application.
 * Orchestre : stockage, Consent Mode Google, chargement de gtag, nettoyage.
 */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CATEGORY_IDS, buildChoices } from './cookieCategories';
import { readConsent, writeConsent } from './consentStorage';
import { pushGoogleConsent, toGoogleSignals } from './googleConsentMode';
import { loadGoogleTag } from './googleTagLoader';
import { clearDeniedCookies } from './cookieCleaner';

const ConsentContext = createContext(null);

const needsGoogleTag = (choices) =>
  Boolean(choices[CATEGORY_IDS.ANALYTICS] || choices[CATEGORY_IDS.MARKETING]);

const applyChoices = (choices) => {
  if (needsGoogleTag(choices)) loadGoogleTag();
  clearDeniedCookies(choices);
};

export const ConsentProvider = ({ children }) => {
  const [record, setRecord] = useState(() => readConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    if (record) applyChoices(record.choices);
    // Appliqué une seule fois au démarrage pour un visiteur déjà connu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = useCallback((choices) => {
    const fullChoices = { ...buildChoices(false), ...choices, [CATEGORY_IDS.NECESSARY]: true };
    const signals = toGoogleSignals(fullChoices);
    pushGoogleConsent(signals);
    applyChoices(fullChoices);
    setRecord(writeConsent(fullChoices, signals));
    setPreferencesOpen(false);
  }, []);

  const value = useMemo(() => ({
    hasDecided: Boolean(record),
    choices: record ? record.choices : buildChoices(false),
    updatedAt: record ? record.updatedAt : null,
    isAllowed: (categoryId) => Boolean(record && record.choices[categoryId]),
    acceptAll: () => save(buildChoices(true)),
    rejectAll: () => save(buildChoices(false)),
    save,
    allow: (categoryId) => save({ ...(record ? record.choices : {}), [categoryId]: true }),
    preferencesOpen,
    openPreferences: () => setPreferencesOpen(true),
    closePreferences: () => setPreferencesOpen(false),
  }), [record, preferencesOpen, save]);

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
};

export const useConsent = () => {
  const context = useContext(ConsentContext);
  if (!context) throw new Error('useConsent doit être utilisé dans un ConsentProvider');
  return context;
};

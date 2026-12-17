import React from 'react';
import { useConsent } from '../../consent/ConsentContext';
import { useTranslation } from '../../hooks/useTranslation';
import './CookieSettingsButton.css';

/** Petit bouton flottant pour revenir sur ses choix à tout moment. */
function CookieSettingsButton() {
  const { t } = useTranslation();
  const { hasDecided, preferencesOpen, openPreferences } = useConsent();
  if (!hasDecided || preferencesOpen) return null;

  return (
    <button type="button" className="cc-fab" onClick={openPreferences} aria-label={t('cookies.settingsButton')}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
        <path d="M8.5 8.5h.01M16 15.5h.01M12 12h.01M11 17h.01M7 14h.01" />
      </svg>
      <span className="cc-fab__label">{t('cookies.settingsButton')}</span>
    </button>
  );
}

export default CookieSettingsButton;

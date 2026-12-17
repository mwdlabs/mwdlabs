import React from 'react';
import { Link } from 'react-router-dom';
import { useConsent } from '../../consent/ConsentContext';
import { useTranslation } from '../../hooks/useTranslation';
import './cookieShared.css';
import './CookieBanner.css';

/**
 * Premier contact : trois choix de même poids visuel
 * (Tout refuser / Personnaliser / Tout accepter), comme l'exige la Loi 25.
 */
function CookieBanner() {
  const { t } = useTranslation();
  const { hasDecided, preferencesOpen, acceptAll, rejectAll, openPreferences } = useConsent();

  if (hasDecided || preferencesOpen) return null;

  return (
    <section className="cb" aria-label={t('cookies.title')}>
      <div className="cb__glow" aria-hidden="true" />
      <div className="cb__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
          <path d="M8.5 8.5h.01M16 15.5h.01M12 12h.01M11 17h.01M7 14h.01" />
        </svg>
      </div>
      <div className="cb__text">
        <strong className="cb__title">{t('cookies.title')}</strong>
        <p className="cb__desc">
          {t('cookies.description')}{' '}
          <Link to="/privacy" className="cc-link">{t('cookies.learnMore')}</Link>
        </p>
      </div>
      <div className="cb__actions">
        <button type="button" className="cc-btn cc-btn--ghost" onClick={rejectAll}>{t('cookies.rejectAll')}</button>
        <button type="button" className="cc-btn cc-btn--ghost" onClick={openPreferences}>{t('cookies.customize')}</button>
        <button type="button" className="cc-btn cc-btn--primary" onClick={acceptAll}>{t('cookies.acceptAll')}</button>
      </div>
    </section>
  );
}

export default CookieBanner;

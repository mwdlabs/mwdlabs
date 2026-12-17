import React from 'react';
import { useConsent } from '../../consent/ConsentContext';
import { useTranslation } from '../../hooks/useTranslation';
import './cookieShared.css';
import './ConsentGate.css';

/**
 * N'affiche son contenu que si la catégorie demandée est acceptée.
 * Sinon, propose de l'activer sur place (ou d'ouvrir le service ailleurs).
 */
function ConsentGate({ category, provider, fallbackUrl, minHeight = 420, children }) {
  const { t } = useTranslation();
  const { isAllowed, allow, openPreferences } = useConsent();

  if (isAllowed(category)) return children;

  return (
    <div className="cg" style={{ minHeight }}>
      <div className="cg__card">
        <div className="cg__lock" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="10" width="16" height="11" rx="2.5" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
        <h3 className="cg__title">{t('cookies.gate.title')}</h3>
        <p className="cg__desc">{t('cookies.gate.description').replace('{provider}', provider)}</p>
        <div className="cg__actions">
          <button type="button" className="cc-btn cc-btn--primary" onClick={() => allow(category)}>{t('cookies.gate.allow')}</button>
          <button type="button" className="cc-btn cc-btn--ghost" onClick={openPreferences}>{t('cookies.gate.manage')}</button>
        </div>
        {fallbackUrl && (
          <a className="cg__fallback" href={fallbackUrl} target="_blank" rel="noopener noreferrer">{t('cookies.gate.fallback')}</a>
        )}
      </div>
    </div>
  );
}

export default ConsentGate;

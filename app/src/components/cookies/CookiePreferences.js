import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COOKIE_CATEGORIES } from '../../consent/cookieCategories';
import { useConsent } from '../../consent/ConsentContext';
import { useTranslation } from '../../hooks/useTranslation';
import CookieCategoryRow from './CookieCategoryRow';
import './cookieShared.css';
import './CookiePreferences.css';

/** Fenêtre de réglage fin, catégorie par catégorie. */
function CookiePreferences() {
  const { t, language } = useTranslation();
  const { preferencesOpen, closePreferences, choices, save, acceptAll, rejectAll, updatedAt } = useConsent();
  const [draft, setDraft] = useState(choices);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!preferencesOpen) return undefined;
    setDraft(choices);
    const previousFocus = document.activeElement;
    dialogRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') closePreferences(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previousFocus?.focus?.();
    };
  }, [preferencesOpen, choices, closePreferences]);

  if (!preferencesOpen) return null;

  const formattedDate = updatedAt
    ? new Date(updatedAt).toLocaleString(language === 'fr' ? 'fr-CA' : 'en-CA', { dateStyle: 'long', timeStyle: 'short' })
    : null;

  return (
    <div className="cc-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) closePreferences(); }}>
      <div
        ref={dialogRef}
        className="cc-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cc-modal-title"
        tabIndex={-1}
      >
        <header className="cc-modal__head">
          <div>
            <span className="cc-modal__eyebrow">✦ MWD Labs</span>
            <h2 id="cc-modal-title" className="cc-modal__title">{t('cookies.preferencesTitle')}</h2>
          </div>
          <button type="button" className="cc-modal__close" onClick={closePreferences} aria-label={t('cookies.close')}>✕</button>
        </header>

        <div className="cc-modal__body">
          <p className="cc-modal__intro">
            {t('cookies.preferencesIntro')}{' '}
            <Link to="/privacy" onClick={closePreferences} className="cc-link">{t('cookies.learnMore')}</Link>
          </p>
          <ul className="cc-list">
            {COOKIE_CATEGORIES.map((category) => (
              <CookieCategoryRow
                key={category.id}
                category={category}
                checked={Boolean(draft[category.id])}
                onChange={(value) => setDraft((d) => ({ ...d, [category.id]: value }))}
              />
            ))}
          </ul>
          {formattedDate && (
            <p className="cc-modal__stamp">{t('cookies.lastUpdated')} {formattedDate}</p>
          )}
        </div>

        <footer className="cc-modal__foot">
          <button type="button" className="cc-btn cc-btn--ghost" onClick={rejectAll}>{t('cookies.rejectAll')}</button>
          <button type="button" className="cc-btn cc-btn--ghost" onClick={acceptAll}>{t('cookies.acceptAll')}</button>
          <button type="button" className="cc-btn cc-btn--primary" onClick={() => save(draft)}>{t('cookies.save')}</button>
        </footer>
      </div>
    </div>
  );
}

export default CookiePreferences;

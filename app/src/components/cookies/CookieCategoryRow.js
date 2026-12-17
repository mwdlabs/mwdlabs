import React, { useState } from 'react';
import ToggleSwitch from './ToggleSwitch';
import { useTranslation } from '../../hooks/useTranslation';

/** Une catégorie de cookies : titre, explication, interrupteur et tableau des traceurs. */
function CookieCategoryRow({ category, checked, onChange }) {
  const { t, language } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const key = `cookies.categories.${category.id}`;
  const switchId = `cookie-switch-${category.id}`;
  const detailsId = `cookie-details-${category.id}`;

  return (
    <li className={`cc-row${checked ? ' is-on' : ''}`}>
      <div className="cc-row__head">
        <div className="cc-row__text">
          <label htmlFor={switchId} className="cc-row__title">{t(`${key}.title`)}</label>
          <p className="cc-row__desc">{t(`${key}.description`)}</p>
        </div>
        {category.locked ? (
          <span className="cc-row__always">{t('cookies.alwaysOn')}</span>
        ) : (
          <ToggleSwitch
            id={switchId}
            checked={checked}
            onChange={onChange}
            label={t(`${key}.title`)}
          />
        )}
      </div>

      <button
        type="button"
        className="cc-row__more"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((v) => !v)}
      >
        {expanded ? t('cookies.hideDetails') : t('cookies.showDetails')} ({category.cookies.length})
        <span className={`cc-row__chev${expanded ? ' is-open' : ''}`} aria-hidden="true">▾</span>
      </button>

      {expanded && (
        <div id={detailsId} className="cc-table-wrap">
          <table className="cc-table">
            <thead>
              <tr>
                <th>{t('cookies.columnName')}</th>
                <th>{t('cookies.columnProvider')}</th>
                <th>{t('cookies.columnDuration')}</th>
              </tr>
            </thead>
            <tbody>
              {category.cookies.map((cookie) => (
                <tr key={cookie.name}>
                  <td><code>{cookie.name}</code></td>
                  <td>{cookie.provider}</td>
                  <td>{cookie.duration[language] || cookie.duration.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </li>
  );
}

export default CookieCategoryRow;

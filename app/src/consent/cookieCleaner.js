/**
 * Efface les cookies d'une catégorie retirée, sur le domaine courant
 * et sur le domaine parent (ex. .mwdlabs.ca), là où Google les dépose.
 */
import { COOKIE_PATTERNS_BY_CATEGORY } from './cookieCategories';

const domainVariants = () => {
  const host = window.location.hostname;
  const parts = host.split('.');
  const variants = ['', host];
  if (parts.length >= 2) variants.push(`.${parts.slice(-2).join('.')}`);
  return variants;
};

const expireCookie = (name) => {
  domainVariants().forEach((domain) => {
    const domainPart = domain ? `; domain=${domain}` : '';
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
  });
};

export const clearDeniedCookies = (choices) => {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter(Boolean);
  Object.entries(COOKIE_PATTERNS_BY_CATEGORY).forEach(([categoryId, patterns]) => {
    if (choices[categoryId]) return;
    names
      .filter((name) => patterns.some((pattern) => pattern.test(name)))
      .forEach(expireCookie);
  });
};

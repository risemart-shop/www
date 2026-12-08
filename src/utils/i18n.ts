export type Locale = 'th' | 'en';

export const LOCALE_COOKIE = 'rm_lang';

export const SITE_URL = 'https://risemart.shop';

export function pick<T>(locale: Locale, th: T, en: T): T {
  return locale === 'en' ? en : th;
}

export function localePath(locale: Locale, hash = ''): string {
  return `/${locale}/${hash}`;
}

export function canonicalUrl(locale: Locale): string {
  return `${SITE_URL}/${locale}/`;
}

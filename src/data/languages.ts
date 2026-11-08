/**
 * languages.ts — Idiomas del sitio.
 *
 * Inglés es el principal (sin prefijo, también x-default en hreflang).
 * ⚠️ FR y DE están marcados para revisión humana.
 */

export type Lang = 'en' | 'es' | 'de' | 'fr';

export interface LangInfo {
  readonly code: Lang;
  /** Prefijo de URL ('' para el idioma principal). */
  readonly prefix: '' | '/es' | '/de' | '/fr';
  /** Nombre del idioma en su propio idioma (selector). */
  readonly native: string;
  readonly short: string;
  readonly ogLocale: string;
}

export const DEFAULT_LANG: Lang = 'en';

export const LANGS: readonly LangInfo[] = [
  { code: 'en', prefix: '', native: 'English', short: 'EN', ogLocale: 'en_GB' },
  { code: 'es', prefix: '/es', native: 'Español', short: 'ES', ogLocale: 'es_ES' },
  { code: 'de', prefix: '/de', native: 'Deutsch', short: 'DE', ogLocale: 'de_DE' },
  { code: 'fr', prefix: '/fr', native: 'Français', short: 'FR', ogLocale: 'fr_FR' },
];

/** Idiomas con prefijo en la URL. */
export const PREFIXED_LANGS = LANGS.filter((l) => l.prefix !== '');

export function langInfo(code: Lang): LangInfo {
  return LANGS.find((l) => l.code === code) ?? LANGS[0];
}

export function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}

/**
 * Ruta localizada a partir de una ruta neutra ("/", "/projects/x").
 * en: "/projects/x" · es: "/es/projects/x" · es + "/": "/es"
 */
export function localizedPath(lang: Lang, path: string): string {
  const prefix = langInfo(lang).prefix;
  if (!prefix) return path;
  return path === '/' ? prefix : `${prefix}${path}`;
}

/**
 * I18nService — Servicio de idiomas propio (sin dependencias).
 *
 * - Diccionarios JSON en src/i18n. El inglés va incluido en el bundle;
 *   ES/DE/FR se cargan bajo demanda (import dinámico) y se cachean.
 * - El idioma lo fija la ruta (/, /es, /de, /fr) mediante `langGuard`,
 *   así el prerender genera HTML real en cada idioma.
 * - Cambio sin recargar (navegación del router) y elección recordada en
 *   localStorage, siempre dentro de try/catch.
 * - Actualiza <html lang>.
 */

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { DEFAULT_LANG, type Lang, LANGS, isLang, langInfo, localizedPath } from '../../data/languages';
import type { Dictionary } from '../../i18n/dictionary';
import EN from '../../i18n/en.json';

const STORAGE_KEY = 'mpq-lang';

const LOADERS: Record<Lang, () => Promise<Dictionary>> = {
  en: () => Promise.resolve(EN as unknown as Dictionary),
  es: () => import('../../i18n/es.json').then((m) => m.default as unknown as Dictionary),
  de: () => import('../../i18n/de.json').then((m) => m.default as unknown as Dictionary),
  fr: () => import('../../i18n/fr.json').then((m) => m.default as unknown as Dictionary),
};

/** Quita el prefijo de idioma, la query y el fragmento: "/es/projects/x#a" → "/projects/x". */
export function neutralPath(url: string): string {
  const clean = url.split(/[?#]/)[0] || '/';
  for (const l of LANGS) {
    if (!l.prefix) continue;
    if (clean === l.prefix) return '/';
    if (clean.startsWith(`${l.prefix}/`)) return clean.slice(l.prefix.length);
  }
  return clean;
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly cache = new Map<Lang, Dictionary>([['en', EN as unknown as Dictionary]]);

  readonly lang = signal<Lang>(DEFAULT_LANG);
  readonly dict = signal<Dictionary>(EN as unknown as Dictionary);
  readonly info = computed(() => langInfo(this.lang()));
  /** Ruta actual sin prefijo de idioma (para el selector y hreflang). */
  readonly path = signal('/');

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.path.set(neutralPath(event.urlAfterRedirects));
    });
  }

  /** Activa un idioma (carga su diccionario si hace falta). */
  async use(lang: Lang): Promise<void> {
    let dict = this.cache.get(lang);
    if (!dict) {
      dict = await LOADERS[lang]();
      this.cache.set(lang, dict);
    }
    this.dict.set(dict);
    this.lang.set(lang);
    this.doc.documentElement.setAttribute('lang', lang);
  }

  /** Ruta localizada en el idioma activo: link('/projects/x') → '/es/projects/x'. */
  link(path: string): string {
    return localizedPath(this.lang(), path);
  }

  /** Recuerda la elección de idioma del visitante. */
  remember(lang: Lang): void {
    if (!this.isBrowser) return;
    try {
      this.doc.defaultView?.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Almacenamiento bloqueado: el idioma funciona, solo no se recuerda.
    }
  }

  /** Idioma guardado, o null si no hay (o no se puede leer). */
  stored(): Lang | null {
    if (!this.isBrowser) return null;
    try {
      const value = this.doc.defaultView?.localStorage.getItem(STORAGE_KEY);
      return isLang(value) ? value : null;
    } catch {
      return null;
    }
  }
}

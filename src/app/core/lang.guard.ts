/**
 * langGuard — Fija el idioma de cada grupo de rutas antes de pintar.
 *
 * En el grupo inglés (sin prefijo), y solo en la primera carga en el
 * navegador, redirige al idioma que el visitante eligió en otra visita.
 * Los bots no tienen localStorage: siempre ven la URL que piden.
 */

import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { type CanActivateFn, Router } from '@angular/router';

import { DEFAULT_LANG, type Lang, localizedPath } from '../../data/languages';
import { I18nService, neutralPath } from './i18n.service';

export function langGuard(lang: Lang): CanActivateFn {
  return async (_route, state) => {
    const i18n = inject(I18nService);
    const router = inject(Router);

    if (lang === DEFAULT_LANG && isPlatformBrowser(inject(PLATFORM_ID)) && !router.navigated) {
      const stored = i18n.stored();
      if (stored && stored !== DEFAULT_LANG) {
        return router.parseUrl(localizedPath(stored, neutralPath(state.url)));
      }
    }

    await i18n.use(lang);
    return true;
  };
}

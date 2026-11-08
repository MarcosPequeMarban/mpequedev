/**
 * app.config.ts — Proveedores globales.
 *
 * Router: scroll a anclas (#projects…), restaurar posición al volver,
 * parámetros de ruta como inputs y View Transitions entre páginas
 * (desactivadas con prefers-reduced-motion en base.scss).
 * Hidratación: el navegador reaprovecha el HTML prerenderizado.
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      withViewTransitions(),
    ),
  ],
};

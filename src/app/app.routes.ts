/**
 * app.routes.ts — Rutas del portfolio.
 *
 *  /  ·  /es  ·  /de  ·  /fr           Home (one-page con anclas)
 *  [/<lang>]/projects/:slug            Caso de estudio
 *  /404                                404 propia (se copia a 404.html en el build)
 *  /about, /stack, /experience, /projects, /contact
 *                                      Rutas de la web anterior → ancla del Home
 *                                      (además, 301 en vercel.json)
 *  **                                  404 en el idioma del grupo
 *
 * Cada grupo de idioma lleva `langGuard`, que carga el diccionario antes de
 * pintar: así el prerender genera HTML real por idioma.
 */

import { inject } from '@angular/core';
import { Router, type Routes } from '@angular/router';

import { type Lang, PREFIXED_LANGS } from '../data/languages';
import { type HomeSectionId, LEGACY_ROUTES } from '../data/site';
import { langGuard } from './core/lang.guard';

const loadHome = () => import('./pages/home/home').then((m) => m.Home);
const loadProject = () => import('./pages/project/project-page').then((m) => m.ProjectPage);
const loadNotFound = () => import('./pages/not-found/not-found').then((m) => m.NotFound);

/** Redirección de una ruta antigua a su sección del Home. */
function toSection(section: HomeSectionId) {
  return () => inject(Router).createUrlTree(['/'], { fragment: section });
}

/** Páginas comunes a todos los idiomas. */
function pages(): Routes {
  return [
    { path: '', pathMatch: 'full', loadComponent: loadHome },
    { path: 'projects/:slug', loadComponent: loadProject },
  ];
}

function langGroup(lang: Lang, path: string): Routes[number] {
  return {
    path,
    canActivate: [langGuard(lang)],
    children: [...pages(), { path: '**', loadComponent: loadNotFound }],
  };
}

export const routes: Routes = [
  // Idiomas con prefijo: van primero para que no los capture el grupo inglés.
  ...PREFIXED_LANGS.map((l) => langGroup(l.code, l.code)),

  // Inglés (principal, sin prefijo)
  {
    path: '',
    canActivate: [langGuard('en')],
    children: [
      ...pages(),
      { path: '404', loadComponent: loadNotFound },
      ...LEGACY_ROUTES.map((section) => ({
        path: section,
        pathMatch: 'full' as const,
        redirectTo: toSection(section),
      })),
      { path: '**', loadComponent: loadNotFound },
    ],
  },
];

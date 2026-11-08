/**
 * app.routes.server.ts — Qué se prerenderiza en el build.
 *
 * Todo es estático (RenderMode.Prerender): Home y caso de estudio de cada
 * proyecto en los 4 idiomas, más /404. Los slugs salen de src/data, así que
 * un proyecto nuevo se prerenderiza solo.
 */

import { RenderMode, type ServerRoute } from '@angular/ssr';

import { PREFIXED_LANGS } from '../data/languages';
import { PROJECT_SLUGS } from '../data/projects';

const slugParams = async () => PROJECT_SLUGS.map((slug) => ({ slug }));

export const serverRoutes: ServerRoute[] = [
  { path: 'projects/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugParams },
  ...PREFIXED_LANGS.map<ServerRoute>((l) => ({
    path: `${l.code}/projects/:slug`,
    renderMode: RenderMode.Prerender,
    getPrerenderParams: slugParams,
  })),
  { path: '**', renderMode: RenderMode.Prerender },
];

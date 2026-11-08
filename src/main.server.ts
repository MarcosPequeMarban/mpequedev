/**
 * main.server.ts — Punto de entrada del prerender (solo en build).
 * No hay servidor en producción: outputMode "static" genera HTML por ruta.
 */

import { type BootstrapContext, bootstrapApplication } from '@angular/platform-browser';

import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);

export default bootstrap;

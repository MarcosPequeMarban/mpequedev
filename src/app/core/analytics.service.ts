// Analítica sin cookies (Vercel Web Analytics): visitas por página, país y dispositivo,
// sin datos personales ni banner de consentimiento. Solo se carga en producción y en
// las previews de Vercel; en local el endpoint no existe.

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

/** Script que Vercel sirve desde el propio dominio (lo permite la CSP: 'self'). */
const SCRIPT_SRC = '/_vercel/insights/script.js';
/** Dominios donde existe el endpoint de Vercel. */
const HOSTS = [/(^|\.)mpequedev\.work$/, /\.vercel\.app$/];

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  init(): void {
    if (!this.isBrowser) return;
    const host = this.doc.defaultView?.location.hostname ?? '';
    if (!HOSTS.some((re) => re.test(host))) return;
    if (this.doc.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;

    const script = this.doc.createElement('script');
    script.src = SCRIPT_SRC;
    script.defer = true;
    this.doc.head.appendChild(script);
  }
}

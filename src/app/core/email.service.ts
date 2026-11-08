/**
 * EmailService — Correo protegido contra spam.
 *
 * La dirección nunca aparece entera en el HTML: se compone en el navegador
 * solo cuando alguien pulsa "Email me" o "Copy email".
 */

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

import { PERSON } from '../../data/site';

@Injectable({ providedIn: 'root' })
export class EmailService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private address(): string {
    return [PERSON.email.user, PERSON.email.domain].join('@');
  }

  /** Abre el cliente de correo (mailto, sin target="_blank"). */
  open(): void {
    if (!this.isBrowser) return;
    this.doc.defaultView?.location.assign(`mailto:${this.address()}`);
  }

  /** Copia la dirección al portapapeles. Devuelve false si el navegador no lo permite. */
  async copy(): Promise<boolean> {
    if (!this.isBrowser) return false;
    try {
      await this.doc.defaultView?.navigator.clipboard.writeText(this.address());
      return true;
    } catch {
      return false;
    }
  }
}

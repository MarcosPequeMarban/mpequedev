// Estado compartido del menú de comandos (Ctrl/⌘ K).

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CommandPaletteService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly isOpen = signal(false);
  /** "⌘K" en Mac, "Ctrl K" en el resto. En el prerender, "Ctrl K". */
  readonly shortcutLabel = signal('Ctrl K');

  constructor() {
    if (!this.isBrowser) return;
    const ua = this.doc.defaultView?.navigator.userAgent ?? '';
    if (/Mac|iPhone|iPad/.test(ua)) this.shortcutLabel.set('⌘K');
  }

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}

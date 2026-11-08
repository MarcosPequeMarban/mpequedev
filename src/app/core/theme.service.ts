/**
 * ThemeService — Tema claro (por defecto) / oscuro.
 *
 * - Aplica `data-theme="dark"` en <html>; los tokens de foundations.scss hacen el resto.
 * - Recuerda la elección en localStorage (siempre dentro de try/catch).
 * - El script inline de index.html aplica el tema guardado antes del primer pintado.
 * - Compatible con prerender: sin acceso a window/localStorage fuera del navegador.
 */

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'mpq-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<Theme>(this.readInitial());
  readonly isDark = computed(() => this.theme() === 'dark');

  toggle(): void {
    this.set(this.isDark() ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    this.apply(theme);
    this.persist(theme);
  }

  /** Lee el tema que ya aplicó el script inline (o claro por defecto). */
  private readInitial(): Theme {
    if (!this.isBrowser) return 'light';
    return this.doc.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  private apply(theme: Theme): void {
    const root = this.doc.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    this.syncThemeColor();
  }

  /** Mantiene <meta name="theme-color"> igual que el token --color-bg activo. */
  private syncThemeColor(): void {
    if (!this.isBrowser) return;
    const view = this.doc.defaultView;
    const meta = this.doc.querySelector('meta[name="theme-color"]');
    if (!view || !meta) return;
    const bg = view.getComputedStyle(this.doc.documentElement).getPropertyValue('--color-bg').trim();
    if (bg) meta.setAttribute('content', bg);
  }

  private persist(theme: Theme): void {
    if (!this.isBrowser) return;
    try {
      this.doc.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Almacenamiento bloqueado (modo privado, cookies desactivadas): el tema
      // sigue funcionando durante la visita, solo que no se recuerda.
    }
  }
}

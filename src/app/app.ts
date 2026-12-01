// Shell: skip link, header, <main>, footer, menú de comandos y analítica.

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AnalyticsService } from './core/analytics.service';
import { I18nService } from './core/i18n.service';
import { CommandPalette } from './shared/command-palette/command-palette';
import { CursorFollower } from './shared/cursor/cursor-follower';
import { SiteFooter } from './shared/site-footer/site-footer';
import { SiteHeader } from './shared/site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter, CommandPalette, CursorFollower],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly i18n = inject(I18nService);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Tras el primer render: la analítica nunca retrasa la carga de la página
    const analytics = inject(AnalyticsService);
    afterNextRender(() => analytics.init());
  }

  /** Salta al contenido sin cambiar la URL (evita navegar con href="#…"). */
  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = this.main().nativeElement;
    main.focus();
    main.scrollIntoView();
  }
}

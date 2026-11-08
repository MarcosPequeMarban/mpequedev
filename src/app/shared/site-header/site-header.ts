/**
 * SiteHeader — Cabecera global (landmark banner).
 *
 * < 992 px: marca + tema + botón de menú (disclosure con aria-expanded);
 *           el panel contiene la navegación y el selector de idioma.
 * ≥ 992 px: marca + navegación + idiomas en línea + menú de comandos + tema.
 */

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HOME_SECTION_IDS, PERSON } from '../../../data/site';
import { CommandPaletteService } from '../../core/command-palette.service';
import { I18nService } from '../../core/i18n.service';
import { ThemeService } from '../../core/theme.service';
import { LangSwitcher } from '../lang-switcher/lang-switcher';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, LangSwitcher],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class SiteHeader {
  protected readonly theme = inject(ThemeService);
  protected readonly palette = inject(CommandPaletteService);
  protected readonly i18n = inject(I18nService);
  protected readonly sections = HOME_SECTION_IDS;
  protected readonly name = PERSON.name;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}

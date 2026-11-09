// Cabecera global (landmark banner).

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HOME_SECTION_IDS, PERSON } from '../../../data/site';
import { CommandPaletteService } from '../../core/command-palette.service';
import { I18nService } from '../../core/i18n.service';
import { ThemeService } from '../../core/theme.service';
import { BrandMark } from '../brand-mark/brand-mark';
import { LangSwitcher } from '../lang-switcher/lang-switcher';

const SCROLL_THRESHOLD = 16;

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, BrandMark, LangSwitcher],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(window:scroll)': 'onScroll()',
  },
})
export class SiteHeader {
  protected readonly theme = inject(ThemeService);
  protected readonly palette = inject(CommandPaletteService);
  protected readonly i18n = inject(I18nService);
  protected readonly sections = HOME_SECTION_IDS;
  protected readonly name = PERSON.name;
  protected readonly menuOpen = signal(false);
  /** Al bajar, el header pasa a píldora flotante. */
  protected readonly scrolled = signal(false);

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > SCROLL_THRESHOLD);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}

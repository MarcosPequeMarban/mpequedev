/**
 * LangSwitcher — Selector de idioma accesible.
 *
 * Son enlaces reales (no botones): cada idioma tiene su URL, con hreflang y
 * lang, y el actual lleva aria-current. Cambia sin recargar (router) y
 * recuerda la elección.
 */

import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { type Lang, LANGS, localizedPath } from '../../../data/languages';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-lang-switcher',
  imports: [RouterLink],
  template: `
    <ul class="lang-switcher" [attr.aria-label]="i18n.dict().ui.language">
      @for (item of items(); track item.code) {
        <li class="lang-switcher__item">
          <a
            class="lang-switcher__link button_main"
            [class.is-current]="item.current"
            [routerLink]="item.href"
            [attr.hreflang]="item.code"
            [attr.lang]="item.code"
            [attr.aria-current]="item.current ? 'page' : null"
            (click)="choose(item.code)"
          >
            <span aria-hidden="true">{{ item.short }}</span>
            <span class="sr-only">{{ item.native }}</span>
          </a>
        </li>
      }
    </ul>
  `,
  styleUrl: './lang-switcher.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LangSwitcher {
  protected readonly i18n = inject(I18nService);
  /** Avisa al header para cerrar el menú móvil. */
  readonly picked = output<void>();

  protected readonly items = computed(() =>
    LANGS.map((l) => ({
      ...l,
      href: localizedPath(l.code, this.i18n.path()),
      current: l.code === this.i18n.lang(),
    })),
  );

  protected choose(lang: Lang): void {
    this.i18n.remember(lang);
    this.picked.emit();
  }
}

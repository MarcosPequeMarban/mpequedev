/**
 * SiteFooter — Pie global (landmark contentinfo) con año dinámico.
 */

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PERSON } from '../../../data/site';
import { CommandPaletteService } from '../../core/command-palette.service';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-site-footer',
  template: `
    @let t = i18n.dict().ui;
    <footer class="site-footer">
      <div class="site-footer__inner container">
        <p class="site-footer__text body_regular_s">© {{ year }} {{ name }}</p>
        <p class="site-footer__text site-footer__hint body_regular_s">
          {{ t.footerHintBefore }} <kbd class="site-footer__kbd tag_s">{{ palette.shortcutLabel() }}</kbd> {{ t.footerHintAfter }}
        </p>
      </div>
    </footer>
  `,
  styleUrl: './site-footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly palette = inject(CommandPaletteService);
  protected readonly i18n = inject(I18nService);
  protected readonly name = PERSON.name;
  protected readonly year = new Date().getFullYear();
}

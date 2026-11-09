// Tecnologías agrupadas por capa.

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18nService } from '../../../../core/i18n.service';

@Component({
  selector: 'app-stack-section',
  template: `
    @let t = i18n.dict().stack;
    <section class="stack page-section" id="stack" aria-labelledby="stack-title">
      <div class="page-section__inner container">
        <div class="stack__header page-section__title">
          <h2 class="title_l reveal" id="stack-title">{{ t.title }} <span class="page-section__title-sub">{{ t.subtitle }}</span></h2>
        </div>
        <ul class="stack__grid">
          @for (group of t.groups; track group.tag) {
            <li class="stack__card lift reveal">
              <p class="stack__tag tag_s">{{ group.tag }}</p>
              <p class="stack__title body_regular_l">{{ group.title }}</p>
              <p class="stack__detail body_regular_s">{{ group.detail }}</p>
            </li>
          }
          <li class="stack__card stack__card--wide lift reveal">
            <p class="stack__tag tag_s">{{ t.extra.tag }}</p>
            <p class="stack__title body_regular_l">{{ t.extra.title }}</p>
            <p class="stack__detail body_regular_s">{{ t.extra.detail }}</p>
          </li>
        </ul>
      </div>
    </section>
  `,
  styleUrl: './stack-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackSection {
  protected readonly i18n = inject(I18nService);
}

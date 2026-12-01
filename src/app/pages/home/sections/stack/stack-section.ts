// Tecnologías agrupadas por capa, como lista de definiciones.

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
        <!-- Agrupado como la traza del hero: interfaz, API, datos y lo que los rodea -->
        <dl class="stack__list">
          @for (group of t.groups; track group.tag) {
            <div class="stack__row reveal">
              <dt class="stack__tag tag_s">{{ group.tag }}</dt>
              <dd class="stack__value">
                <span class="stack__title body_regular_l">{{ group.title }}</span>
                <span class="stack__detail body_regular_s">{{ group.detail }}</span>
              </dd>
            </div>
          }
          <div class="stack__row reveal">
            <dt class="stack__tag tag_s">{{ t.extra.tag }}</dt>
            <dd class="stack__value">
              <span class="stack__title body_regular_l">{{ t.extra.title }}</span>
              <span class="stack__detail body_regular_s">{{ t.extra.detail }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  `,
  styleUrl: './stack-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackSection {
  protected readonly i18n = inject(I18nService);
}

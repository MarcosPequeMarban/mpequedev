/**
 * NotFound — Página 404 propia (noindex), en el idioma activo.
 * La ruta /404 se prerenderiza y el build la copia a /404.html para Vercel.
 */

import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../core/i18n.service';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    @let t = i18n.dict().ui.notFound;
    <section class="not-found" aria-labelledby="not-found-title">
      <div class="not-found__inner container">
        <p class="not-found__eyebrow tag_m">{{ t.eyebrow }}</p>
        <h1 class="title_xl" id="not-found-title">{{ t.title }}</h1>
        <p class="not-found__text body_regular_l">{{ t.text }}</p>
        <div class="not-found__actions">
          <a class="btn-primary button_main" [routerLink]="i18n.link('/')">{{ t.home }}</a>
          <a class="btn-ghost button_main" [routerLink]="i18n.link('/')" fragment="projects">{{ t.projects }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .not-found__inner {
      padding-block: var(--section-space);
    }

    .not-found__eyebrow {
      margin-bottom: var(--space-24);
      color: var(--color-accent);
    }

    .not-found__text {
      max-width: var(--measure-s);
      margin-top: var(--space-24);
      color: var(--color-muted);
    }

    .not-found__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-12);
      margin-top: var(--space-36);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly i18n = inject(I18nService);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const meta = this.i18n.dict().meta;
      seo.set({
        title: meta.notFoundTitle,
        description: meta.notFoundDescription,
        path: '/404',
        noindex: true,
      });
    });
  }
}

// Página 404 propia (noindex), en el idioma activo, con la ruta pedida como un git checkout.

import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterNextRender, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { I18nService } from '../../core/i18n.service';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    @let t = i18n.dict().ui.notFound;
    <section class="not-found" aria-labelledby="not-found-title">
      <div class="not-found__inner container">
        <p class="sr-only">{{ t.eyebrow }}</p>
        <!-- Salida real de git para una ruta que no existe; la ruta va interpolada (texto, nunca HTML) -->
        <pre class="not-found__term"><code><span class="not-found__prompt" aria-hidden="true">$ </span>git checkout {{ path() }}
<span class="not-found__error">error: pathspec '{{ path() }}' did not match any file(s) known to git</span></code></pre>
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

    .not-found__term {
      margin: 0 0 var(--space-32);
      padding: var(--space-20);
      border-radius: var(--radius-14);
      background-color: var(--color-code-bg);
      color: var(--color-code-ink);
      font-family: var(--font-mono);
      font-size: var(--fs-tag-m);
      line-height: var(--lh-code);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .not-found__prompt {
      color: var(--color-logo-accent);
    }

    .not-found__error {
      color: var(--color-code-pending);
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
  /** Ruta pedida: en el prerender es /404; en el navegador, la que escribió la persona. */
  protected readonly path = signal(inject(Router).url);

  constructor() {
    const doc = inject(DOCUMENT);
    afterNextRender(() => {
      const raw = doc.location.pathname;
      // Una URL mal codificada haría fallar decodeURI: entonces se muestra tal cual
      try {
        this.path.set(decodeURI(raw));
      } catch {
        this.path.set(raw);
      }
    });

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

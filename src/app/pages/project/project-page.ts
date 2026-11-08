/**
 * ProjectPage — Caso de estudio [/<lang>]/projects/<slug>.
 *
 * Una sola plantilla para todos los proyectos: datos neutros de
 * src/data/projects.ts + textos de src/i18n. SEO: title, description = lead,
 * canonical, hreflang y JSON-LD CreativeWork + BreadcrumbList.
 * Slug desconocido → 404 (noindex).
 */

import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../core/content.service';
import { I18nService } from '../../core/i18n.service';
import { projectSchema } from '../../core/schema';
import { SeoService } from '../../core/seo.service';
import { RichText } from '../../shared/rich-text/rich-text';
import { NotFound } from '../not-found/not-found';
import { CaseBlockView } from './case-block/case-block';

@Component({
  selector: 'app-project-page',
  imports: [RouterLink, CaseBlockView, RichText, NotFound],
  templateUrl: './project-page.html',
  styleUrl: './project-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectPage {
  private readonly seo = inject(SeoService);
  private readonly content = inject(ContentService);
  protected readonly i18n = inject(I18nService);

  /** Parámetro :slug de la ruta (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly project = computed(() => this.content.project(this.slug()));
  protected readonly next = computed(() => {
    const p = this.project();
    return p ? this.content.project(p.next) : undefined;
  });

  constructor() {
    effect(() => {
      const project = this.project();
      if (!project) return;
      this.seo.set({
        title: project.title,
        description: project.lead,
        path: `/projects/${project.slug}`,
        type: 'article',
        jsonLd: projectSchema(project, this.i18n.dict(), this.i18n.lang()),
      });
    });
  }
}

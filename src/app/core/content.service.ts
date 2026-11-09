// Une los datos neutros con los textos del idioma activo.

import { Injectable, computed, inject } from '@angular/core';

import { EDUCATION, WORK } from '../../data/experience';
import { PROJECTS, type ProjectData } from '../../data/projects';
import type { Dictionary } from '../../i18n/dictionary';
import type { ProjectCase } from '../../data/types';
import { I18nService } from './i18n.service';

export function buildProject(data: ProjectData, dict: Dictionary): ProjectCase {
  const text = dict.projects[data.slug];
  return {
    ...text,
    slug: data.slug,
    year: data.year,
    next: data.next,
    links: (data.links ?? []).map((link) => ({
      label: text.links?.[link.id] ?? link.id,
      href: link.href,
      external: link.external,
      download: link.download,
    })),
  };
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly i18n = inject(I18nService);

  readonly projects = computed(() => PROJECTS.map((p) => buildProject(p, this.i18n.dict())));
  readonly featuredProjects = computed(() =>
    this.projects().filter((p) => PROJECTS.find((d) => d.slug === p.slug)?.featured),
  );
  readonly otherProjects = computed(() =>
    this.projects().filter((p) => !PROJECTS.find((d) => d.slug === p.slug)?.featured),
  );

  readonly work = computed(() => {
    const items = this.i18n.dict().experience.workItems;
    return WORK.map((w) => ({ ...w, ...items[w.id] }));
  });

  readonly education = computed(() => {
    const items = this.i18n.dict().experience.educationItems;
    // Nota con el separador decimal del idioma: 8.43 (en) · 8,43 (es/de/fr)
    const number = new Intl.NumberFormat(this.i18n.lang(), { minimumFractionDigits: 2 });
    return EDUCATION.map((e) => ({
      ...e,
      ...items[e.id],
      grade: e.highlight ? number.format(Number(e.highlight.grade)) : null,
    }));
  });

  project(slug: string): ProjectCase | undefined {
    return this.projects().find((p) => p.slug === slug);
  }
}

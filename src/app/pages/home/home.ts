/**
 * Home — One-page con anclas:
 * Hero → Proyectos → Experiencia → Stack → Sobre mí → Contacto.
 *
 * SEO: title, description, canonical, hreflang y JSON-LD
 * Person/WebSite/ProfilePage en el idioma activo.
 */

import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';

import { I18nService } from '../../core/i18n.service';
import { homeSchema } from '../../core/schema';
import { SeoService } from '../../core/seo.service';
import { AboutSection } from './sections/about/about-section';
import { ContactSection } from './sections/contact/contact-section';
import { ExperienceSection } from './sections/experience/experience-section';
import { HomeHero } from './sections/hero/hero';
import { ProjectsSection } from './sections/projects/projects-section';
import { StackSection } from './sections/stack/stack-section';

@Component({
  selector: 'app-home',
  imports: [HomeHero, ProjectsSection, ExperienceSection, StackSection, AboutSection, ContactSection],
  template: `
    <app-home-hero />
    <app-projects-section />
    <app-experience-section />
    <app-stack-section />
    <app-about-section />
    <app-contact-section />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  constructor() {
    const i18n = inject(I18nService);
    const seo = inject(SeoService);
    effect(() => {
      const dict = i18n.dict();
      seo.set({
        title: null,
        description: dict.meta.homeDescription,
        path: '/',
        type: 'profile',
        jsonLd: homeSchema(dict, i18n.lang()),
      });
    });
  }
}

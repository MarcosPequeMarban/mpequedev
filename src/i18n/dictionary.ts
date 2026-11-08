/**
 * dictionary.ts — Contrato de los diccionarios src/i18n/{en,es,de,fr}.json.
 *
 * Todo texto visible del sitio vive en esos JSON. Los datos neutros
 * (URLs, fechas ISO, slugs) viven en src/data. El test i18n.spec.ts
 * comprueba que los cuatro idiomas tienen exactamente las mismas claves.
 */

import type { EducationId, WorkId } from '../data/experience';
import type { ProjectSlug } from '../data/projects';
import type { HomeSectionId } from '../data/site';
import type { ProjectText } from '../data/types';

export type LayerId = 'fe' | 'be' | 'db';

export interface Dictionary {
  /** Nota interna (p. ej. "pendiente de revisión humana"). No se pinta. */
  readonly _note?: string;

  readonly meta: {
    readonly homeTitle: string;
    readonly homeDescription: string;
    readonly jobTitle: string;
    readonly notFoundTitle: string;
    readonly notFoundDescription: string;
  };

  readonly ui: {
    readonly skipToContent: string;
    readonly mainNav: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly openCommandMenu: string;
    readonly themeToDark: string;
    readonly themeToLight: string;
    readonly language: string;
    readonly opensNewTab: string;
    readonly footerHintBefore: string;
    readonly footerHintAfter: string;
    readonly sections: Readonly<Record<HomeSectionId, string>>;
    readonly paletteSections: Readonly<Record<HomeSectionId, string>>;
    readonly palette: {
      readonly title: string;
      readonly inputLabel: string;
      readonly placeholder: string;
      readonly close: string;
      readonly listLabel: string;
      readonly empty: string;
      readonly groupGoTo: string;
      readonly groupCases: string;
      readonly groupActions: string;
      readonly copyEmail: string;
      readonly copied: string;
      readonly copyFailed: string;
      readonly sendEmail: string;
      readonly openPrefix: string;
    };
    readonly caseStudy: {
      readonly home: string;
      readonly projects: string;
      readonly breadcrumb: string;
      readonly details: string;
      readonly stack: string;
      readonly links: string;
      readonly onThisPage: string;
      readonly nextProject: string;
      readonly nextProjectLabel: string;
    };
    readonly projects: {
      readonly title: string;
      readonly highlights: string;
      readonly stack: string;
      readonly readCase: string;
      readonly repository: string;
    };
    readonly notFound: {
      readonly eyebrow: string;
      readonly title: string;
      readonly text: string;
      readonly home: string;
      readonly projects: string;
    };
  };

  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    /** Primer párrafo: frase "who I am" (GEO). */
    readonly lead: string;
    /** Segundo párrafo, más personal. */
    readonly leadMore: string;
    readonly photoAlt: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
  };

  readonly diagram: {
    readonly label: string;
    readonly groupLabel: string;
    readonly layers: Readonly<
      Record<LayerId, { readonly button: string; readonly tag: string; readonly tech: string; readonly caption: string }>
    >;
  };

  readonly experience: {
    readonly title: string;
    readonly work: string;
    readonly education: string;
    readonly finalProject: string;
    readonly grade: string;
    readonly caseStudy: string;
    readonly thesis: string;
    readonly workItems: Readonly<
      Record<WorkId, { readonly period: string; readonly role: string; readonly details: string; readonly pending?: string }>
    >;
    readonly educationItems: Readonly<
      Record<
        EducationId,
        { readonly period: string; readonly title: string; readonly details: string; readonly city?: string }
      >
    >;
  };

  readonly stack: {
    readonly title: string;
    readonly groups: readonly { readonly tag: string; readonly title: string; readonly detail: string }[];
    /** Tarjeta ancha final (lenguajes a nivel básico–medio). */
    readonly extra: { readonly tag: string; readonly title: string; readonly detail: string };
  };

  readonly about: {
    readonly title: string;
    readonly statement: string;
    readonly statementNote: string;
    readonly basedInTag: string;
    readonly basedInValue: string;
    readonly localTime: string;
    readonly offKeyboardTag: string;
    readonly offKeyboardValue: string;
    readonly offKeyboardNote: string;
    readonly learningTag: string;
    readonly learningValue: string;
    readonly teamworkTag: string;
    readonly teamworkValue: string;
    readonly photoPortraitLabel: string;
    readonly photoPortraitAlt: string;
    readonly photoDeskLabel: string;
    readonly photoDeskAlt: string;
  };

  readonly contact: {
    readonly title: string;
    readonly text: string;
    readonly emailCta: string;
    readonly copyCta: string;
    readonly copiedCta: string;
    readonly copyError: string;
    readonly photoLabel: string;
    readonly photoAlt: string;
  };

  readonly projects: Readonly<Record<ProjectSlug, ProjectText>>;
}

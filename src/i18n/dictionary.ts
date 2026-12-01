// Contrato de los diccionarios src/i18n/{en,es,de,fr}.json.

import type { EducationId, WorkId } from '../data/experience';
import type { ProjectSlug } from '../data/projects';
import type { HomeSectionId } from '../data/site';
import type { ProjectText } from '../data/types';

export type LayerId = 'fe' | 'be' | 'db';

export interface Dictionary {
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
      /** aria-label de la huella del caso en la traza. */
      readonly footprint: string;
      /** Etiqueta del <title> del caso: «Caso de estudio». */
      readonly titleLabel: string;
    };
    readonly projects: {
      readonly title: string;
      readonly subtitle: string;
      readonly highlights: string;
      readonly stack: string;
      readonly readCase: string;
      readonly repository: string;
      /** Texto del hueco de imagen de un proyecto confidencial. */
      readonly confidential: string;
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
    readonly cvCta: string;
  };

  readonly diagram: {
    readonly label: string;
    readonly layers: Readonly<
      Record<LayerId, { readonly tag: string; readonly tech: string; readonly caption: string }>
    >;
  };

  readonly experience: {
    readonly title: string;
    readonly subtitle: string;
    readonly work: string;
    readonly education: string;
    /** Rama de certificaciones en preparación (sin confirmar en el historial). */
    readonly certifications: string;
    readonly certsTitle: string;
    readonly certsStatus: string;
    readonly certsNote: string;
    readonly finalProject: string;
    readonly grade: string;
    readonly caseStudy: string;
    readonly thesis: string;
    readonly workItems: Readonly<
      Record<WorkId, { readonly period: string; readonly role: string; readonly details: string }>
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
    readonly subtitle: string;
    readonly groups: readonly { readonly tag: string; readonly title: string; readonly detail: string }[];
    /** Tarjeta ancha final (lenguajes a nivel básico–medio). */
    readonly extra: { readonly tag: string; readonly title: string; readonly detail: string };
  };

  readonly about: {
    readonly title: string;
    readonly subtitle: string;
    readonly statement: string;
    readonly statementNote: string;
    readonly basedInTag: string;
    readonly basedInValue: string;
    readonly localTime: string;
    readonly languagesTag: string;
    readonly languagesValue: string;
    readonly offKeyboardTag: string;
    readonly offKeyboardValue: string;
    readonly offKeyboardNote: string;
    readonly learningTag: string;
    readonly learningValue: string;
    readonly learningNote: string;
    readonly teamworkTag: string;
    readonly teamworkValue: string;
  };

  readonly contact: {
    readonly title: string;
    readonly text: string;
    readonly emailCta: string;
    readonly copyCta: string;
    readonly copiedCta: string;
    readonly copyError: string;
  };

  readonly projects: Readonly<Record<ProjectSlug, ProjectText>>;
}

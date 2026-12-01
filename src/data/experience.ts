// Datos neutros de experiencia y formación.

export type WorkId = 'nttdata' | 'nttdata-internship' | 'infocentro';
export type EducationId = 'dam' | 'smr';

/**
 * Etapa de la que sale esta en el git graph. Si es del mismo tipo (formación tras formación,
 * trabajo tras trabajo) sigue en su rama; si no, abre una rama hija desde ese commit.
 */
export type StageParent = WorkId | EducationId;

export interface WorkData {
  readonly id: WorkId;
  readonly org: string;
  /** Fecha ISO para <time datetime>. */
  readonly start: string;
  /** Sin `end`: puesto actual (HEAD en el git graph). */
  readonly end?: string;
  readonly parent?: StageParent;
  /** Etapa en la que esta rama se fusiona de vuelta (merge), p. ej. volver a estudiar. */
  readonly mergedInto?: StageParent;
}

export interface EducationData {
  readonly id: EducationId;
  readonly school: string;
  readonly start: string;
  readonly end: string;
  readonly parent?: StageParent;
  readonly highlight?: {
    readonly project: string;
    readonly grade: string;
    readonly caseSlug: string;
    readonly thesisHref: string;
  };
}

export const WORK: readonly WorkData[] = [
  // Contratado tras las prácticas: sigue en la misma rama
  { id: 'nttdata', org: 'NTT DATA', start: '2026-02', parent: 'nttdata-internship' },
  // Prácticas del DAM
  { id: 'nttdata-internship', org: 'NTT DATA', start: '2025-10', end: '2025-12', parent: 'dam' },
  // Prácticas del SMR; después, vuelta a estudiar (merge en el DAM)
  {
    id: 'infocentro',
    org: 'Infocentro Benavente',
    start: '2023-04',
    end: '2023-06',
    parent: 'smr',
    mergedInto: 'dam',
  },
];

export const EDUCATION: readonly EducationData[] = [
  {
    id: 'dam',
    school: 'I.E.S. Venancio Blanco',
    start: '2023',
    end: '2025',
    parent: 'smr',
    highlight: {
      project: 'Healthy Wallet',
      grade: '8.43',
      caseSlug: 'healthy-wallet',
      thesisHref: '/branding/docs/TFG-MarcosPequeMarban.pdf',
    },
  },
  { id: 'smr', school: 'I.E.S. Los Sauces', start: '2020', end: '2023' },
];

/** Certificaciones en preparación: aún sin fecha, van como cambios sin confirmar en el git graph. */
export const CERTIFICATIONS: readonly string[] = [
  'AWS Certified Cloud Practitioner',
  'GitHub Copilot (GH‑300)',
  'Microsoft Azure AI Fundamentals (AI‑901)',
];

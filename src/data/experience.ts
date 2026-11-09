// Datos neutros de experiencia y formación.

export type WorkId = 'nttdata' | 'nttdata-internship' | 'infocentro';
export type EducationId = 'dam' | 'smr';

export interface WorkData {
  readonly id: WorkId;
  readonly org: string;
  /** Fecha ISO para <time datetime>. */
  readonly start: string;
  /** Sin `end`: puesto actual (HEAD en el git graph). */
  readonly end?: string;
  /** Rama del git graph: 'branch' se separa de main y se fusiona en el puesto siguiente. */
  readonly lane: 'main' | 'branch';
}

export interface EducationData {
  readonly id: EducationId;
  readonly school: string;
  readonly start: string;
  readonly end: string;
  readonly highlight?: {
    readonly project: string;
    readonly grade: string;
    readonly caseSlug: string;
    readonly thesisHref: string;
  };
}

export const WORK: readonly WorkData[] = [
  { id: 'nttdata', org: 'NTT DATA', start: '2026-02', lane: 'main' },
  { id: 'nttdata-internship', org: 'NTT DATA', start: '2025-10', end: '2025-12', lane: 'branch' },
  { id: 'infocentro', org: 'Infocentro Benavente', start: '2023-04', end: '2023-06', lane: 'main' },
];

export const EDUCATION: readonly EducationData[] = [
  {
    id: 'dam',
    school: 'I.E.S. Venancio Blanco',
    start: '2023',
    end: '2025',
    highlight: {
      project: 'Healthy Wallet',
      grade: '8.43',
      caseSlug: 'healthy-wallet',
      thesisHref: '/branding/docs/TFG-MarcosPequeMarban.pdf',
    },
  },
  { id: 'smr', school: 'I.E.S. Los Sauces', start: '2020', end: '2023' },
];

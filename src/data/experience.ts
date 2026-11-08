/**
 * experience.ts — Datos neutros de experiencia y formación.
 * Los textos (puesto, descripción, periodo legible) están en src/i18n → experience.
 *
 * NTT DATA: prácticas oct–dic 2025; Rising Software Engineer desde feb 2026.
 */

export type WorkId = 'nttdata' | 'nttdata-internship' | 'infocentro';
export type EducationId = 'dam' | 'smr';

export interface WorkData {
  readonly id: WorkId;
  readonly org: string;
  /** Fecha ISO para <time datetime>. */
  readonly start: string;
  /** Sin `end`: puesto actual. */
  readonly end?: string;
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
  { id: 'nttdata', org: 'NTT DATA', start: '2026-02' },
  { id: 'nttdata-internship', org: 'NTT DATA', start: '2025-10', end: '2025-12' },
  { id: 'infocentro', org: 'Infocentro Benavente', start: '2023-04', end: '2023-06' },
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

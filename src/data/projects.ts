/**
 * projects.ts — Datos neutros de los proyectos (orden, slug, año, enlaces).
 * Los textos de cada caso de estudio están en src/i18n/<idioma>.json → projects.<slug>.
 *
 * ⚠️ Iberdrola: nada de código, capturas ni información confidencial.
 */

export type ProjectSlug = 'healthy-wallet' | 'iberdrola' | 'la-tahona-de-alejos' | 'portfolio';

export interface ProjectLink {
  /** Clave del texto en el diccionario (projects.<slug>.links.<id>). */
  readonly id: string;
  readonly href: string;
  readonly external?: boolean;
  readonly download?: boolean;
}

export interface ProjectData {
  readonly slug: ProjectSlug;
  /** Año para el JSON-LD (CreativeWork.dateCreated). */
  readonly year: string;
  /** Tarjeta destacada en el Home. */
  readonly featured?: boolean;
  readonly links?: readonly ProjectLink[];
  readonly next: ProjectSlug;
}

export const PROJECTS: readonly ProjectData[] = [
  {
    slug: 'healthy-wallet',
    year: '2025',
    featured: true,
    links: [
      { id: 'repo', href: 'https://github.com/MarcosPequeMarban/HealthyWallet', external: true },
      { id: 'thesis', href: '/branding/docs/TFG-MarcosPequeMarban.pdf', download: true },
      { id: 'slides', href: '/branding/docs/Healthy_wallet_Presentaci%C3%B3n.pptx', download: true },
    ],
    next: 'iberdrola',
  },
  { slug: 'iberdrola', year: '2025', next: 'la-tahona-de-alejos' },
  { slug: 'la-tahona-de-alejos', year: '2026', next: 'portfolio' },
  {
    slug: 'portfolio',
    year: '2026',
    links: [{ id: 'repo', href: 'https://github.com/MarcosPequeMarban/mpequedev', external: true }],
    next: 'healthy-wallet',
  },
];

export const PROJECT_SLUGS: readonly ProjectSlug[] = PROJECTS.map((p) => p.slug);

export function isProjectSlug(value: unknown): value is ProjectSlug {
  return PROJECT_SLUGS.includes(value as ProjectSlug);
}

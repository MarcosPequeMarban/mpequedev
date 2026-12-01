// Datos neutros de los proyectos (orden, slug, año, enlaces).

import type { LayerId } from '../i18n/dictionary';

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
  /** Proyecto principal: primero y a todo el ancho en el Home. */
  readonly primary?: boolean;
  readonly links?: readonly ProjectLink[];
  readonly next: ProjectSlug;
  /** Logo del cliente (decorativo: el nombre ya va en el texto). */
  readonly logo?: { readonly src: string; readonly width: number; readonly height: number };
  /** Huella en la traza: tecnologías de su propio stack por capa. Capa ausente = no la toca. */
  readonly layers: Partial<Record<LayerId, readonly string[]>>;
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
    layers: { fe: ['Android', 'XML'], be: ['Java', 'MVVM'], db: ['Room', 'SQLite'] },
  },
  {
    slug: 'iberdrola',
    year: '2025',
    primary: true,
    next: 'la-tahona-de-alejos',
    logo: { src: '/branding/logos/logo-iberdrola.webp', width: 96, height: 140 },
    layers: {
      fe: ['Liferay', 'Angular', 'HTML', 'CSS'],
      be: ['Spring Boot', 'Node', 'API REST'],
      db: ['MySQL'],
    },
  },
  {
    slug: 'la-tahona-de-alejos',
    year: '2026',
    next: 'portfolio',
    layers: {
      fe: ['HTML5', 'CSS3', 'Vanilla JS'],
      be: ['WordPress', 'PHP 8.2', 'WooCommerce'],
      db: ['MySQL'],
    },
  },
  {
    slug: 'portfolio',
    year: '2026',
    links: [{ id: 'repo', href: 'https://github.com/MarcosPequeMarban/mpequedev', external: true }],
    next: 'healthy-wallet',
    layers: { fe: ['Angular 21', 'TypeScript', 'SCSS'] },
  },
];

export const PROJECT_SLUGS: readonly ProjectSlug[] = PROJECTS.map((p) => p.slug);

export function isProjectSlug(value: unknown): value is ProjectSlug {
  return PROJECT_SLUGS.includes(value as ProjectSlug);
}

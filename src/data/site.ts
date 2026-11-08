/**
 * site.ts — Datos globales neutros (no dependen del idioma).
 *
 * ⚠️ Pendientes de Marcos (CLAUDE.md §7):
 *  - Dominio definitivo (con o sin www).
 *  - Usuario de GitHub para sameAs (MarcosPequeMarban o MarcosPequeM).
 *  - Correo público.
 */

export const SITE = {
  /** URL canónica sin barra final. Pendiente: www o sin www. */
  url: 'https://www.mpequedev.work',
  name: 'MPequeDev',
  titleSuffix: 'Marcos Peque Marbán',
  /** Imagen Open Graph 1200×630. */
  ogImage: '/og/og-default.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
} as const;

export const PERSON = {
  name: 'Marcos Peque Marbán',
  givenName: 'Marcos',
  worksFor: 'NTT DATA',
  city: 'Salamanca',
  countryCode: 'ES',
  timeZone: 'Europe/Madrid',
  photo: {
    /** Fuente original (PNG) y formatos modernos generados. */
    png: '/branding/FotoCurriculum.png',
    webp: '/branding/FotoCurriculum.webp',
    avif: '/branding/FotoCurriculum.avif',
    width: 119,
    height: 157,
  },
  /**
   * Correo partido en dos para que no aparezca entero en el HTML
   * (protección básica contra spam). Se compone solo al hacer clic.
   */
  email: { user: 'marcospequemarban', domain: 'hotmail.com' },
} as const;

export interface SocialLink {
  readonly id: 'linkedin' | 'github';
  readonly label: string;
  readonly href: string;
}

export const SOCIAL: readonly SocialLink[] = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/marcos-peque-marban/' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/MarcosPequeMarban' },
];

/** Secciones del Home (anclas), en orden. Los textos están en src/i18n. */
export const HOME_SECTION_IDS = ['projects', 'experience', 'stack', 'about', 'contact'] as const;

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

/** Rutas de la web anterior → ancla del Home (también como 301 en vercel.json). */
export const LEGACY_ROUTES: readonly HomeSectionId[] = ['about', 'stack', 'experience', 'projects', 'contact'];

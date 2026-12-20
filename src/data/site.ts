// Datos globales neutros (no dependen del idioma).

export const SITE = {
  /** URL canónica sin barra final. Pendiente: www o sin www. */
  url: 'https://www.mpequedev.work',
  name: 'MPequeDev',
  /** Nombre del sitio que muestra Google en los resultados. */
  siteName: 'Marcos Peque Marbán',
  titleSuffix: 'Marcos Peque Marbán',
  /** Imagen Open Graph 1200×630. */
  ogImage: '/og/og-default.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
} as const;

export const PERSON = {
  name: 'Marcos Peque Marbán',
  givenName: 'Marcos',
  familyName: 'Peque Marbán',
  /** Variantes con las que se busca el nombre (sin tilde, abreviado, marca). */
  alternateNames: ['Marcos Peque Marban', 'Marcos Peque', 'MPequeDev'],
  worksFor: 'NTT DATA',
  city: 'Salamanca',
  countryCode: 'ES',
  timeZone: 'Europe/Madrid',
  /** Idiomas que habla (para Person.knowsLanguage). */
  languages: ['es', 'en', 'fr'],
  photo: {
    /** Fuente original (PNG) y formatos modernos generados. */
    png: '/branding/FotoCurriculum.png',
    webp: '/branding/FotoCurriculum.webp',
    avif: '/branding/FotoCurriculum.avif',
    width: 119,
    height: 157,
  },
  /** Avatar cuadrado del hero (recorte centrado en la cara, sin el marco del carnet). */
  avatar: {
    png: '/branding/avatar.png',
    webp: '/branding/avatar.webp',
    avif: '/branding/avatar.avif',
    width: 128,
    height: 128,
  },
  /**
   * Correo partido en dos para que no aparezca entero en el HTML
   * (protección básica contra spam). Se compone solo al hacer clic.
   */
  email: { user: 'mpequedev', domain: 'hotmail.com' },
  /** CV en PDF dentro de /public: español y versión en inglés (DE y FR usan la inglesa). */
  cv: {
    es: '/branding/docs/CV-MarcosPequeMarban.pdf',
    en: '/branding/docs/CV-MarcosPequeMarban-EN.pdf',
  },
  /** Foto opcional para Sobre mí; null no muestra nada (sin huecos de relleno). */
  aboutPhoto: null as { readonly src: string; readonly width: number; readonly height: number } | null,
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

/** Rutas de la web anterior y su ancla en el Home (también como 301 en vercel.json). */
export const LEGACY_ROUTES: readonly HomeSectionId[] = ['about', 'stack', 'experience', 'projects', 'contact'];

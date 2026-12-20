// Tipos de contenido compartidos.

import type { LayerId } from '../i18n/dictionary';
import type { ProjectImage } from './projects';

/** Texto enriquecido sin innerHTML: segmentos de texto, código o negrita. */
export type RichSegment = string | { readonly code: string } | { readonly strong: string };
export type Rich = readonly RichSegment[];

/** Proporciones de los huecos de imagen. */
export type MediaRatio = 'wide' | 'landscape' | 'portrait' | 'phone' | 'square';

/** Hueco de imagen pendiente de foto o captura real. */
export interface MediaPlaceholder {
  readonly kind: 'screen';
  /** Texto visible dentro del hueco (qué foto va ahí). */
  readonly label: string;
  /** Descripción accesible del hueco. */
  readonly alt: string;
  readonly ratio: MediaRatio;
  readonly caption?: string;
}

/** Hueco para un fragmento de código real. */
export interface CodePlaceholder {
  readonly kind: 'code';
  readonly label: string;
  readonly alt: string;
  readonly pending: string;
  readonly caption?: string;
}

/** Captura real (ruta en public/). */
export interface MediaImage {
  readonly kind: 'image';
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption?: string;
  /** Captura de escritorio: ocupa todo el ancho y no se recorta. */
  readonly wide?: boolean;
}

export type GalleryItem = MediaPlaceholder | CodePlaceholder | MediaImage;

export interface StatItem {
  readonly value: string;
  readonly label: string;
  /** Si es true, la cifra está pendiente de dato real. */
  readonly pending?: boolean;
}

export interface MetaItem {
  readonly label: string;
  readonly value: string;
  readonly pending?: string;
  /** Etiqueta pequeña junto al valor (p. ej. "Launching soon"). */
  readonly badge?: string;
}

/** Bloques de contenido de un caso de estudio. */
export type CaseBlock =
  | { readonly type: 'p'; readonly text: Rich }
  | { readonly type: 'ul'; readonly items: readonly Rich[] }
  | { readonly type: 'steps'; readonly items: readonly { readonly title: string; readonly text: Rich }[] }
  | { readonly type: 'flow'; readonly steps: readonly string[] }
  | { readonly type: 'gallery'; readonly items: readonly GalleryItem[] }
  | { readonly type: 'stats'; readonly items: readonly StatItem[] }
  | { readonly type: 'pending'; readonly text: string };

export interface CaseSection {
  /** Id del ancla (índice lateral). Igual en todos los idiomas. */
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly CaseBlock[];
}

/** Textos de un proyecto en un idioma (en src/i18n/<lang>.json, clave projects.<slug>). */
export interface ProjectText {
  readonly title: string;
  /** Nombre corto para migas de pan. */
  readonly shortTitle: string;
  readonly eyebrow: string;
  /** Etiqueta en la lista del Home (tipo · empresa · año). */
  readonly homeLabel: string;
  readonly homeSummary: string;
  /** Resumen de una línea del caso (también meta description). */
  readonly lead: string;
  /** Meta description del caso (160 caracteres como máximo, con el nombre del autor). */
  readonly metaDescription: string;
  /** Solo en el proyecto destacado del Home. */
  readonly featured?: {
    readonly badges: readonly { readonly label: string; readonly tone: 'accent' | 'muted' }[];
    readonly chips: readonly string[];
    readonly media: MediaPlaceholder;
  };
  readonly meta: readonly MetaItem[];
  readonly cover?: MediaPlaceholder;
  /** Aviso destacado (p. ej. proyecto confidencial). */
  readonly notice?: Rich;
  readonly stack: readonly string[];
  /** Texto de cada enlace, por id (ver src/data/projects.ts). */
  readonly links?: Readonly<Record<string, string>>;
  readonly sections: readonly CaseSection[];
}

/** Enlace ya resuelto (dato neutro + texto del idioma). */
export interface ResolvedLink {
  /** Id del enlace en los datos (repo, thesis, site…). */
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly download?: boolean;
}

/** Proyecto listo para pintar: datos neutros + textos del idioma activo. */
export interface ProjectCase extends Omit<ProjectText, 'links'> {
  readonly slug: string;
  readonly year: string;
  readonly next: string;
  /** Proyecto principal del Home. */
  readonly primary: boolean;
  readonly logo: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly invertOnDark?: boolean;
  } | null;
  readonly layers: Partial<Record<LayerId, readonly string[]>>;
  readonly coverImage: ProjectImage | null;
  readonly brandCover: boolean;
  readonly links: readonly ResolvedLink[];
}

/**
 * SeoService — Metadatos por página y por idioma.
 *
 * title `Página · Marcos Peque Marbán`, description, canonical, robots,
 * hreflang (en/es/de/fr + x-default → inglés), Open Graph (con og:locale y
 * alternativos), Twitter y un único <script type="application/ld+json">.
 * Funciona igual en el navegador y en el prerender (solo usa DOCUMENT).
 */

import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { DEFAULT_LANG, LANGS, langInfo, localizedPath } from '../../data/languages';
import { SITE } from '../../data/site';
import { I18nService } from './i18n.service';

export interface PageSeo {
  /** Título de la página; null en el Home (usa meta.homeTitle). */
  readonly title: string | null;
  readonly description: string;
  /** Ruta neutra (sin prefijo de idioma), con barra inicial. */
  readonly path: string;
  readonly type?: 'website' | 'profile' | 'article';
  readonly noindex?: boolean;
  readonly jsonLd?: Record<string, unknown>;
}

/** URL absoluta de una ruta neutra en un idioma. */
export function absoluteUrl(lang: Parameters<typeof localizedPath>[0], path: string): string {
  const local = localizedPath(lang, path);
  return local === '/' ? `${SITE.url}/` : `${SITE.url}${local}`;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly i18n = inject(I18nService);

  set(page: PageSeo): void {
    const lang = this.i18n.lang();
    const dict = this.i18n.dict();
    const fullTitle = page.title ? `${page.title} · ${SITE.titleSuffix}` : dict.meta.homeTitle;
    const url = absoluteUrl(lang, page.path);
    const image = `${SITE.url}${SITE.ogImage}`;

    this.title.setTitle(fullTitle);
    this.tag('name', 'description', page.description);
    this.tag('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow');

    this.tag('property', 'og:type', page.type ?? 'website');
    this.tag('property', 'og:site_name', SITE.name);
    this.tag('property', 'og:locale', langInfo(lang).ogLocale);
    this.tag('property', 'og:title', fullTitle);
    this.tag('property', 'og:description', page.description);
    this.tag('property', 'og:url', url);
    this.tag('property', 'og:image', image);
    this.tag('property', 'og:image:width', String(SITE.ogImageWidth));
    this.tag('property', 'og:image:height', String(SITE.ogImageHeight));
    this.tag('property', 'og:image:alt', fullTitle);
    this.setAlternateLocales(lang);

    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:title', fullTitle);
    this.tag('name', 'twitter:description', page.description);
    this.tag('name', 'twitter:image', image);

    this.setCanonical(page.noindex ? null : url);
    this.setHreflang(page.noindex ? null : page.path);
    this.setJsonLd(page.jsonLd ?? null);
  }

  private tag(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
  }

  private setAlternateLocales(current: string): void {
    this.meta.getTags('property="og:locale:alternate"').forEach((t) => t.remove());
    LANGS.filter((l) => l.code !== current).forEach((l) =>
      this.meta.addTag({ property: 'og:locale:alternate', content: l.ogLocale }),
    );
  }

  private setCanonical(url: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** <link rel="alternate" hreflang> para los 4 idiomas + x-default (inglés). */
  private setHreflang(path: string | null): void {
    this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
    if (path === null) return;
    const entries = [
      ...LANGS.map((l) => ({ hreflang: l.code, href: absoluteUrl(l.code, path) })),
      { hreflang: 'x-default', href: absoluteUrl(DEFAULT_LANG, path) },
    ];
    for (const entry of entries) {
      const link = this.doc.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', entry.hreflang);
      link.setAttribute('href', entry.href);
      this.doc.head.appendChild(link);
    }
  }

  /** Un solo bloque JSON-LD por página (evita duplicados al navegar). */
  private setJsonLd(data: Record<string, unknown> | null): void {
    let script = this.doc.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld]');
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-jsonld', '');
      this.doc.head.appendChild(script);
    }
    // textContent (nunca innerHTML) y "<" escapado para que no cierre el <script>.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}

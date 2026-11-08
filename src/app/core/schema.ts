/**
 * schema.ts — JSON-LD (Schema.org) generado desde src/data y src/i18n.
 *
 * Home: Person + WebSite + ProfilePage (un único @graph con @id enlazados).
 * Caso de estudio: Person + CreativeWork + BreadcrumbList.
 * Los @id de Person y WebSite son los mismos en todos los idiomas.
 */

import { EDUCATION } from '../../data/experience';
import { type Lang, LANGS } from '../../data/languages';
import { PERSON, SITE, SOCIAL } from '../../data/site';
import { KNOWS_ABOUT } from '../../data/stack';
import type { ProjectCase } from '../../data/types';
import type { Dictionary } from '../../i18n/dictionary';
import { absoluteUrl } from './seo.service';

type JsonLd = Record<string, unknown>;

const PERSON_ID = `${SITE.url}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;

function personNode(dict: Dictionary): JsonLd {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    givenName: PERSON.givenName,
    jobTitle: dict.meta.jobTitle,
    worksFor: { '@type': 'Organization', name: PERSON.worksFor },
    address: {
      '@type': 'PostalAddress',
      addressLocality: PERSON.city,
      addressCountry: PERSON.countryCode,
    },
    image: `${SITE.url}${PERSON.photo.png}`,
    url: `${SITE.url}/`,
    sameAs: SOCIAL.map((s) => s.href),
    knowsAbout: KNOWS_ABOUT,
    alumniOf: EDUCATION.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
  };
}

function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: LANGS.map((l) => l.code),
    author: { '@id': PERSON_ID },
  };
}

export function homeSchema(dict: Dictionary, lang: Lang): JsonLd {
  const url = absoluteUrl(lang, '/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(dict),
      websiteNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: dict.meta.homeTitle,
        description: dict.meta.homeDescription,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
    ],
  };
}

export function projectSchema(project: ProjectCase, dict: Dictionary, lang: Lang): JsonLd {
  const path = `/projects/${project.slug}`;
  const url = absoluteUrl(lang, path);
  const home = absoluteUrl(lang, '/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode(dict),
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: project.title,
        headline: project.title,
        description: project.lead,
        url,
        inLanguage: lang,
        dateCreated: project.year,
        keywords: project.stack.join(', '),
        author: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: dict.ui.caseStudy.home, item: home },
          { '@type': 'ListItem', position: 2, name: dict.ui.caseStudy.projects, item: `${home}#projects` },
          { '@type': 'ListItem', position: 3, name: project.shortTitle, item: url },
        ],
      },
    ],
  };
}

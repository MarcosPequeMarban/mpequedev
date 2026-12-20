// Tras `ng build`: sitemap, robots.txt, llms.txt, 404.html y comprobación de la CSP.

import { createHash } from 'node:crypto';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { DEFAULT_LANG, LANGS, type Lang, localizedPath } from '../src/data/languages.ts';
import { CERTIFICATIONS, EDUCATION, WORK } from '../src/data/experience.ts';
import { PROJECTS } from '../src/data/projects.ts';
import { PERSON, SITE, SOCIAL } from '../src/data/site.ts';

const DIST = join(import.meta.dirname, '..', 'dist', 'mpequedev');
const BROWSER = join(DIST, 'browser');

function htmlFile(route: string): string {
  return route === '/' ? join(BROWSER, 'index.html') : join(BROWSER, route, 'index.html');
}

function absolute(route: string): string {
  return route === '/' ? `${SITE.url}/` : `${SITE.url}${route}`;
}

/** Separa idioma y ruta: "/es/projects/x" da { lang: 'es', path: '/projects/x' } */
function splitLang(route: string): { lang: Lang; path: string } {
  for (const l of LANGS) {
    if (!l.prefix) continue;
    if (route === l.prefix) return { lang: l.code, path: '/' };
    if (route.startsWith(`${l.prefix}/`)) return { lang: l.code, path: route.slice(l.prefix.length) };
  }
  return { lang: DEFAULT_LANG, path: route };
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function main(): Promise<void> {
  const manifest = JSON.parse(await readFile(join(DIST, 'prerendered-routes.json'), 'utf8')) as {
    routes: Record<string, unknown>;
  };
  const routes = Object.keys(manifest.routes);
  const html = new Map<string, string>();
  for (const route of routes) html.set(route, await readFile(htmlFile(route), 'utf8'));

  // 1. Sitemap
  const indexable = routes.filter((route) => {
    const page = html.get(route) ?? '';
    return !page.includes('http-equiv="refresh"') && !page.includes('content="noindex');
  });

  const byPath = new Map<string, Set<Lang>>();
  for (const route of indexable) {
    const { lang, path } = splitLang(route);
    if (!byPath.has(path)) byPath.set(path, new Set());
    byPath.get(path)!.add(lang);
  }

  const urls: string[] = [];
  for (const [path, langs] of [...byPath].sort(([a], [b]) => a.localeCompare(b))) {
    const alternates = LANGS.filter((l) => langs.has(l.code))
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${escapeXml(absolute(localizedPath(l.code, path)))}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absolute(localizedPath(DEFAULT_LANG, path)))}"/>`)
      .join('\n');
    for (const l of LANGS.filter((x) => langs.has(x.code))) {
      urls.push(`  <url>\n    <loc>${escapeXml(absolute(localizedPath(l.code, path)))}</loc>\n${alternates}\n  </url>`);
    }
  }

  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    `${urls.join('\n')}\n</urlset>\n`;
  await writeFile(join(BROWSER, 'sitemap.xml'), sitemap);

  // 2. robots.txt
  await writeFile(join(BROWSER, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

  // 2b. llms.txt: resumen en texto plano para asistentes de IA (GEO)
  const en = JSON.parse(await readFile(join(import.meta.dirname, '..', 'src', 'i18n', 'en.json'), 'utf8'));
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${en.hero.lead}`,
    '',
    en.hero.leadMore,
    '',
    '## Profile',
    `- Name: ${PERSON.name} (also written ${PERSON.alternateNames.join(', ')})`,
    `- Role: ${en.meta.jobTitle} at ${PERSON.worksFor}`,
    `- Location: ${PERSON.city}, Spain`,
    `- Languages: ${en.about.languagesValue}`,
    `- Certifications (in progress): ${CERTIFICATIONS.join(', ')}`,
    `- Website: ${SITE.url}/`,
    ...SOCIAL.map((s) => `- ${s.label}: ${s.href}`),
    '',
    '## Experience',
    ...WORK.map((w) => {
      const t = en.experience.workItems[w.id];
      return `- ${t.role} · ${w.org} (${t.period}): ${t.details}`;
    }),
    '',
    '## Education',
    ...EDUCATION.map((e) => {
      const t = en.experience.educationItems[e.id];
      return `- ${t.title} · ${e.school} (${t.period}). ${t.details}`;
    }),
    '',
    '## Skills',
    ...en.stack.groups.map((g: { title: string; detail: string }) => `- ${g.title}: ${g.detail}`),
    `- ${en.stack.extra.title}: ${en.stack.extra.detail}`,
    '',
    '## Projects',
    ...PROJECTS.map((p) => `- [${en.projects[p.slug].title}](${SITE.url}/projects/${p.slug}): ${en.projects[p.slug].lead}`),
    '',
    '## Other languages',
    ...LANGS.filter((l) => l.prefix).map((l) => `- ${l.native}: ${absolute(l.prefix)}`),
    '',
  ];
  await writeFile(join(BROWSER, 'llms.txt'), lines.join('\n'));

  // 3. 404.html
  await copyFile(htmlFile('/404'), join(BROWSER, '404.html'));

  // 4. Comprobación de la CSP
  const vercel = JSON.parse(await readFile(join(import.meta.dirname, '..', 'vercel.json'), 'utf8')) as {
    headers: { headers: { key: string; value: string }[] }[];
  };
  const csp = vercel.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key.startsWith('Content-Security-Policy'))?.value ?? '';

  const missing = new Set<string>();
  for (const [route, page] of html) {
    for (const match of page.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
      const attrs = match[1] ?? '';
      const body = match[2];
      const isData = /type="application\/(ld\+)?json"/.test(attrs);
      if (attrs.includes('src=') || isData || !body.trim()) continue;
      const hash = `sha256-${createHash('sha256').update(body).digest('base64')}`;
      if (!csp.includes(hash)) missing.add(`${hash} (${route})`);
    }
  }
  if (missing.size) {
    console.error('Error: scripts inline sin hash en la CSP de vercel.json:\n  ' + [...missing].join('\n  '));
    process.exit(1);
  }

  console.log(`postbuild ok: sitemap (${urls.length} URLs), robots.txt, llms.txt, 404.html y CSP verificada.`);
}

await main();

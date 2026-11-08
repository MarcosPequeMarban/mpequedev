/**
 * i18n.spec.ts — Los cuatro diccionarios deben tener la misma estructura que
 * el inglés (mismas claves, mismos ids de sección, mismo nº de elementos).
 * Así una traducción incompleta rompe el test en vez de la web.
 */

import { describe, expect, it } from 'vitest';

import { neutralPath } from '../app/core/i18n.service';
import { localizedPath } from '../data/languages';
import { PROJECT_SLUGS } from '../data/projects';
import de from './de.json';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';

/** Firma estructural: rutas de claves + longitudes de arrays + ids de sección. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) {
    return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  }
  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>)
      .filter(([key]) => key !== '_note')
      .flatMap(([key, v]) => {
        const here = `${path}.${key}`;
        // Los ids y tipos de bloque deben coincidir literalmente
        if (key === 'id' || key === 'type' || key === 'kind' || key === 'ratio' || key === 'tone') {
          return [`${here}=${String(v)}`];
        }
        return [here, ...shape(v, here)];
      });
  }
  return [];
}

describe('Diccionarios i18n', () => {
  const reference = shape(en).sort();

  it.each([
    ['es', es],
    ['de', de],
    ['fr', fr],
  ])('%s tiene la misma estructura que en', (_lang, dict) => {
    expect(shape(dict).sort()).toEqual(reference);
  });

  it('todos los proyectos de src/data tienen textos en inglés', () => {
    expect(Object.keys(en.projects).sort()).toEqual([...PROJECT_SLUGS].sort());
  });
});

describe('Rutas localizadas', () => {
  it('localizedPath añade el prefijo salvo en inglés', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('es', '/')).toBe('/es');
    expect(localizedPath('de', '/projects/portfolio')).toBe('/de/projects/portfolio');
  });

  it('neutralPath quita prefijo, query y fragmento', () => {
    expect(neutralPath('/es')).toBe('/');
    expect(neutralPath('/fr/projects/iberdrola#role')).toBe('/projects/iberdrola');
    expect(neutralPath('/projects/x?a=1')).toBe('/projects/x');
    expect(neutralPath('/estonia')).toBe('/estonia');
  });
});

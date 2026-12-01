// La analítica solo se carga en producción y en las previews de Vercel, una sola vez.

import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { AnalyticsService } from './analytics.service';

/** Documento falso con el hostname indicado: registra los <script> añadidos. */
function fakeDocument(hostname: string) {
  const scripts: { src: string; defer: boolean }[] = [];
  return {
    scripts,
    defaultView: { location: { hostname } },
    querySelector: (sel: string) => scripts.find((s) => sel.includes(s.src)) ?? null,
    createElement: () => ({ src: '', defer: false }),
    head: { appendChild: (el: { src: string; defer: boolean }) => scripts.push(el) },
  };
}

function setup(hostname: string) {
  const doc = fakeDocument(hostname);
  TestBed.configureTestingModule({ providers: [{ provide: DOCUMENT, useValue: doc }] });
  return { service: TestBed.inject(AnalyticsService), doc };
}

describe('AnalyticsService', () => {
  it.each(['www.mpequedev.work', 'mpequedev.work', 'mpequedev-git-rebranding.vercel.app'])(
    'carga el script de Vercel en %s',
    (host) => {
      const { service, doc } = setup(host);
      service.init();
      expect(doc.scripts).toEqual([{ src: '/_vercel/insights/script.js', defer: true }]);
    },
  );

  it.each(['localhost', '127.0.0.1', 'mpequedev.work.example.com'])('no carga nada en %s', (host) => {
    const { service, doc } = setup(host);
    service.init();
    expect(doc.scripts).toHaveLength(0);
  });

  it('no duplica el script si se llama dos veces', () => {
    const { service, doc } = setup('www.mpequedev.work');
    service.init();
    service.init();
    expect(doc.scripts).toHaveLength(1);
  });
});

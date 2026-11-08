/**
 * AboutSection — Bento "Sobre mí": foto, declaración, ubicación con hora local,
 * aficiones, aprendizaje, trabajo en equipo y huecos para fotos nuevas.
 */

import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';

import { PERSON } from '../../../../../data/site';
import { I18nService } from '../../../../core/i18n.service';

const TIME_REFRESH_MS = 30_000;

@Component({
  selector: 'app-about-section',
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection {
  protected readonly i18n = inject(I18nService);
  protected readonly photo = PERSON.photo;
  /** Hora local de Salamanca; solo en el navegador (no se prerenderiza). */
  protected readonly localTime = signal<string | null>(null);
  private readonly ready = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    let timer: ReturnType<typeof setInterval> | undefined;

    afterNextRender(() => this.ready.set(true));

    // Se recalcula al cambiar de idioma (formato de hora localizado)
    effect(() => {
      if (!this.ready()) return;
      const format = new Intl.DateTimeFormat(this.i18n.lang(), {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: PERSON.timeZone,
        timeZoneName: 'short',
      });
      const tick = () => this.localTime.set(format.format(new Date()));
      tick();
      clearInterval(timer);
      timer = setInterval(tick, TIME_REFRESH_MS);
    });

    destroyRef.onDestroy(() => clearInterval(timer));
  }
}

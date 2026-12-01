// Traza de capas: Interfaz contiene API y API contiene Datos.
// Sin `footprint` es la del hero (interactiva, con descripción).
// Con `footprint` es la huella de un caso: estática, con su stack y las capas que no toca atenuadas.

import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';

import type { LayerId } from '../../../i18n/dictionary';
import { I18nService } from '../../core/i18n.service';

const LAYER_ORDER: readonly LayerId[] = ['fe', 'be', 'db'];

@Component({
  selector: 'app-trace',
  imports: [NgTemplateOutlet],
  templateUrl: './trace.html',
  styleUrl: './trace.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Trace {
  private readonly i18n = inject(I18nService);

  readonly footprint = input<Partial<Record<LayerId, readonly string[]>> | null>(null);
  /** aria-label propio (la huella del caso); por defecto, el del hero. */
  readonly label = input<string | null>(null);

  protected readonly diagram = computed(() => this.i18n.dict().diagram);
  protected readonly layers = computed(() => {
    const footprint = this.footprint();
    return LAYER_ORDER.map((id) => {
      const text = this.diagram().layers[id];
      const tech = footprint ? (footprint[id]?.join(' · ') ?? null) : text.tech;
      return { id, tag: text.tag, tech };
    });
  });
  protected readonly active = signal<LayerId>('be');
  protected readonly caption = computed(() => this.diagram().layers[this.active()].caption);
}

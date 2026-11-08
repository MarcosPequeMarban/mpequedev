/**
 * SystemDiagram — Diagrama de capas Interface → API → Data con flujo animado.
 *
 * Botones con aria-pressed para resaltar una capa; el pie de figura se anuncia
 * con aria-live. La animación de los puntos respeta prefers-reduced-motion.
 */

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import type { LayerId } from '../../../../../i18n/dictionary';
import { I18nService } from '../../../../core/i18n.service';

const LAYER_ORDER: readonly LayerId[] = ['fe', 'be', 'db'];

@Component({
  selector: 'app-system-diagram',
  templateUrl: './system-diagram.html',
  styleUrl: './system-diagram.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemDiagram {
  private readonly i18n = inject(I18nService);

  protected readonly diagram = computed(() => this.i18n.dict().diagram);
  protected readonly layers = computed(() =>
    LAYER_ORDER.map((id) => ({ id, ...this.diagram().layers[id] })),
  );
  protected readonly active = signal<LayerId>('be');
  protected readonly caption = computed(() => this.diagram().layers[this.active()].caption);
}

// Proyectos: todos con la misma tarjeta (etiquetas, resumen, stack, enlaces e imagen).

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../../../core/content.service';
import { I18nService } from '../../../../core/i18n.service';

/** Chips de tecnología que se muestran en la tarjeta (el resto, en el caso de estudio). */
const MAX_CHIPS = 5;

@Component({
  selector: 'app-projects-section',
  imports: [RouterLink],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {
  protected readonly i18n = inject(I18nService);
  private readonly content = inject(ContentService);

  /** Datos de tarjeta de cada proyecto: si no tiene los suyos propios, salen del caso de estudio. */
  protected readonly cards = computed(() =>
    this.content.projects().map((project) => ({
      project,
      badges: project.featured?.badges ?? [{ label: project.homeLabel, tone: 'accent' as const }],
      chips: project.featured?.chips ?? project.stack.slice(0, MAX_CHIPS),
      media: project.featured?.media ?? project.cover ?? null,
      /** Proyecto confidencial: sin capturas, se muestra un aviso en su lugar. */
      confidential: !!project.notice,
      phone: !!project.featured,
    })),
  );

  /** Proyecto principal a todo el ancho; el resto mantiene la tarjeta de siempre. */
  protected readonly leadCard = computed(() => this.cards().find((card) => card.project.primary) ?? null);
  protected readonly otherCards = computed(() => this.cards().filter((card) => !card.project.primary));
}

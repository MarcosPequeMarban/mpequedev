/**
 * HomeHero — Primer pantallazo: eyebrow, h1 único, frase "who I am" y CTAs,
 * más el diagrama de capas del sistema.
 */

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../../core/i18n.service';
import { SystemDiagram } from '../system-diagram/system-diagram';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, SystemDiagram],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHero {
  protected readonly i18n = inject(I18nService);
}

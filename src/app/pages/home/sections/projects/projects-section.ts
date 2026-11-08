/**
 * ProjectsSection — Proyecto destacado (TFG) + lista del resto.
 * Cada proyecto enlaza a su caso de estudio [/<lang>]/projects/<slug>.
 */

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../../../core/content.service';
import { I18nService } from '../../../../core/i18n.service';

@Component({
  selector: 'app-projects-section',
  imports: [RouterLink],
  templateUrl: './projects-section.html',
  styleUrl: './projects-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection {
  protected readonly i18n = inject(I18nService);
  protected readonly content = inject(ContentService);
}

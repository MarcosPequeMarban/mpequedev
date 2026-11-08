/**
 * ExperienceSection — Timeline de trabajo y formación, con el TFG destacado.
 */

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../../../core/content.service';
import { I18nService } from '../../../../core/i18n.service';

@Component({
  selector: 'app-experience-section',
  imports: [RouterLink],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  protected readonly i18n = inject(I18nService);
  protected readonly content = inject(ContentService);
}

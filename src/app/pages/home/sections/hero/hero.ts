// Hero: nombre, presentación y traza de capas.

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PERSON } from '../../../../../data/site';
import { I18nService } from '../../../../core/i18n.service';
import { Trace } from '../../../../shared/trace/trace';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, Trace],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHero {
  protected readonly i18n = inject(I18nService);
  protected readonly photo = PERSON.avatar;
  protected readonly name = PERSON.name;
  /** El botón del CV solo aparece cuando hay PDF. */
  protected readonly cv = PERSON.cv;
}

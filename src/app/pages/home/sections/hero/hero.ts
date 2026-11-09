// Hero: foto, titular, presentación y diagrama de capas.

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PERSON } from '../../../../../data/site';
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
  /** Foto de carnet: pequeña, para que se vea la cara desde el primer pantallazo. */
  protected readonly photo = PERSON.avatar;
  protected readonly name = PERSON.name;
}

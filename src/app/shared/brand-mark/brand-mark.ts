// Logo <MPM/> en píxel (decorativo: el nombre siempre va al lado en texto).

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  template: `
    <svg class="brand-mark" [class.brand-mark--s]="size() === 's'" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect class="brand-mark__bg" width="64" height="64" rx="14" />
      <path class="brand-mark__ink" d="M8 20h3v3h-3zM20 20h3v3h-3zM8 23h3v3h-3zM11 23h3v3h-3zM17 23h3v3h-3zM20 23h3v3h-3zM8 26h3v3h-3zM14 26h3v3h-3zM20 26h3v3h-3zM8 29h3v3h-3zM14 29h3v3h-3zM20 29h3v3h-3zM8 32h3v3h-3zM20 32h3v3h-3zM8 35h3v3h-3zM20 35h3v3h-3zM8 38h3v3h-3zM20 38h3v3h-3zM41 20h3v3h-3zM53 20h3v3h-3zM41 23h3v3h-3zM44 23h3v3h-3zM50 23h3v3h-3zM53 23h3v3h-3zM41 26h3v3h-3zM47 26h3v3h-3zM53 26h3v3h-3zM41 29h3v3h-3zM47 29h3v3h-3zM53 29h3v3h-3zM41 32h3v3h-3zM53 32h3v3h-3zM41 35h3v3h-3zM53 35h3v3h-3zM41 38h3v3h-3zM53 38h3v3h-3z" />
      <path class="brand-mark__accent" d="M12 7h2v2h-2zM10 9h2v2h-2zM8 11h2v2h-2zM10 13h2v2h-2zM12 15h2v2h-2zM26 20h3v3h-3zM29 20h3v3h-3zM32 20h3v3h-3zM26 23h3v3h-3zM35 23h3v3h-3zM26 26h3v3h-3zM35 26h3v3h-3zM26 29h3v3h-3zM29 29h3v3h-3zM32 29h3v3h-3zM26 32h3v3h-3zM26 35h3v3h-3zM26 38h3v3h-3zM46 47h2v2h-2zM46 49h2v2h-2zM44 51h2v2h-2zM42 53h2v2h-2zM42 55h2v2h-2zM50 47h2v2h-2zM52 49h2v2h-2zM54 51h2v2h-2zM52 53h2v2h-2zM50 55h2v2h-2z" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }

    .brand-mark {
      width: var(--logo-size);
      height: var(--logo-size);

      &--s {
        width: var(--logo-size-s);
        height: var(--logo-size-s);
      }
    }

    .brand-mark__bg {
      fill: var(--color-logo-bg);
    }

    .brand-mark__ink {
      fill: var(--color-logo-ink);
    }

    .brand-mark__accent {
      fill: var(--color-logo-accent);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandMark {
  readonly size = input<'m' | 's'>('m');
}

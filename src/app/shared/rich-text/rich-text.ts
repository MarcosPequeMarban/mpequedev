/**
 * RichText — Pinta texto enriquecido de src/data sin innerHTML.
 * Segmentos: texto plano, { code } → <code>, { strong } → <strong>.
 */

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { Rich, RichSegment } from '../../../data/types';

@Component({
  selector: 'app-rich-text',
  template: `@for (seg of text(); track $index) {@if (asCode(seg); as c) {<code class="rich-text__code">{{ c }}</code>} @else if (asStrong(seg); as s) {<strong class="rich-text__strong">{{ s }}</strong>} @else {{{ seg }}}}`,
  styles: `
    :host {
      display: contents;
    }

    .rich-text__code {
      padding: var(--space-2) var(--space-6);
      border-radius: var(--radius-6);
      background-color: var(--color-chip);
      color: var(--color-ink);
      font-size: var(--fs-code-inline);
      overflow-wrap: anywhere;
    }

    .rich-text__strong {
      font-weight: var(--fw-semibold);
      color: var(--color-ink);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichText {
  readonly text = input.required<Rich>();

  protected asCode(seg: RichSegment): string | null {
    return typeof seg === 'object' && 'code' in seg ? seg.code : null;
  }

  protected asStrong(seg: RichSegment): string | null {
    return typeof seg === 'object' && 'strong' in seg ? seg.strong : null;
  }
}

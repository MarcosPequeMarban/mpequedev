/**
 * CaseBlockView — Pinta un bloque de contenido de un caso de estudio
 * (párrafo, lista, pasos numerados, flujo, galería, cifras o pendiente).
 */

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { CaseBlock, MediaRatio } from '../../../../data/types';
import { RichText } from '../../../shared/rich-text/rich-text';

@Component({
  selector: 'app-case-block',
  imports: [RichText],
  templateUrl: './case-block.html',
  styleUrl: './case-block.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseBlockView {
  readonly block = input.required<CaseBlock>();

  /** Número de paso con dos cifras: 01, 02… */
  protected stepNumber(index: number): string {
    return String(index + 1).padStart(2, '0');
  }

  protected ratioClass(ratio: MediaRatio): string {
    return `case-block__screen--${ratio}`;
  }
}

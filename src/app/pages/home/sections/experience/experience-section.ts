// Git graph único: trabajo y formación en dos carriles, de lo más reciente a lo más antiguo.

import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CERTIFICATIONS } from '../../../../../data/experience';
import { ContentService } from '../../../../core/content.service';
import { I18nService } from '../../../../core/i18n.service';

/** Sin fecha de fin = etapa en curso: va la primera. */
const ONGOING = '9999';

@Component({
  selector: 'app-experience-section',
  imports: [RouterLink],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  protected readonly i18n = inject(I18nService);
  private readonly content = inject(ContentService);
  protected readonly certifications = CERTIFICATIONS;

  protected readonly entries = computed(() => {
    const work = this.content.work().map((w) => ({
      id: w.id as string,
      parent: (w.parent ?? null) as string | null,
      mergedInto: (w.mergedInto ?? null) as string | null,
      lane: 'work' as const,
      start: w.start,
      end: w.end ?? ONGOING,
      head: !w.end,
      period: w.period,
      place: null,
      title: `${w.role} · ${w.org}`,
      details: w.details,
      highlight: null,
    }));
    const education = this.content.education().map((e) => ({
      id: e.id as string,
      parent: (e.parent ?? null) as string | null,
      mergedInto: null as string | null,
      lane: 'edu' as const,
      start: e.start,
      end: e.end,
      head: false,
      period: e.period,
      place: e.city ?? null,
      title: e.title,
      details: `${e.school}. ${e.details}`,
      highlight: e.highlight && e.grade ? { ...e.highlight, grade: e.grade } : null,
    }));
    // Fechas ISO ('2025-12' > '2025'): el orden de texto es el cronológico
    const rows = [...work, ...education].sort((a, b) => b.end.localeCompare(a.end));
    return withBranches(rows);
  });

  /** Carril de HEAD: las certificaciones salen de él, un carril a la derecha. */
  protected readonly headLane = computed(() => this.entries().find((entry) => entry.head)?.graphLane ?? 0);
}

type Lane = 'work' | 'edu';
type LineKind = 'through' | 'from-node' | 'to-node' | 'elbow' | 'merge';

/** Trozo de línea dentro de una fila: rama (color), carril y forma. */
interface Line {
  readonly kind: LineKind;
  readonly color: Lane;
  readonly lane: number;
  /** En 'elbow' y 'merge': carril de la rama madre de la que sale o en la que se fusiona. */
  readonly from: number;
}

/**
 * Reparte las etapas en ramas como un git graph (lista de más reciente a más antigua).
 * Una etapa sigue la rama de su `parent` si es del mismo tipo; si no, abre una rama hija
 * un carril a la derecha que nace en el commit madre (codo) y sube hasta sus commits.
 * Con `mergedInto`, la rama hija sube desde su último commit y se fusiona en esa etapa.
 */
function withBranches<T extends { id: string; parent: string | null; mergedInto: string | null; lane: Lane }>(
  rows: readonly T[],
) {
  const index = new Map(rows.map((row, i) => [row.id, i]));
  const branchOf: number[] = [];
  const branches: { rows: number[]; lane: number; color: Lane; parentRow: number | null; parentLane: number }[] = [];

  // De la más antigua a la más reciente: cada etapa conoce ya la rama de su madre
  for (let i = rows.length - 1; i >= 0; i--) {
    const row = rows[i];
    const p = row.parent !== null ? index.get(row.parent) : undefined;
    if (p !== undefined && rows[p].lane === row.lane) {
      branchOf[i] = branchOf[p];
      branches[branchOf[i]].rows.push(i);
    } else {
      const parentLane = p !== undefined ? branches[branchOf[p]].lane : 0;
      branchOf[i] = branches.length;
      branches.push({
        rows: [i],
        lane: p !== undefined ? parentLane + 1 : 0,
        color: row.lane,
        parentRow: p ?? null,
        parentLane,
      });
    }
  }

  const lines = rows.map(() => [] as Line[]);
  for (const b of branches) {
    const top = Math.min(...b.rows);
    const bottom = Math.max(...b.rows);
    const end = b.parentRow ?? bottom; // fila donde termina la línea de la rama
    const line = (kind: LineKind) => ({ kind, color: b.color, lane: b.lane, from: b.parentLane });
    if (end !== top) {
      lines[top].push(line('from-node'));
      for (let i = top + 1; i < end; i++) lines[i].push(line('through'));
      lines[end].push(line(b.parentRow !== null ? 'elbow' : 'to-node'));
    }

    // Merge: del commit más reciente de la rama sube hasta la etapa en la que se fusiona
    const target = rows[top].mergedInto;
    const mergeRow = target !== null ? index.get(target) : undefined;
    if (mergeRow !== undefined && mergeRow < top) {
      const into = branches[branchOf[mergeRow]].lane;
      lines[top].push(line('to-node'));
      for (let i = mergeRow + 1; i < top; i++) lines[i].push(line('through'));
      lines[mergeRow].push({ kind: 'merge', color: b.color, lane: b.lane, from: into });
    }
  }

  return rows.map((row, i) => ({ ...row, graphLane: branches[branchOf[i]].lane, lines: lines[i] }));
}

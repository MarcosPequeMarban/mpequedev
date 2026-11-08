/**
 * CommandPalette — Menú de comandos (Ctrl/⌘ K).
 *
 * - <dialog> nativo con showModal(): fondo inerte, Esc cierra y el foco vuelve
 *   al elemento que lo abrió.
 * - Patrón combobox + listbox: flechas, Inicio/Fin y Enter; aria-activedescendant.
 * - Es un atajo extra: todo lo que hace también está en la navegación normal.
 */

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';

import { HOME_SECTION_IDS, SOCIAL } from '../../../data/site';
import { CommandPaletteService } from '../../core/command-palette.service';
import { ContentService } from '../../core/content.service';
import { EmailService } from '../../core/email.service';
import { I18nService } from '../../core/i18n.service';
import { ThemeService } from '../../core/theme.service';

interface Command {
  readonly id: string;
  /** Texto del grupo (ya traducido). */
  readonly group: string;
  readonly label: string;
  readonly run: () => void | Promise<void>;
  /** Si es false, el menú no se cierra al ejecutarlo (p. ej. copiar correo). */
  readonly closes?: boolean;
}

@Component({
  selector: 'app-command-palette',
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onGlobalKeydown($event)',
  },
})
export class CommandPalette {
  protected readonly palette = inject(CommandPaletteService);
  private readonly theme = inject(ThemeService);
  private readonly email = inject(EmailService);
  private readonly router = inject(Router);
  private readonly content = inject(ContentService);
  protected readonly i18n = inject(I18nService);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);
  protected readonly status = signal('');

  private readonly commands = computed<readonly Command[]>(() => {
    const t = this.i18n.dict().ui;
    const p = t.palette;
    const home = this.i18n.link('/');
    return [
      ...HOME_SECTION_IDS.map<Command>((id) => ({
        id: `go-${id}`,
        group: p.groupGoTo,
        label: t.paletteSections[id],
        run: () => void this.router.navigate([home], { fragment: id }),
      })),
      ...this.content.projects().map<Command>((project) => ({
        id: `case-${project.slug}`,
        group: p.groupCases,
        label: project.title,
        run: () => void this.router.navigateByUrl(this.i18n.link(`/projects/${project.slug}`)),
      })),
      {
        id: 'theme',
        group: p.groupActions,
        label: this.theme.isDark() ? t.themeToLight : t.themeToDark,
        run: () => this.theme.toggle(),
        closes: false,
      },
      {
        id: 'copy-email',
        group: p.groupActions,
        label: p.copyEmail,
        run: async () => {
          const ok = await this.email.copy();
          this.status.set(ok ? p.copied : p.copyFailed);
        },
        closes: false,
      },
      { id: 'email', group: p.groupActions, label: p.sendEmail, run: () => this.email.open() },
      ...SOCIAL.map<Command>((s) => ({
        id: `social-${s.id}`,
        group: p.groupActions,
        label: `${p.openPrefix} ${s.label}`,
        run: () => void window.open(s.href, '_blank', 'noopener,noreferrer'),
      })),
    ];
  });

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.commands();
    return q ? all.filter((c) => c.label.toLowerCase().includes(q)) : all;
  });

  /** Comandos agrupados para pintar las cabeceras de grupo. */
  protected readonly groups = computed(() => {
    const out: { name: string; items: { cmd: Command; index: number }[] }[] = [];
    this.filtered().forEach((cmd, index) => {
      let group = out.find((g) => g.name === cmd.group);
      if (!group) {
        group = { name: cmd.group, items: [] };
        out.push(group);
      }
      group.items.push({ cmd, index });
    });
    return out;
  });

  protected readonly activeId = computed(() => {
    const cmd = this.filtered()[this.activeIndex()];
    return cmd ? `cmd-${cmd.id}` : null;
  });

  constructor() {
    // Sincroniza el <dialog> nativo con el estado del servicio
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.palette.isOpen() && !el.open) {
        this.query.set('');
        this.activeIndex.set(0);
        this.status.set('');
        el.showModal();
        this.input().nativeElement.focus();
      } else if (!this.palette.isOpen() && el.open) {
        el.close();
      }
    });
  }

  protected onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.toggle();
    }
  }

  protected onInput(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.filtered().length;
    if (!total) return;
    const keys: Record<string, () => number> = {
      ArrowDown: () => (this.activeIndex() + 1) % total,
      ArrowUp: () => (this.activeIndex() - 1 + total) % total,
      Home: () => 0,
      End: () => total - 1,
    };
    const move = keys[event.key];
    if (move) {
      event.preventDefault();
      this.activeIndex.set(move());
      this.scrollActiveIntoView();
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      void this.execute(this.filtered()[this.activeIndex()]);
    }
  }

  protected async execute(cmd: Command | undefined): Promise<void> {
    if (!cmd) return;
    await cmd.run();
    if (cmd.closes !== false) this.palette.close();
  }

  /** Clic en el fondo (fuera de la caja) cierra el menú. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.palette.close();
  }

  /** Esc o cierre nativo: sincroniza el estado. */
  protected onDialogClose(): void {
    this.palette.close();
  }

  private scrollActiveIntoView(): void {
    const id = this.activeId();
    if (!id) return;
    this.dialog().nativeElement.querySelector(`[id="${id}"]`)?.scrollIntoView({ block: 'nearest' });
  }
}

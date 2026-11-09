// Cursor de "inspector": esquinas que siguen al ratón y enmarcan enlaces, botones y tarjetas.
// Decorativo: el cursor nativo se mantiene. Solo con ratón y sin movimiento reducido.

import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

const INTERACTIVE = 'a[href], button, [role="option"], summary';
/** Bloques que también se pueden "inspeccionar" (marco tenue): tarjetas, chips e imágenes.
 *  Titulares y texto suelto no, para no saturar la lectura. */
const INSPECTABLE = [
  '.stack__card', '.about__card', '.projects__card', '.experience__highlight',
  '.system-diagram__layer', '.chip', 'img', '[role="img"]',
  '.case-block__step', '.case-block__stat', '.case-block__flow-step', '.case-block__code', '.case__notice',
].join(', ');
/** Por encima de esta fracción de la pantalla no se enmarca (secciones enteras). */
const MAX_AREA = 0.6;
/** Suavizado del seguimiento (0–1): más alto = más pegado al ratón. */
const EASE = 0.22;
/** Tamaño del marco en reposo y margen alrededor del elemento enmarcado (px). */
const IDLE_SIZE = 28;
const FRAME_PAD = 6;
/** Espacio mínimo sobre el marco para que la etiqueta quepa arriba; si no, va debajo. */
const LABEL_SPACE = 32;

@Component({
  selector: 'app-cursor-follower',
  template: `
    <div class="cursor" #root aria-hidden="true">
      <span class="cursor__frame" #frame>
        <span class="cursor__label tag_s" #label></span>
      </span>
      <span class="cursor__dot" #dot></span>
    </div>
  `,
  styleUrl: './cursor-follower.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CursorFollower {
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');
  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly label = viewChild.required<ElementRef<HTMLElement>>('label');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fine || calm) return;
      destroyRef.onDestroy(this.start());
    });
  }

  /** Arranca el seguimiento y devuelve la función de limpieza. */
  private start(): () => void {
    const root = this.root().nativeElement;
    const frame = this.frame().nativeElement;
    const dot = this.dot().nativeElement;
    const label = this.label().nativeElement;

    const pointer = { x: -100, y: -100 };
    const box = { x: -100, y: -100, w: IDLE_SIZE, h: IDLE_SIZE };
    let target: Element | null = null;
    let raf = 0;
    root.classList.add('is-ready');

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      root.classList.add('is-visible');
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
    };

    const tooBig = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.width * r.height > window.innerWidth * window.innerHeight * MAX_AREA;
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      const interactive = el?.closest(INTERACTIVE) ?? null;
      const inspectable = interactive ? null : (el?.closest(INSPECTABLE) ?? null);
      const next = interactive ?? (inspectable && !tooBig(inspectable) ? inspectable : null);
      if (next === target) return;
      target = next;
      root.classList.toggle('is-active', !!target);
      root.classList.toggle('is-interactive', !!interactive);
      label.textContent = target ? `<${target.tagName.toLowerCase()}>` : '';
    };

    const onLeave = () => root.classList.remove('is-visible');

    const tick = () => {
      let goal = { x: pointer.x - IDLE_SIZE / 2, y: pointer.y - IDLE_SIZE / 2, w: IDLE_SIZE, h: IDLE_SIZE };
      if (target) {
        const r = target.getBoundingClientRect();
        goal = { x: r.left - FRAME_PAD, y: r.top - FRAME_PAD, w: r.width + FRAME_PAD * 2, h: r.height + FRAME_PAD * 2 };
      }
      box.x += (goal.x - box.x) * EASE;
      box.y += (goal.y - box.y) * EASE;
      box.w += (goal.w - box.w) * EASE;
      box.h += (goal.h - box.h) * EASE;
      root.classList.toggle('is-flipped', goal.y < LABEL_SPACE);
      frame.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
      frame.style.width = `${box.w}px`;
      frame.style.height = `${box.h}px`;
      raf = requestAnimationFrame(tick);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }
}

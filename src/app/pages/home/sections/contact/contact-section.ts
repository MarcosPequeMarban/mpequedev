/**
 * ContactSection — Cierre con CTA de correo (protegido), copiar correo y redes.
 */

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { SOCIAL } from '../../../../../data/site';
import { EmailService } from '../../../../core/email.service';
import { I18nService } from '../../../../core/i18n.service';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  private readonly email = inject(EmailService);
  protected readonly i18n = inject(I18nService);
  protected readonly social = SOCIAL;
  protected readonly copied = signal(false);
  protected readonly status = signal('');

  protected sendEmail(): void {
    this.email.open();
  }

  protected async copyEmail(): Promise<void> {
    const t = this.i18n.dict().contact;
    const ok = await this.email.copy();
    this.copied.set(ok);
    this.status.set(ok ? t.copiedCta : t.copyError);
  }
}

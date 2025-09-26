import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'maskEmail' })
export class MaskEmailPipe implements PipeTransform {
  transform(email: string | null | undefined, isMobile: boolean): string {
    if (!email) return '';
    if (!isMobile) return email;

    const [user, domain] = email.split('@');
    if (user.length <= 3) return email;

    const visible = user.slice(0, 3);
    return `${visible}${'*'.repeat(user.length - 3)}@${domain}`;
  }
}

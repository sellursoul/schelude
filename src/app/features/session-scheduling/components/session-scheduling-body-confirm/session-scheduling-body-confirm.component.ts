import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { formatTimeRange, getTimeFullName, SessionPage } from '../../common';
import { DatePipe, SlicePipe } from '@angular/common';
import { MaskEmailPipe } from '../../common/pipes';

@Component({
  selector: 'session-scheduling-body-confirm',
  templateUrl: './session-scheduling-body-confirm.component.html',
  styleUrl: './session-scheduling-body-confirm.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, MaskEmailPipe, SlicePipe],
})
export class SessionSchedulingBodyConfirmComponent {
  public sessionInformation = input<SessionPage>();
  public timeZone = input<string>();
  public selectedTime = input.required<string>();
  public isMobile = input<boolean>();
  public back = output();
  public confirm = output();

  protected timeRange = computed(() => {
    if (this.sessionInformation()?.user.timeZone) {
      return formatTimeRange(
        new Date(this.selectedTime()),
        30,
        this.sessionInformation()!.user.timeZone!
      );
    }
    return '';
  });
}

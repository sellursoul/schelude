import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { getTimeFullName, TimeRange } from '../../../features/session-scheduling/common';
import { BreakpointService } from '../../../features/session-scheduling/state/services/breakpoint.service';

@Component({
  selector: 'time-picker',
  templateUrl: './time-picker.component.html',
  styleUrl: './time-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe],
})
export class TimePickerComponent {
  private readonly breakpointService = inject(BreakpointService);

  protected readonly isMobile = this.breakpointService.isMobile;
  protected readonly slots = computed(() => this.generateSlots(this.times()));

  public date = input<Date | null>(null);
  public times = input<TimeRange[]>([]);
  public selectedTime = input<string | null>(null);
  public timeZone = input<string>('UTC');
  public fullTimeZone = computed(() => getTimeFullName(this.timeZone()));
  public currentTime = computed(() => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: this.timeZone(),
      hour: '2-digit',
      minute: '2-digit',
      hour12: false, // 24h формат
    }).format(new Date());
  });

  public timeSelected = output<string>();

  protected selectTime(time: string): void {
    this.timeSelected.emit(time);
  }

  protected generateSlots(ranges: TimeRange[], stepMinutes = 30): { date: Date; label: string }[] {
    const slots: { date: Date; label: string }[] = [];
    const today = this.date() ?? new Date();

    for (const range of ranges) {
      const [startH, startM] = range.start.split(':').map(Number);
      const [endH, endM] = range.end.split(':').map(Number);

      let current = new Date(today);
      current.setHours(startH, startM, 0, 0);

      const end = new Date(today);
      end.setHours(endH, endM, 0, 0);

      while (current < end) {
        slots.push({
          date: new Date(current),
          label: this.formatWithTimeZone(current, this.timeZone()),
        });
        current = new Date(current.getTime() + stepMinutes * 60 * 1000);
      }
    }

    return slots;
  }

  private formatWithTimeZone(date: Date, timeZone: string): string {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  }
}

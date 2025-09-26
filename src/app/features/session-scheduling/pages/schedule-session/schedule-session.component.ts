import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
  SessionSchedulingBodySidebarComponent,
  SessionSchedulingBodyMainComponent,
  SessionSchedulingBodyConfirmComponent,
} from '../../components';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { SessionSchedulingStore } from '../../state';
import { TimePickerComponent } from '../../../../shared';
import { ActivatedRoute, Router } from '@angular/router';
import { getTimeFullName } from '../../common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { BreakpointService } from '../../state/services/breakpoint.service';

@Component({
  selector: 'schedule-session',
  templateUrl: './schedule-session.component.html',
  styleUrl: './schedule-session.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SessionSchedulingBodySidebarComponent,
    SessionSchedulingBodyMainComponent,
    SessionSchedulingBodyConfirmComponent,
    TimePickerComponent,
  ],
})
export class ScheduleSessionPage {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly sessionSchedulingStore = inject(SessionSchedulingStore);
  private readonly breakpointService = inject(BreakpointService);

  protected isMobile = this.breakpointService.isMobile
  protected readonly selectedDate = signal<Date | null>(null);
  protected readonly selectedTime = signal<string>('');
  protected readonly availableDates = computed(() =>
    this.sessionSchedulingStore.availableDateTimes().map(({ date }) => date)
  );
  protected readonly availableSlots = computed(() => {
    const date = this.selectedDate()?.toISOString().split('T')[0];
    return (
      this.sessionSchedulingStore.availableDateTimes().find((data) => data.date === date)?.times ??
      []
    );
  });
  protected readonly sessionInformation = computed(() => this.sessionSchedulingStore.sessionPage());
  protected readonly timeZone = computed(() => {
    if (this.sessionInformation()?.user.timeZone) {
      return getTimeFullName(this.sessionInformation()!.user.timeZone!);
    }
    return '';
  });

  protected setSelectedDate(date: Date | null): void {
    this.selectedDate.set(date);
  }

  protected setSelectedTime(time: string): void {
    this.selectedTime.set(time);
    this.selectedDate.set(null);
  }

  protected backToBooking(): void {
    this.setSelectedTime('');
  }

  protected confirmBooking(): void {
    this.router.navigate(['..', 'session-scheduled'], { relativeTo: this.activatedRoute });
  }
}

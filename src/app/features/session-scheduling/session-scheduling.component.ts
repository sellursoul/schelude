import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SessionSchedulingLayoutComponent } from '../../layout';
import { SessionSchedulingService, SessionSchedulingStore } from './state';
import { RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'session-scheduling',
  templateUrl: './session-scheduling.component.html',
  styleUrl: './session-scheduling.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SessionSchedulingLayoutComponent, RouterOutlet],
})
export class SessionSchedulingComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly sessionSchedulingService = inject(SessionSchedulingService);
  private readonly sessionSchedulingStore = inject(SessionSchedulingStore);

  public ngOnInit() {
    this.sessionSchedulingService
      .getSessionPage('test-id')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ data }) => {
        console.log(data);
        this.sessionSchedulingStore.sessionPage.set(data.getSessionPage);
      });

    this.sessionSchedulingService
      .getAvailableDateTimes('test-user')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ data }) => {
        console.log(data);
        this.sessionSchedulingStore.availableDateTimes.set(data.getAvailableDateTimes);
      });
  }
}

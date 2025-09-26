import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePickerComponent } from '../../../../shared';

@Component({
  selector: 'session-scheduling-body-main',
  templateUrl: './session-scheduling-body-main.component.html',
  styleUrl: './session-scheduling-body-main.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePickerComponent],
})
export class SessionSchedulingBodyMainComponent {
  public readonly availableDates = input<string[]>([]);
  public readonly timeZone = input<string>();
  public readonly modelDate = input.required<Date | null>();
  public readonly selectDate = output<Date>();
}

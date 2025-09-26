import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  Injector,
  input,
  output,
  runInInjectionContext,
  signal,
} from '@angular/core';

@Component({
  selector: 'date-picker',
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class DatePickerComponent {
  private readonly injector = inject(Injector);

  public availableDates = input<string[]>([]);
  public modelDate = input<Date | null>(null);
  public modelDateChange = output<Date>();

  protected today = new Date();

  protected activeMonth = signal<Date>(this.today);
  protected weeks: (Date | null)[][] = [];

  public ngOnInit(): void {
    runInInjectionContext(this.injector, () => {
      effect(() => {
        this.generateCalendar();
      });
    });
  }

  protected get monthLabel(): string {
    const date = this.activeMonth();
    return date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  }

  protected prevMonth(): void {
    const date = this.activeMonth();
    const newDate = new Date(date.getFullYear(), date.getMonth() - 1, 1);
    this.activeMonth.set(newDate);
  }

  protected nextMonth(): void {
    const date = this.activeMonth();
    const newDate = new Date(date.getFullYear(), date.getMonth() + 1, 1);
    this.activeMonth.set(newDate);
  }

  protected generateCalendar(): void {
    const baseDate = this.activeMonth();

    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const weeks: (Date | null)[][] = [];
    let currentWeek: (Date | null)[] = [];

    for (let i = 0; i < firstDay.getDay(); i++) {
      currentWeek.push(null);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
      currentWeek.push(new Date(year, month, day));
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      weeks.push(currentWeek);
    }

    this.weeks = weeks;
  }

  protected isAvailable(day: Date | null): boolean {
    if (!day) return false;
    const key = day.toISOString().split('T')[0];
    if (this.availableDates().length) {
      return this.availableDates().includes(key);
    }
    return false;
  }

  protected selectDay(day: Date | null): void {
    if (!day) return;
    this.modelDateChange.emit(day);
    this.activeMonth.set(new Date(day.getFullYear(), day.getMonth(), 1));
  }
}

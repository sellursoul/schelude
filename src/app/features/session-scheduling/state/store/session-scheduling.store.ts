import { Injectable, signal, WritableSignal } from '@angular/core';

import { DateAvailability, SessionPage } from '../../common';

@Injectable({
  providedIn: 'root',
})
export class SessionSchedulingStore {
  public readonly sessionPage: WritableSignal<SessionPage | undefined> = signal(undefined);
  public readonly availableDateTimes: WritableSignal<DateAvailability[]> = signal([]);
}

import { ChangeDetectionStrategy, Component, computed, inject, Input } from '@angular/core';
import { SessionSchedulingStore } from '../../state';

@Component({
  selector: 'session-scheduled',
  templateUrl: './session-scheduled.component.html',
  styleUrl: './session-scheduled.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class SessionScheduledPage {
  private readonly sessionSchedulingStore = inject(SessionSchedulingStore);
  protected readonly sessionInformation = computed(() => this.sessionSchedulingStore.sessionPage());

  @Input() 
  public ctaText = 'Join Vibly';
  @Input() 
  public ctaLink = 'https://vibly.io';
 }

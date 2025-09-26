import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SessionPage } from '../../common';

@Component({
  selector: 'session-scheduling-body-sidebar',
  templateUrl: './session-scheduling-body-sidebar.component.html',
  styleUrl: './session-scheduling-body-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class SessionSchedulingBodySidebarComponent {
  public sessionInformation = input<SessionPage>();
}

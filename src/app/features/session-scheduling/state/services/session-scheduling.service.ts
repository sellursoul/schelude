import { inject, Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { DateAvailability, SessionPage } from '../../common';

@Injectable({ providedIn: 'root' })
export class SessionSchedulingService {
  private readonly apollo = inject(Apollo);

  public getSessionPage(id: string) {
    return this.apollo.query<{ getSessionPage: SessionPage }>({
      query: gql`
        query {
          getSessionPage(id: "${id}") {
            date time duration
            host { firstName lastName photo profession }
            user { firstName lastName email timeZone }
            service { title }
          }
        }
      `,
    });
  }

  public getAvailableDateTimes(userId: string) {
    return this.apollo.query<{ getAvailableDateTimes: DateAvailability[] }>({
      query: gql`
        query {
          getAvailableDateTimes(userId: "${userId}") {
            date
            times { start end }
          }
        }
      `,
    });
  }
}

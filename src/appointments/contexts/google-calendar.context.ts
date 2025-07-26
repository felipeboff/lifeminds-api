import { calendar, calendar_v3 } from '@googleapis/calendar';

export class GoogleCalendarContext {
  private calendarApi: calendar_v3.Calendar;

  constructor(private readonly accessToken: string) {
    this.calendarApi = calendar({
      version: 'v3',
      auth: accessToken,
    });
  }

  async getEvents(
    calendarId: string = 'primary',
    options?: {
      timeMin?: string;
      timeMax?: string;
      maxResults?: number;
    },
  ) {
    try {
      const response = await this.calendarApi.events.list({
        calendarId,
        timeMin: options?.timeMin || new Date().toISOString(),
        timeMax: options?.timeMax,
        maxResults: options?.maxResults || 10,
        singleEvents: true,
        orderBy: 'startTime',
      });

      return response.data.items;
    } catch (error) {
      throw new Error(`Failed to fetch calendar events: ${error}`);
    }
  }
}

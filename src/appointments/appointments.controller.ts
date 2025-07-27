import { Controller, Get } from '@nestjs/common';
import { Session, UserSession } from '@thallesp/nestjs-better-auth';
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Get()
  testCalendar(@Session() session: UserSession) {
    return this.appointmentsService.getGoogleCalendarTest(session.user.id);
  }
}

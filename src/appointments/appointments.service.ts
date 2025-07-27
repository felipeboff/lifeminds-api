import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { GoogleCalendarContext } from './contexts/google-calendar.context';

@Injectable()
export class AppointmentsService {
  constructor(private readonly usersService: UsersService) {}

  public async getGoogleCalendarTest(userId: string) {
    const googleAccount = await this.usersService.getAccountsByUserId(
      userId,
      'google',
    );

    if (!googleAccount) {
      throw new BadRequestException('No google account linked to this user');
    }

    const { accessToken } = googleAccount;
    if (!accessToken) {
      throw new BadRequestException("Google account doesn't have access token");
    }

    const context = new GoogleCalendarContext(accessToken);

    return context.getEvents();
  }
}

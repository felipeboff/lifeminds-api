import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Put,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto, UpdateUserSchema } from './dto/update-user.dto';
import { Session, UserSession } from '@thallesp/nestjs-better-auth';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getProfile(@Session() session: UserSession) {
    return session.user;
  }

  @Put(':id')
  updateUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: UpdateUserDto,
    @Session() session: UserSession,
  ) {
    const userParsed = UpdateUserSchema.safeParse(body);
    if (!userParsed.success) {
      throw new HttpException(
        userParsed.error.errors.map((err) => err.message).join(', '),
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.usersService.update(id, userParsed.data, session);
  }

  @Delete(':id')
  deleteUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Session() session: UserSession,
  ) {
    return this.usersService.delete(id, session);
  }
}

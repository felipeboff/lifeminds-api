import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Put,
  Req,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { isUUID } from 'class-validator';
import { UpdateUserDto, UpdateUserSchema } from './dto/update-user.dto';
import { UserSession } from '@thallesp/nestjs-better-auth';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findMany() {
    return this.usersService.findMany();
  }

  @Get('me')
  getProfile(@Req() request: UserSession) {
    return request.user;
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException('invalid user id format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.findById(id);
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    const userParsed = UpdateUserSchema.safeParse(body);
    if (!userParsed.success) {
      throw new HttpException(
        userParsed.error.errors.map((err) => err.message).join(', '),
        HttpStatus.BAD_REQUEST,
      );
    }
    if (!isUUID(id)) {
      throw new HttpException('invalid user id format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException('invalid user id format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.delete(id);
  }
}

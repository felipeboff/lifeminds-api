import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { isUUID } from 'class-validator';
import { CreateUserDto, CreateUserSchema } from './dto/create-user.dto';
import { UpdateUserDto, UpdateUserSchema } from './dto/update-user.dto';
import { AuthGuard, UserSession } from '@thallesp/nestjs-better-auth';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() body: CreateUserDto) {
    const userParsed = CreateUserSchema.safeParse(body);
    if (!userParsed.success) {
      throw new BadRequestException(
        userParsed.error.errors.map((err) => err.message).join(', '),
      );
    }
    return this.usersService.create(body);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  getProfile(@Req() request: UserSession) {
    return request.user;
  }

  @Get(':userId')
  @UseGuards(AuthGuard)
  findById(@Param('userId') userId: string) {
    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.findById(userId);
  }

  @Put(':userId')
  updateUser(@Param('userId') userId: string, @Body() body: UpdateUserDto) {
    const userParsed = UpdateUserSchema.safeParse(body);
    if (!userParsed.success) {
      throw new HttpException(
        userParsed.error.errors.map((err) => err.message).join(', '),
        HttpStatus.BAD_REQUEST,
      );
    }
    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.update(userId, body);
  }

  @Delete(':userId')
  deleteUser(@Param('userId') userId: string) {
    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.delete(userId);
  }
}

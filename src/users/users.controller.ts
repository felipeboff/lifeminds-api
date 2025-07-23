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
    return this.usersService.create(userParsed.data);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  getProfile(@Req() request: UserSession) {
    return request.user;
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  findById(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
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
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.delete(id);
  }
}

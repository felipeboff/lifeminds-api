import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
  UsePipes,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { isUUID } from 'class-validator';
import { CreateUserDto, CreateUserSchema } from './dto/create-user.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import { UpdateUserDto, UpdateUserSchema } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  @UsePipes(new ZodValidationPipe(CreateUserSchema))
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Get(':userId')
  findById(@Param('userId') userId: string) {
    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.findById(userId);
  }

  @Put(':userId')
  @UsePipes(new ZodValidationPipe(UpdateUserSchema))
  updateUser(@Param('userId') userId: string, @Body() body: UpdateUserDto) {
    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    return this.usersService.update(userId, body);
  }
}

import {
  Body,
  Controller,
  Get,
  Headers,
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
  // @UsePipes(new ZodValidationPipe(UpdateUserSchema))
  updateUser(
    @Param('userId') userId: string,
    @Body() body: UpdateUserDto,
    @Headers() headers,
  ) {
    console.log('headers:\n', JSON.stringify(headers, null, 2));
    console.log('body:\n', JSON.stringify(body, null, 2));

    if (!isUUID(userId)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }
    const user = this.usersService.update(userId, body);
    console.log('user:\n', JSON.stringify(user, null, 2));
    return user;
  }
}

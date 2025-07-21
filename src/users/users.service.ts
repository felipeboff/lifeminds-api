import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'better-auth/*';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly userRepo: UsersRepository) {}

  async findById(userId: string): Promise<User> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return user;
  }

  findAll(): Promise<User[]> {
    return this.userRepo.findMany();
  }

  async create(data: CreateUserDto): Promise<User> {
    const exists = await this.userRepo.findByEmail(data.email);
    if (exists) {
      throw new BadRequestException('User with this email already exists');
    }

    const user: CreateUserDto = {
      ...data,
      password: bcrypt.hashSync(data.password, 10),
      id: crypto.randomUUID(),
    };

    return this.userRepo.create(user);
  }

  async update(userId: string, data: UpdateUserDto): Promise<User> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return this.userRepo.update(userId, data);
  }

  async delete(userId: string): Promise<void> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    await this.userRepo.delete(userId);
  }
}

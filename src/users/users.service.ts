import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'better-auth/*';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  async findById(userId: string): Promise<User> {
    const user = await this.usersRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return user;
  }

  findAll(): Promise<User[]> {
    return this.usersRepo.findMany();
  }

  async create(data: CreateUserDto): Promise<User> {
    const userExists = await this.usersRepo.findByEmail(data.email);
    if (userExists) {
      throw new BadRequestException('User with this email already exists');
    }

    const user: CreateUserDto & { id: string } = {
      ...data,
      password: bcrypt.hashSync(data.password, 10),
      id: crypto.randomUUID(),
    };

    return this.usersRepo.create(user);
  }

  async update(userId: string, data: UpdateUserDto): Promise<User> {
    const user = await this.usersRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return this.usersRepo.update(userId, data);
  }

  async delete(userId: string): Promise<void> {
    const user = await this.usersRepo.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    await this.usersRepo.delete(userId);
  }
}

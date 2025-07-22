import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'better-auth/*';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto';
import { Account } from 'src/auth/entities/account.entity';
import { CreateAccountDto } from './dto/create-account.dto';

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

  async create(data: CreateUserDto): Promise<{ user: User; account: Account }> {
    const userExists = await this.usersRepo.findByEmail(data.email);
    if (userExists) {
      throw new BadRequestException('User with this email already exists');
    }

    const user: CreateUserDto & { id: string } = {
      ...data,
      id: crypto.randomUUID(),
    };

    const newUser = await this.usersRepo.create(user);

    const account: CreateAccountDto & { id: string } = {
      id: crypto.randomUUID(),
      accountId: newUser.id,
      userId: newUser.id,
      providerId: 'credential',
      password: bcrypt.hashSync(data.password, 10),
    };
    const newAccount = await this.usersRepo.createAccount(account);

    return {
      user: newUser,
      account: newAccount,
    };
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

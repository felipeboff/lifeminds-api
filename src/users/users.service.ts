import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'better-auth/*';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto';
import { Account } from 'src/users/entities/account.entity';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  async findById(id: string): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) {
      throw new BadRequestException('user not found');
    }
    return user;
  }

  findMany(): Promise<User[]> {
    return this.usersRepo.findMany();
  }

  async create(data: CreateUserDto): Promise<{ user: User; account: Account }> {
    const userExists = await this.usersRepo.findByEmail(data.email);
    if (userExists) {
      throw new BadRequestException('user with this email already exists');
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

  async update(id: string, data: UpdateUserDto): Promise<User> {
    const user = await this.usersRepo.findById(id);
    if (!user) {
      throw new BadRequestException('user not found');
    }
    return this.usersRepo.update(id, data);
  }

  async delete(id: string): Promise<void> {
    const user = await this.usersRepo.findById(id);
    if (!user) {
      throw new BadRequestException('user not found');
    }
    await this.usersRepo.delete(id);
  }
}

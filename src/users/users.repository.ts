import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Account } from 'src/auth/entities/account.entity';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Account)
    private accountsRepository: Repository<Account>,
  ) {}

  async findById(userId: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { id: userId },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { email },
    });
  }

  async findMany(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async create(data: CreateUserDto): Promise<User> {
    return await this.usersRepository.save(data);
  }

  async update(userId: string, data: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(userId, data);
    return (await this.findById(userId)) as User;
  }

  async delete(userId: string): Promise<void> {
    await this.usersRepository.delete(userId);
  }

  async createAccount(data: CreateAccountDto): Promise<Account> {
    return await this.accountsRepository.save(data);
  }
}

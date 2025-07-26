import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Account } from 'src/users/entities/account.entity';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Account)
    private accountsRepository: Repository<Account>,
  ) {}

  async findById(id: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { id: id },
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

  async update(id: string, data: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, data);
    const userUpdated = await this.findById(id);
    if (!userUpdated) {
      throw new BadRequestException('Error updating user');
    }
    return userUpdated;
  }

  async delete(id: string): Promise<void> {
    await this.usersRepository.delete(id);
  }

  async createAccount(data: CreateAccountDto): Promise<Account> {
    return await this.accountsRepository.save(data);
  }
}

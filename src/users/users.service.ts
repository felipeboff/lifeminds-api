import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'better-auth/*';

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
    return this.userRepo.create(data);
  }
}

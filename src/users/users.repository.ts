import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';
import { Account, AccountProviderId } from 'src/users/entities/account.entity';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Account)
    private accountsRepository: Repository<Account>,
  ) {}

  public async findById(id: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { id: id },
    });
  }

  public async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { email },
    });
  }

  public async findAccountsByUserId(userId: string, type: AccountProviderId) {
    return await this.accountsRepository.findOne({
      where: {
        userId,
        providerId: type,
      },
    });
  }

  public async update(id: string, data: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, data);
    const userUpdated = await this.findById(id);

    if (!userUpdated) {
      throw new BadRequestException('Error updating user');
    }

    return userUpdated;
  }

  public async delete(id: string): Promise<void> {
    await this.usersRepository.delete(id);
  }
}

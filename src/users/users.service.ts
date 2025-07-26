import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from 'better-auth/*';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserSession } from '@thallesp/nestjs-better-auth';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepo: UsersRepository) {}

  async update(
    id: string,
    data: UpdateUserDto,
    { session }: UserSession,
  ): Promise<User> {
    if (session.userId !== id) {
      throw new BadRequestException('userId does not match');
    }

    const user = await this.usersRepo.findById(id);
    if (!user) {
      throw new BadRequestException('user not found');
    }

    if (data.email) {
      const userEmail = await this.usersRepo.findByEmail(data.email);
      if (userEmail && userEmail.id !== id) {
        throw new BadRequestException('email already exists');
      }
    }

    return this.usersRepo.update(id, data);
  }

  async delete(id: string, { session }: UserSession): Promise<void> {
    if (session.userId !== id) {
      throw new BadRequestException('userId does not match');
    }

    const user = await this.usersRepo.findById(id);
    if (!user) {
      throw new BadRequestException('user not found');
    }

    await this.usersRepo.delete(id);
  }
}

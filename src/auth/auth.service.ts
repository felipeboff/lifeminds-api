import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { compare } from 'bcryptjs';
import type { User } from '@prisma/client';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './auth.controller';

type ResponseUser = Omit<User, 'password'>;

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private usersService: UsersService,
  ) {}

  async login(email: string, password: string): Promise<ResponseUser> {
    const user = await this.prisma.user.findUnique({
      where: { email: email },
    });

    if (!user || !(await compare(password, user.password)))
      throw new UnauthorizedException('Email ou senha está incorreto!');

    const { password: _, ...filteredUserData } = user;

    return filteredUserData;
  }

  async userExists(email: string) {
    return await this.usersService.findOneByEmail(email);
  }

  async createUser(registerDto: RegisterDto) {
    const user = await this.usersService.create(registerDto);
  }
}

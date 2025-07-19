import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { hash } from 'bcryptjs';
import { PrismaService } from '../prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id: id },
    });
  }

  async findOneByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email: email },
    });
  }

  async findAll() {
    return this.prisma.user.findMany();
  }

  async create({ name, email, password, role }: CreateUserDto) {
    const exists = await this.findOneByEmail(email);
    if (exists) {
      throw new BadRequestException('Usuário já existe!');
    }
    return this.prisma.user.create({
      data: {
        name,
        email,
        password: await hash(password, 10),
        role,
      },
    });
  }

}

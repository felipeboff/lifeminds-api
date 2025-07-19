import { BadRequestException, Injectable } from '@nestjs/common';
import { hash } from 'bcryptjs';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly repo: UsersRepository) {}

  async findOne(id: string) {
    return this.repo.findUnique({ id });
  }

  async findOneByEmail(email: string) {
    return this.repo.findUnique({ email });
  }

  async findAll() {
    return this.repo.findMany();
  }

  async create({ name, email, password, role }: CreateUserDto) {
    // const exists = await this.findOneByEmail(email);
    // if (exists) {
    //   throw new BadRequestException('Usuário já existe!');
    // }
    // return this.repo.create({
    //   name,
    //   email,
    //   password: await hash(password, 10),
    //   role,
    // });
  }
}

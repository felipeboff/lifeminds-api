import type { User } from '@prisma/client';

import { compare } from 'bcryptjs';
import { Injectable, UnauthorizedException } from '@nestjs/common';

import { PrismaService } from './prisma.service';

type ResponseUser = Omit<User, 'password'>;

@Injectable()
export class AppService {

}

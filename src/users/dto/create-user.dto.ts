import { Role, User } from '@prisma/client';

export interface CreateUserDto extends Partial<User> {
  name: string;
  email: string;
  password: string;
  role: Role;
}
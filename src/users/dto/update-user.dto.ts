import { CreateUserDto, UserRole } from './create-user.dto';

export interface UpdateUserDto extends Partial<CreateUserDto> {
  id: string;
  name?: string;
  email?: string;
  emailVerified?: boolean;
  password?: string;
  image?: string;
  role?: UserRole;
}


export interface CreateUserDto extends Partial<any> {
  name: string;
  email: string;
  password: string;
  // role: Role;
}
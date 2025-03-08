import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

enum Roles {
  ADMIN = 'ADMIN',
  PATIENT = 'PATIENT',
  SHRINK = 'SHRINK',
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
  role: Roles;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/login')
  async login(
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authService.login(email, password);
  }

  @Post('/register')
  async register(@Body() registerDto: RegisterDto) {
    const user = await this.authService.userExists(registerDto.email);
    if (user) {
      throw new BadRequestException('Usuário já existe!');
    }
    return await this.authService.createUser(registerDto);
  }

}

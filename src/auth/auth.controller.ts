import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from '../common/guards/local-auth.guard';
import type { User } from '@prisma/client';
import { RefreshSessionDto } from './dto/refresh-session.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @UseGuards(LocalAuthGuard)
  signIn(@Req() { user }: { user: User }) {
    return this.auth.createSession(user);
  }

  @HttpCode(HttpStatus.OK)
  @Post('refresh-token')
  @UsePipes(ValidationPipe)
  async refreshToken(@Body() refreshSessionDto: RefreshSessionDto) {
    console.log(refreshSessionDto.refreshToken);
    return await this.auth.refreshSession(refreshSessionDto);
  }
}

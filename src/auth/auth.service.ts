import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { compareSync } from 'bcryptjs';
import { UsersService } from '../users/users.service';
import * as dayjs from 'dayjs';
import { JwtService } from '@nestjs/jwt';
import { RefreshSessionDto } from './dto/refresh-session.dto';
import * as cuid from 'cuid';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    // const user = await this.users.findOneByEmail(email);

    // if (!user) throw new UnauthorizedException('Credenciais inválidas!');

    // if (!compareSync(password, user.password))
    //   throw new UnauthorizedException('Credenciais inválidas!');

    return null;
  }

  async validateSession(tokenId: string) {
    // const session = await this.prisma.session.findUnique({
    //   where: {
    //     id: tokenId,
    //   },
    // });
    // if (!session) throw new UnauthorizedException('Token inválido!');
  }

  async createSession(user: any) {
    // const exists = (
    //   await this.prisma.session.findMany({
    //     take: 1,
    //     where: {
    //       userId: user.id,
    //     },
    //     orderBy: {
    //       expires: 'desc',
    //     },
    //   })
    // )[0];
    //
    // // Se já tem 'token', e a sessão é válida, tenta reaproveitar
    // if (exists && dayjs().isBefore(exists.expires)) {
    //   const { exp: expJwt } = jwt.decode(exists.sessionToken) as {
    //     exp: number;
    //   };
    //
    //   // Se o JWT ainda está válido, retorna ele
    //   if (dayjs().isBefore(dayjs(new Date(expJwt * 1000))))
    //     return { access_token: exists.sessionToken, refresh_token: exists.id };
    //
    //   // Senão, gera um novo JWT e atualiza o BD.
    //   const { sessionToken: access_token } = await this.prisma.session.update({
    //     where: {
    //       id: exists.id,
    //     },
    //     data: {
    //       sessionToken: this.jwt.sign({
    //         role: user.role,
    //         sub: user.id,
    //         jti: exists.id,
    //       }),
    //     },
    //   });
    //
    //   // E então retorna o 'token' gerado
    //   return { access_token, refresh_token: exists.id };
    // }
    //
    // // Se não tem sessão válida, gera uma nova
    // const payload = { role: user.role, sub: user.id, jti: cuid() };
    // const access_token = this.jwt.sign(payload);
    // const { exp: expJwt, iat: iatJwt } = jwt.decode(access_token) as {
    //   exp: number;
    //   iat: number;
    // };
    // const newSession = await this.prisma.session.create({
    //   data: {
    //     id: payload.jti,
    //     // também subtrai o tempo total do JWT
    //     expires: dayjs(new Date(expJwt * 1000))
    //       .add(1, 'minute')
    //       .subtract(expJwt - iatJwt, 'seconds')
    //       .toISOString(),
    //     sessionToken: access_token,
    //     user: {
    //       connect: {
    //         id: user.id,
    //       },
    //     },
    //   },
    //   select: {
    //     id: true,
    //     expires: true,
    //   },
    // });
    // return { access_token, refresh_token: newSession.id };
  }

  async refreshSession(dto: RefreshSessionDto) {
    // const token = await this.prisma.session.findUnique({
    //   where: {
    //     id: dto.refreshToken,
    //   },
    //   include: {
    //     user: true,
    //   },
    // });
    // if (!token)
    //   throw new NotFoundException('Token de atualização não encontrado!');
    // const refreshTokenExpired = dayjs().isAfter(token.expires);
    // if (refreshTokenExpired) {
    //   await this.prisma.session.delete({
    //     where: {
    //       id: dto.refreshToken,
    //     },
    //   });
    //
    //   throw new BadRequestException('Token de atualização expirado!');
    // }
    // const { access_token, refresh_token } = await this.createSession(
    //   token.user,
    // );
    // return { access_token, refresh_token };
  }
}

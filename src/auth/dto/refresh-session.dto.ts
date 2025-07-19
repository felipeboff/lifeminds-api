import { IsNotEmpty } from 'class-validator';

export class RefreshSessionDto {
  @IsNotEmpty({
    message: 'Token de atualização deve ser informado',
  })
  refreshToken!: string;
}

import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ProfessionalsService } from './professional.service';
import {
  UpdateProfessionalDto,
  UpdateProfessionalSchema,
} from './dto/update-professional.dto';
import {
  CreateProfessionalDto,
  CreateProfessionalSchema,
} from './dto/create-professional.dto';
import { Public, Session, UserSession } from '@thallesp/nestjs-better-auth';

@Controller('professionals')
export class ProfessionalsController {
  constructor(private readonly professionalsService: ProfessionalsService) {}

  @Get()
  @Public()
  findMany() {
    return this.professionalsService.findMany();
  }

  @Get('/user/:userId')
  findByUserId(
    @Param('userId', new ParseUUIDPipe()) id: string,
    @Session() session: UserSession,
  ) {
    return this.professionalsService.findByUserId(id, session);
  }

  @Get(':id')
  findById(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Session() session: UserSession,
  ) {
    return this.professionalsService.findById(id, session);
  }

  @Post()
  create(@Body() body: CreateProfessionalDto, @Session() session: UserSession) {
    const professionalParsed = CreateProfessionalSchema.safeParse(body);
    if (!professionalParsed.success) {
      throw new BadRequestException(
        professionalParsed.error.errors.map((err) => err.message).join(', '),
      );
    }

    return this.professionalsService.create(professionalParsed.data, session);
  }

  @Put(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: UpdateProfessionalDto,
    @Session() session: UserSession,
  ) {
    const professionalParsed = UpdateProfessionalSchema.safeParse(body);
    if (!professionalParsed.success) {
      throw new BadRequestException(
        professionalParsed.error.errors.map((err) => err.message).join(', '),
      );
    }

    return this.professionalsService.update(
      id,
      professionalParsed.data,
      session,
    );
  }
}

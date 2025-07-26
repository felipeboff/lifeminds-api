import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { PatientsService } from './patients.service';
import {
  CreatePatientDto,
  CreatePatientSchema,
} from './dto/create-patient.dto';
import {
  UpdatePatientDto,
  UpdatePatientSchema,
} from './dto/update-patient.dto';
import { Public, Session, UserSession } from '@thallesp/nestjs-better-auth';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  findMany(@Session() session: UserSession) {
    return this.patientsService.findMany(session);
  }

  @Get(':id')
  @Public()
  findById(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Session() session: UserSession,
  ) {
    return this.patientsService.findById(id, session);
  }

  @Put(':id')
  updateUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: UpdatePatientDto,
    @Session() session: UserSession,
  ) {
    const userParsed = UpdatePatientSchema.safeParse(body);
    if (!userParsed.success) {
      throw new HttpException(
        userParsed.error.errors.map((err) => err.message).join(', '),
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.patientsService.update(id, userParsed.data, session);
  }

  @Post()
  create(@Body() body: CreatePatientDto, @Session() session: UserSession) {
    const patientParsed = CreatePatientSchema.safeParse(body);
    console.log(patientParsed.error);
    if (!patientParsed.success) {
      throw new BadRequestException(
        patientParsed.error.errors.map((err) => err.message).join(', '),
      );
    }

    return this.patientsService.create(patientParsed.data, session);
  }

  @Delete(':id')
  deleteUser(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Session() session: UserSession,
  ) {
    return this.patientsService.delete(id, session);
  }
}

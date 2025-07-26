import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { PatientsService } from './patients.service';
import { isUUID } from 'class-validator';
import {
  CreatePatientDto,
  CreatePatientSchema,
} from './dto/create-patient.dto';
import {
  UpdatePatientDto,
  UpdatePatientSchema,
} from './dto/update-patient.dto';
import { Session, UserSession } from '@thallesp/nestjs-better-auth';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  findMany(@Session() session: UserSession) {
    console.log(session);
    return this.patientsService.findMany();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException(
        'invalid patient id format',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.patientsService.findById(id);
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: UpdatePatientDto) {
    const userParsed = UpdatePatientSchema.safeParse(body);
    if (!userParsed.success) {
      throw new HttpException(
        userParsed.error.errors.map((err) => err.message).join(', '),
        HttpStatus.BAD_REQUEST,
      );
    }
    if (!isUUID(id)) {
      throw new HttpException(
        'invalid patient id format',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.patientsService.update(id, body);
  }

  @Post()
  create(@Body() body: CreatePatientDto) {
    const patientParsed = CreatePatientSchema.safeParse(body);
    console.log(patientParsed.error);
    if (!patientParsed.success) {
      throw new BadRequestException(
        patientParsed.error.errors.map((err) => err.message).join(', '),
      );
    }
    return this.patientsService.create(patientParsed.data);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    if (!isUUID(id)) {
      throw new HttpException(
        'invalid patient id format',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.patientsService.delete(id);
  }
}

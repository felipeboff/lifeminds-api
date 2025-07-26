import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity';
import { PatientsController } from './patients.controller';
import { PatientsService } from './patients.service';
import { PatientsRepository } from './patients.repository';
import { ProfessionalsModule } from 'src/professionals/professional.module';

@Module({
  imports: [TypeOrmModule.forFeature([Patient]), ProfessionalsModule],
  controllers: [PatientsController],
  providers: [PatientsService, PatientsRepository],
  exports: [PatientsService, TypeOrmModule],
})
export class PatientsModule {}

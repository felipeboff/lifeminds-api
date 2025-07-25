import { ProfessionalsRepository } from './../professionals/professional.repository';
import { BadRequestException, Injectable } from '@nestjs/common';
import { PatientsRepository } from './patients.repository';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    private readonly patientsRepo: PatientsRepository,
    private readonly ProfessionalsRepo: ProfessionalsRepository,
  ) {}

  async findById(id: string): Promise<Patient> {
    const patient = await this.patientsRepo.findById(id);
    if (!patient) {
      throw new BadRequestException('patient not found');
    }
    return patient;
  }

  findMany(): Promise<Patient[]> {
    return this.patientsRepo.findMany();
  }

  async create(data: CreatePatientDto): Promise<Patient> {
    const professional = await this.ProfessionalsRepo.findById(
      data.professionalId,
    );
    if (!professional) {
      throw new BadRequestException('professional not found');
    }

    const patient: CreatePatientDto & { id: string } = {
      ...data,
      id: crypto.randomUUID(),
    };

    return await this.patientsRepo.create(patient);
  }

  async update(id: string, data: UpdatePatientDto): Promise<Patient> {
    const patientExists = await this.patientsRepo.findById(id);
    if (!patientExists) {
      throw new BadRequestException('patient not exists');
    }

    if (data.professionalId !== patientExists.professionalId) {
      throw new BadRequestException('patient professionalId cannot be changed');
    }

    return await this.patientsRepo.update(id, data);
  }

  async delete(id: string): Promise<void> {
    const patientExists = await this.patientsRepo.findById(id);
    if (!patientExists) {
      throw new BadRequestException('patient not found');
    }
    await this.patientsRepo.delete(id);
  }
}

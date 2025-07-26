import { ProfessionalsService } from './../professionals/professional.service';
import { ProfessionalsRepository } from './../professionals/professional.repository';
import { BadRequestException, Injectable } from '@nestjs/common';
import { PatientsRepository } from './patients.repository';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { UserSession } from '@thallesp/nestjs-better-auth';
import { Professional } from 'src/professionals/entities/professional.entity';

@Injectable()
export class PatientsService {
  constructor(
    private readonly patientsRepo: PatientsRepository,
    private readonly professionalsRepo: ProfessionalsRepository,
    private readonly professionalsService: ProfessionalsService,
  ) {}

  private async getProfessional({
    session,
  }: UserSession): Promise<Professional> {
    const professional = await this.professionalsRepo.findByUserId(
      session.userId,
    );
    if (!professional) {
      throw new BadRequestException('professional not found');
    }
    return professional;
  }

  async findById(id: string, session: UserSession): Promise<Patient> {
    const professional = await this.getProfessional(session);
    const patient = await this.patientsRepo.findById(id, professional.id);
    if (!patient) {
      throw new BadRequestException('patient not found');
    }

    return patient;
  }

  async findMany(session: UserSession): Promise<Patient[]> {
    const professional = await this.getProfessional(session);
    return await this.patientsRepo.findMany(professional.id);
  }

  async create(data: CreatePatientDto, session: UserSession): Promise<Patient> {
    const professional = await this.getProfessional(session);
    if (data.professionalId !== professional.id) {
      throw new BadRequestException(
        'you cannot create a patient for another professional',
      );
    }

    const patient: CreatePatientDto & { id: string } = {
      ...data,
      id: crypto.randomUUID(),
    };

    return await this.patientsRepo.create(patient);
  }

  async update(
    id: string,
    data: UpdatePatientDto,
    session: UserSession,
  ): Promise<Patient> {
    const patientExists = await this.findById(id, session);
    if (data.professionalId !== patientExists.professionalId) {
      throw new BadRequestException('patient professionalId cannot be changed');
    }

    await this.patientsRepo.update(id, data);

    const patientUpdated = await this.patientsRepo.findById(
      id,
      data.professionalId,
    );
    if (!patientUpdated) {
      throw new BadRequestException('patient not found');
    }

    return patientUpdated;
  }

  async delete(id: string, session: UserSession): Promise<void> {
    await this.findById(id, session);
    await this.patientsRepo.delete(id);
  }
}

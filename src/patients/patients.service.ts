import { ProfessionalsService } from './../professionals/professional.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { PatientsRepository } from './patients.repository';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { UserSession } from '@thallesp/nestjs-better-auth';

@Injectable()
export class PatientsService {
  constructor(
    private readonly patientsRepo: PatientsRepository,
    private readonly professionalsService: ProfessionalsService,
  ) {}

  public async findById(id: string, session: UserSession): Promise<Patient> {
    const professional = await this.professionalsService.findByUserId(
      session.session.userId,
      session,
    );

    const patient = await this.patientsRepo.findById(id, professional.id);

    if (!patient) {
      throw new BadRequestException('patient not found');
    }

    return patient;
  }

  public async findMany(session: UserSession): Promise<Patient[]> {
    const professional = await this.professionalsService.findByUserId(
      session.session.userId,
      session,
    );

    return await this.patientsRepo.findMany(professional.id);
  }

  public async create(
    data: CreatePatientDto,
    session: UserSession,
  ): Promise<Patient> {
    const professional = await this.professionalsService.findByUserId(
      session.session.userId,
      session,
    );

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

  public async update(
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

  public async delete(id: string, session: UserSession): Promise<void> {
    await this.findById(id, session);
    await this.patientsRepo.delete(id);
  }
}

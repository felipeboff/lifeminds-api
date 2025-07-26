import { Patient } from 'src/patients/entities/patient.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsRepository {
  constructor(
    @InjectRepository(Patient)
    private patientRepository: Repository<Patient>,
  ) {}

  public async findById(
    id: string,
    professionalId: string,
  ): Promise<Patient | null> {
    return await this.patientRepository.findOne({
      where: { id: id, professional: { id: professionalId } },
      relations: ['professional'],
    });
  }

  public async findMany(professionalId: string): Promise<Patient[]> {
    return this.patientRepository.find({
      where: { professional: { id: professionalId } },
      relations: ['professional'],
    });
  }

  public async create(data: CreatePatientDto): Promise<Patient> {
    return await this.patientRepository.save(data);
  }

  public async update(id: string, data: UpdatePatientDto): Promise<void> {
    await this.patientRepository.update(id, data);
  }

  public async delete(id: string): Promise<void> {
    await this.patientRepository.delete(id);
  }
}

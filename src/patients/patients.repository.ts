import { Patient } from 'src/patients/entities/patient.entity';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdateProfessionalDto } from 'src/professionals/dto/update-professional.dto';

@Injectable()
export class PatientsRepository {
  constructor(
    @InjectRepository(Patient)
    private patientRepository: Repository<Patient>,
  ) {}

  async findById(id: string): Promise<Patient | null> {
    return await this.patientRepository.findOne({
      where: { id: id },
    });
  }

  findMany(): Promise<Patient[]> {
    return this.patientRepository.find();
  }

  async create(data: CreatePatientDto): Promise<Patient> {
    return await this.patientRepository.save(data);
  }

  async update(id: string, data: UpdateProfessionalDto): Promise<Patient> {
    await this.patientRepository.update(id, data);
    const patientUpdated = await this.findById(id);
    if (!patientUpdated) {
      throw new BadRequestException('Error updating patient');
    }
    return patientUpdated;
  }

  async delete(id: string): Promise<void> {
    await this.patientRepository.delete(id);
  }
}

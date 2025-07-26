import { Injectable } from '@nestjs/common';
import { ProfessionalsRepository } from './professional.repository';
import { Professional } from './entities/professional.entity';
import { UpdateProfessionalDto } from './dto/update-professional.dto';
import { CreateProfessionalDto } from './dto/create-professional.dto';

@Injectable()
export class ProfessionalsService {
  constructor(private readonly professionalsRepo: ProfessionalsRepository) {}

  async findById(professionalId: string): Promise<Professional | null> {
    const professional = await this.professionalsRepo.findById(professionalId);
    if (!professional) {
      throw new Error('professional not found');
    }

    return professional;
  }

  findMany(): Promise<Professional[]> {
    return this.professionalsRepo.findMany();
  }

  async create(data: CreateProfessionalDto): Promise<Professional> {
    const professional: CreateProfessionalDto & { id: string } = {
      ...data,
      id: crypto.randomUUID(),
    };
    return await this.professionalsRepo.create(professional);
  }

  async update(
    professionalId: string,
    data: UpdateProfessionalDto,
  ): Promise<Professional> {
    return await this.professionalsRepo.update(professionalId, data);
  }

  async delete(professionalId: string): Promise<void> {
    return await this.professionalsRepo.delete(professionalId);
  }
}

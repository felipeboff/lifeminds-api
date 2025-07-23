import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Professional } from './entities/professional.entity';
import { Repository } from 'typeorm';
import { CreateProfessionalDto } from './dto/create-professional.dto';
import { UpdateProfessionalDto } from './dto/update-professional.dto';

@Injectable()
export class ProfessionalsRepository {
  constructor(
    @InjectRepository(Professional)
    private professionalsRepository: Repository<Professional>,
  ) {}

  async findById(professionalId: string): Promise<Professional | null> {
    return await this.professionalsRepository.findOne({
      where: { id: professionalId },
    });
  }

  async findMany(): Promise<Professional[]> {
    return await this.professionalsRepository.find();
  }

  async create(data: CreateProfessionalDto): Promise<Professional> {
    return await this.professionalsRepository.save(data);
  }

  async update(
    professionalId: string,
    data: UpdateProfessionalDto,
  ): Promise<Professional> {
    await this.professionalsRepository.update(professionalId, data);
    return (await this.findById(professionalId)) as Professional;
  }

  async delete(professionalId: string): Promise<void> {
    await this.professionalsRepository.delete(professionalId);
  }
}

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

  async findById(id: string): Promise<Professional | null> {
    return await this.professionalsRepository.findOne({
      where: { id },
    });
  }

  async findByUserId(userId: string): Promise<Professional | null> {
    return await this.professionalsRepository.findOne({
      where: { userId },
    });
  }

  async findMany(): Promise<Professional[]> {
    return await this.professionalsRepository.find();
  }

  async create(data: CreateProfessionalDto): Promise<Professional> {
    return await this.professionalsRepository.save(data);
  }

  async update(id: string, data: UpdateProfessionalDto): Promise<Professional> {
    await this.professionalsRepository.update(id, data);
    return (await this.findById(id)) as Professional;
  }

  async delete(id: string): Promise<void> {
    await this.professionalsRepository.delete(id);
  }
}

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

  async findMany(): Promise<Professional[]> {
    return this.professionalsRepository.find();
  }

  async findById(id: string): Promise<Professional | null> {
    return await this.professionalsRepository.findOne({
      where: { id },
    });
  }

  async findByUserId(userId: string): Promise<Professional | null> {
    return this.professionalsRepository.findOne({
      where: {
        user: {
          id: userId,
        },
      },
      relations: ['user'],
    });
  }

  async create(data: CreateProfessionalDto): Promise<Professional> {
    return await this.professionalsRepository.save(data);
  }

  async update(id: string, data: UpdateProfessionalDto): Promise<void> {
    await this.professionalsRepository.update(id, data);
  }
}

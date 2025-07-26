import { Injectable } from '@nestjs/common';
import { ProfessionalsRepository } from './professional.repository';
import { Professional } from './entities/professional.entity';
import { UpdateProfessionalDto } from './dto/update-professional.dto';
import { CreateProfessionalDto } from './dto/create-professional.dto';
import { UserSession } from '@thallesp/nestjs-better-auth';

@Injectable()
export class ProfessionalsService {
  constructor(private readonly professionalsRepo: ProfessionalsRepository) {}

  async findMany(): Promise<Professional[]> {
    return await this.professionalsRepo.findMany();
  }

  async findById(
    professionalId: string,
    { session }: UserSession,
  ): Promise<Professional> {
    const professional = await this.professionalsRepo.findById(professionalId);
    if (!professional || professional.userId !== session.userId) {
      throw new Error('professional not found');
    }

    return professional;
  }

  async findByUserId(
    userId: string,
    { session }: UserSession,
  ): Promise<Professional> {
    if (session.userId !== userId) {
      throw new Error('professional not found');
    }

    const professional = await this.professionalsRepo.findByUserId(userId);
    if (!professional) {
      throw new Error('professional not found');
    }

    return professional;
  }

  async create(
    data: CreateProfessionalDto,
    { session }: UserSession,
  ): Promise<Professional> {
    console.log('session', session);
    if (session.userId !== data.userId) {
      throw new Error('userId does not match');
    }

    const professional: CreateProfessionalDto & { id: string } = {
      ...data,
      id: crypto.randomUUID(),
    };
    return await this.professionalsRepo.create(professional);
  }

  async update(
    professionalId: string,
    data: UpdateProfessionalDto,
    session: UserSession,
  ): Promise<Professional> {
    await this.professionalsRepo.update(professionalId, data);
    return await this.findById(professionalId, session);
  }
}

import { Module } from '@nestjs/common';
import { Professional } from './entities/professional.entity';
import { ProfessionalsService } from './professional.service';
import { ProfessionalsController } from './professional.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfessionalsRepository } from './professional.repository';
import { CreateProfessionalHook } from './hooks/create-professional.hook';

@Module({
  imports: [TypeOrmModule.forFeature([Professional])],
  controllers: [ProfessionalsController],
  providers: [
    CreateProfessionalHook,
    ProfessionalsService,
    ProfessionalsRepository,
  ],
  exports: [ProfessionalsService, TypeOrmModule, ProfessionalsRepository],
})
export class ProfessionalsModule {}

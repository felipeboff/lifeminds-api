import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProfessionalsService } from './professional.service';
import {
  CreateProfessionalDto,
  CreateProfessionalSchema,
} from './dto/create-professional.dto';
import {
  UpdateProfessionalDto,
  UpdateProfessionalSchema,
} from './dto/update-professional.dto';

@Controller('professionals')
export class ProfessionalsController {
  constructor(private readonly professionalsService: ProfessionalsService) {}

  @Get()
  findAll() {
    return this.professionalsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.professionalsService.findById(id);
  }

  @Post()
  create(@Body() body: CreateProfessionalDto) {
    const professionalParsed = CreateProfessionalSchema.safeParse(body);
    if (!professionalParsed.success) {
      throw new BadRequestException(
        professionalParsed.error.errors.map((err) => err.message).join(', '),
      );
    }
    return this.professionalsService.create(professionalParsed.data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: UpdateProfessionalDto) {
    const professionalParsed = UpdateProfessionalSchema.safeParse(body);
    if (!professionalParsed.success) {
      throw new BadRequestException(
        professionalParsed.error.errors.map((err) => err.message).join(', '),
      );
    }
    return this.professionalsService.update(id, professionalParsed.data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.professionalsService.delete(id);
  }
}

import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Put,
} from '@nestjs/common';
import { ProfessionalsService } from './professional.service';
import {
  UpdateProfessionalDto,
  UpdateProfessionalSchema,
} from './dto/update-professional.dto';
import { isUUID } from 'class-validator';

@Controller('professionals')
export class ProfessionalsController {
  constructor(private readonly professionalsService: ProfessionalsService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.professionalsService.findById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: UpdateProfessionalDto) {
    if (!isUUID(id)) {
      throw new HttpException('Invalid user ID format', HttpStatus.BAD_REQUEST);
    }

    const professionalParsed = UpdateProfessionalSchema.safeParse(body);
    if (!professionalParsed.success) {
      throw new BadRequestException(
        professionalParsed.error.errors.map((err) => err.message).join(', '),
      );
    }

    return this.professionalsService.update(id, professionalParsed.data);
  }
}

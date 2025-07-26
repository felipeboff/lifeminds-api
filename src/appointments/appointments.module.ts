import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Appointment } from './entities/appointments.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Appointment])],
  providers: [],
  exports: [],
})
export class AppointmentsModule {}

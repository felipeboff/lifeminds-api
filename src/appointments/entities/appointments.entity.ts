import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('appointment')
export class Appointment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text', nullable: false })
  patientId: string;

  @Column({ type: 'text', nullable: false })
  professionalId: string;

  @Column({ type: 'text', nullable: false })
  startTime: Date;

  @Column({ type: 'text', nullable: false })
  endTime: Date;

  @Column({ type: 'text', nullable: false })
  googleEventId: string;

  @Column({
    type: 'timestamp',
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

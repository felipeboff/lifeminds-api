import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';

@Entity('session')
export class Session {
  @PrimaryGeneratedColumn()
  id: string;

  @Column({ type: 'timestamp', nullable: false })
  expiresAt: Date;

  @Column({ type: 'text', nullable: false, unique: true })
  token: string;

  @Column({ type: 'timestamp', nullable: false })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: false })
  updatedAt: Date;

  @Column({ type: 'text' })
  ipAddress?: string;

  @Column({ type: 'text' })
  userAgent?: string;

  @ManyToOne(() => User)
  @JoinColumn({ referencedColumnName: 'id' })
  userId: string;
}

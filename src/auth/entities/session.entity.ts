import { Column, Entity, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';

import { User } from '../../users/entities/user.entity';

@Entity('session')
export class Session {
  @PrimaryColumn({ type: 'text', nullable: false })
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
  @JoinColumn({ name: 'userId', referencedColumnName: 'id' })
  userId: string;
}

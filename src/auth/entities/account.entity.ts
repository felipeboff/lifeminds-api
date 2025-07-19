import {
  Column,
  Entity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';

@Entity('account')
export class Account {
  @PrimaryColumn({ type: 'text', nullable: false })
  id: string;

  @Column({ type: 'text', nullable: false })
  accountId: string;

  @Column({ type: 'text', nullable: false })
  providerId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId', referencedColumnName: 'id' })
  userId: string;

  @Column({ type: 'text' })
  accessToken?: string;

  @Column({ type: 'text' })
  refreshToken?: string;

  @Column({ type: 'text' })
  idToken?: string;

  @Column({ type: 'timestamp' })
  accessTokenExpiresAt?: Date;

  @Column({ type: 'timestamp' })
  refreshTokenExpiresAt?: Date;

  @Column({ type: 'text' })
  scope?: string;

  @Column({ type: 'text' })
  password?: string;

  @Column({ type: 'timestamp', nullable: false })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: false })
  updatedAt: Date;
}

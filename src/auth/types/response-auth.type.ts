import type { User } from '@prisma/client';

export type ResponseAuthenticate = Omit<User, 'password'>;
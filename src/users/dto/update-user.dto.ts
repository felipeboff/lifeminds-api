import { z } from 'zod';
import { CreateUserSchema } from './create-user.dto';

export const UpdateUserSchema = CreateUserSchema.partial().extend({
  id: z.string().uuid({ message: 'id must be a valid UUID' }),
  createdAt: z
    .string()
    .datetime({ message: 'CreatedAt must be a valid datetime string' })
    .optional(),
  updatedAt: z
    .string()
    .datetime({ message: 'UpdatedAt must be a valid datetime string' })
    .optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

import { z } from 'zod';
import { CreateUserSchema } from './create-user.dto';

export const UpdateUserSchema = CreateUserSchema.partial().extend({
  id: z.uuid({ message: 'ID must be a valid UUID' }),
  createdAt: z.iso
    .datetime({ message: 'CreatedAt must be a valid datetime string' })
    .optional(),
  updatedAt: z.iso
    .datetime({ message: 'UpdatedAt must be a valid datetime string' })
    .optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

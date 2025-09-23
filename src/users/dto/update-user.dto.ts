import { z } from 'zod';
import { CreateUserSchema } from './create-user.dto';

export const UpdateUserSchema = CreateUserSchema.partial().extend({
  id: z.uuid('id must be a valid UUID'),
  createdAt: z.iso
    .datetime('CreatedAt must be a valid datetime string')
    .optional(),
  updatedAt: z.iso
    .datetime('UpdatedAt must be a valid datetime string')
    .optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

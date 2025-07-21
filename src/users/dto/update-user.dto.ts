import { z } from 'zod';
import { CreateUserSchema } from './create-user.dto';

export const UpdateUserSchema = CreateUserSchema.partial().extend({
  id: z
    .string({
      required_error: 'ID is required',
      invalid_type_error: 'ID must be a string',
    })
    .uuid({ message: 'ID must be a valid UUID' }),
  createdAt: z
    .string({
      invalid_type_error: 'CreatedAt must be a string',
    })
    .datetime({ message: 'CreatedAt must be a valid datetime string' })
    .optional(),
  updatedAt: z
    .string({
      invalid_type_error: 'UpdatedAt must be a string',
    })
    .datetime({ message: 'UpdatedAt must be a valid datetime string' })
    .optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

import { z } from 'zod';
import { CreateUserSchema } from './create-user.dto';

export const UpdateUserSchema = CreateUserSchema.partial().omit({
  id: true,
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;

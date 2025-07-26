import { z } from 'zod';
import { CreateProfessionalSchema } from './create-professional.dto';

export const UpdateProfessionalSchema =
  CreateProfessionalSchema.partial().extend({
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
export type UpdateProfessionalDto = z.infer<typeof UpdateProfessionalSchema>;

import { z } from 'zod';
import { CreateProfessionalSchema } from './create-professional.dto';

export const UpdateProfessionalSchema =
  CreateProfessionalSchema.partial().extend({
    id: z.uuid({ message: 'ID must be a valid UUID' }),
    createdAt: z.iso
      .datetime({ message: 'CreatedAt must be a valid datetime string' })
      .optional(),
    updatedAt: z.iso
      .datetime({ message: 'UpdatedAt must be a valid datetime string' })
      .optional(),
  });
export type UpdateProfessionalDto = z.infer<typeof UpdateProfessionalSchema>;

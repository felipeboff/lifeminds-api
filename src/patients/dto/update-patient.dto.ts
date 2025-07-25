import { z } from 'zod';
import { CreatePatientSchema } from './create-patient.dto';

export const UpdatePatientSchema = CreatePatientSchema.partial().extend({
  id: z
    .string({ message: 'id is required' })
    .uuid({ message: 'id must be a valid UUID' }),

  createdAt: z
    .string()
    .datetime({ message: 'CreatedAt must be a valid datetime string' })
    .optional(),

  updatedAt: z
    .string()
    .datetime({ message: 'UpdatedAt must be a valid datetime string' })
    .optional(),
});
export type UpdatePatientDto = z.infer<typeof UpdatePatientSchema>;

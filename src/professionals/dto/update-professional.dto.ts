import { z } from 'zod';
import { CreateProfessionalSchema } from './create-professional.dto';

export const UpdateProfessionalSchema =
  CreateProfessionalSchema.partial().extend({
    id: z.uuid('id must be a valid UUID'),
    createdAt: z.iso
      .datetime('CreatedAt must be a valid datetime string')
      .optional(),
    updatedAt: z.iso
      .datetime('UpdatedAt must be a valid datetime string')
      .optional(),
  });
export type UpdateProfessionalDto = z.infer<typeof UpdateProfessionalSchema>;

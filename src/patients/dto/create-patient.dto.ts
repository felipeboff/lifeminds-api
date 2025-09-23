import { z } from 'zod';

export const CreatePatientSchema = z
  .object({
    name: z.string('name is required').nonempty('name cannot be empty'),
    birthDate: z.iso
      .datetime('birthDate must be a valid datetime string')
      .optional(),
    cpf: z.string().min(14, 'cpf must be at least 14 characters').optional(),
    city: z.string().optional(),
    phone: z.string().optional(),
    email: z.email('invalid email format'),
    emergencyContact: z.string().optional(),
    professionalId: z.uuid('professionalId is invalid format'),
  })
  .strict();

export type CreatePatientDto = z.infer<typeof CreatePatientSchema>;

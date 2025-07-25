import { z } from 'zod';

export const CreatePatientSchema = z
  .object({
    name: z
      .string({ message: 'name is required' })
      .nonempty({ message: 'name cannot be empty' }),

    birthDate: z
      .string()
      .datetime({ message: 'birthDate must be a valid datetime string' })
      .optional(),

    cpf: z
      .string()
      .min(14, { message: 'cpf must be at least 14 characters' })
      .optional(),

    city: z.string().optional(),

    phone: z.string().optional(),

    email: z
      .string({ message: 'email is required' })
      .email({ message: 'invalid email format' }),

    emergencyContact: z.string().optional(),

    professionalId: z
      .string({ message: 'professionalId is required' })
      .uuid({ message: 'professionalId is invalid format' }),
  })
  .strict();

export type CreatePatientDto = z.infer<typeof CreatePatientSchema>;

import { z } from 'zod';

export const CreatePatientSchema = z
  .object({
    name: z.string().min(1, { message: 'Name is required' }),

    birthDate: z
      .string()
      .datetime({ message: 'BirthDate must be a valid datetime string' })
      .optional(),

    cpf: z
      .string()
      .min(14, { message: 'CPF must be at least 14 characters' })
      .optional(),

    city: z.string().nonempty({ message: 'City is required' }).optional(),

    phone: z.string().nonempty({ message: 'Phone is required' }).optional(),

    email: z.string().email({ message: 'Invalid email format' }),

    emergencyContact: z
      .string()
      .nonempty({ message: 'Emergency contact is required' })
      .optional(),

    professionalId: z.string().uuid({ message: 'ProfessionalId is required' }),
  })
  .strict();

export type CreatePatientDto = z.infer<typeof CreatePatientSchema>;

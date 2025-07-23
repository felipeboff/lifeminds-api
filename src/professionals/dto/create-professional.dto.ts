import { z } from 'zod';

export const CreateProfessionalSchema = z
  .object({
    name: z.string().min(1, { message: 'Name is required' }),

    cpf: z
      .string()
      .min(14, { message: 'CPF must be at least 14 characters' })
      .optional(),

    crp: z.string().optional(),

    phone: z.string().nonempty({ message: 'Phone is required' }).optional(),

    userId: z.string().uuid({ message: 'userId is required' }),
  })
  .strict();

export type CreateProfessionalDto = z.infer<typeof CreateProfessionalSchema>;

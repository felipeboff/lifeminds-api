import { z } from 'zod';

export const CreateProfessionalSchema = z
  .object({
    name: z
      .string({ message: 'name is required' })
      .nonempty({ message: 'name not empty' }),

    cpf: z
      .string()
      .min(14, { message: 'cpf must be at least 14 characters' })
      .optional(),

    crp: z.string().optional(),

    phone: z.string().optional(),

    userId: z
      .string({ message: 'userId is required' })
      .uuid({ message: 'userId is invalid format' }),
  })
  .strict();

export type CreateProfessionalDto = z.infer<typeof CreateProfessionalSchema>;

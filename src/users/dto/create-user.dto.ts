import { z } from 'zod';

export enum UserRole {
  ADMIN = 'admin',
  PROFESSIONAL = 'professional',
  RECEPTIONIST = 'receptionist',
  CUSTOMER = 'customer',
}

export const CreateUserSchema = z
  .object({
    name: z
      .string({ required_error: 'name is required' })
      .nonempty({ message: 'name cannot be empty' }),

    email: z
      .string({ message: 'email is required' })
      .email({ message: 'invalid email format' }),

    password: z
      .string({ message: 'password is required' })
      .min(6, { message: 'password must be at least 6 characters long' }),

    image: z.string().optional(),

    emailVerified: z.boolean().optional(),

    role: z.enum(Object.values(UserRole) as [UserRole, ...UserRole[]]),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserSchema>;

import { z } from 'zod';

export enum UserRole {
  ADMIN = 'admin',
  PROFESSIONAL = 'professional',
  RECEPTIONIST = 'receptionist',
  CUSTOMER = 'customer',
}

export const CreateUserSchema = z
  .object({
    name: z.string().nonempty({ message: 'Name is required' }),

    email: z.string().email({ message: 'Invalid email format' }),

    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters long' }),

    image: z.string().optional(),

    emailVerified: z.boolean().optional(),

    role: z.enum(Object.values(UserRole) as [UserRole, ...UserRole[]]),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserSchema>;

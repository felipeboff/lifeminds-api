import { z } from 'zod';

export enum UserRole {
  ADMIN = 'admin',
  PROFESSIONAL = 'professional',
  RECEPTIONIST = 'receptionist',
  CUSTOMER = 'customer',
}

export const CreateUserSchema = z
  .object({
    id: z.string().uuid().optional(),
    name: z.string().nonempty({ message: 'Name is required' }),
    email: z.string().email({ message: 'Invalid email format' }),
    password: z
      .string()
      .min(6, { message: 'Password must be at least 6 characters long' }),
    image: z.string().url({ message: 'Invalid format image URL' }).optional(),
    emailVerified: z.boolean().optional(),
    role: z.nativeEnum(UserRole, {
      message:
        'Invalid user role provided (should be admin, professional, receptionist, or customer)',
    }),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserSchema>;

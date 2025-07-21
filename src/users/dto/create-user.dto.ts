import { z } from 'zod';

export enum UserRole {
  ADMIN = 'admin',
  PROFESSIONAL = 'professional',
  RECEPTIONIST = 'receptionist',
  CUSTOMER = 'customer',
}

export const CreateUserSchema = z
  .object({
    id: z
      .string({
        required_error: 'ID is required',
        invalid_type_error: 'ID must be a string',
      })
      .uuid({ message: 'ID must be a valid UUID' })
      .optional(),

    name: z
      .string({
        required_error: 'Name is required',
        invalid_type_error: 'Name must be a string',
      })
      .nonempty({ message: 'Name is required' }),

    email: z
      .string({
        required_error: 'Email is required',
        invalid_type_error: 'Email must be a string',
      })
      .nonempty({ message: 'Email is required' })
      .email({ message: 'Invalid email format' }),

    password: z
      .string({
        required_error: 'Password is required',
        invalid_type_error: 'Password must be a string',
      })
      .min(6, { message: 'Password must be at least 6 characters long' }),

    image: z
      .string({
        invalid_type_error: 'Image URL must be a string',
      })
      .url({ message: 'Invalid format image URL' })
      .optional(),

    emailVerified: z
      .boolean({
        invalid_type_error: 'EmailVerified must be a boolean',
      })
      .optional(),

    role: z.nativeEnum(UserRole, {
      required_error: 'User role is required',
      invalid_type_error: 'User role must be one of the predefined roles',
    }),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserSchema>;

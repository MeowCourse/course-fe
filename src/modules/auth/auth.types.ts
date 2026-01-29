import { z } from 'zod';

export const SignInDtoSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const UserDtoSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string(),
  role: z.enum(['admin', 'user']),
  firstName: z.string(),
  lastName: z.string(),
});

export const SignInResponseSchema = z.object({
  message: z.string(),
  data: z.object({
    accessToken: z.string(),
    user: UserDtoSchema,
  }),
});

// Type inference from schemas
export type SignInDto = z.infer<typeof SignInDtoSchema>;
export type UserDto = z.infer<typeof UserDtoSchema>;
export type SignInResponse = z.infer<typeof SignInResponseSchema>;
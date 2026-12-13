import { z } from 'zod';
import { UserRole } from '../entities/user.entity';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  role: z.nativeEnum(UserRole),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

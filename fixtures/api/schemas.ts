import { z } from 'zod';

export const AuthErrorSchema = z.object({
  error: z.string(),
});
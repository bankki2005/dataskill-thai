import { z } from 'zod';

export const coursesQuerySchema = z.object({
  category: z.enum(['sql', 'python', 'excel', 'powerbi']).optional()
});

export const challengesQuerySchema = z.object({
  level: z.string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : undefined))
    .pipe(z.number().min(1).max(5).optional())
});

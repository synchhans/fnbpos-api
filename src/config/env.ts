import { z } from 'zod';

export const envSchema = z.object({
  FNBPOS_ENV: z.enum(['local', 'staging', 'production']).default('local'),
  FNBPOS_LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  PORT: z.coerce.number().default(3000),

  DATABASE_URL: z.string().min(1),

  JWT_SECRET: z.string().min(8),
  JWT_EXPIRES_IN: z.string().default('1d'),

  CORS_ORIGIN: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

import { betterAuth } from 'better-auth';
import { Pool } from 'pg';

export const auth = betterAuth({
  basePath: '/auth',
  emailAndPassword: {
    enabled: true,
  },
  database: new Pool({
    connectionString: process.env.POSTGRES_URL,
  }),
});

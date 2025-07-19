import { betterAuth } from 'better-auth';
import { Pool } from 'pg';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

export const auth = betterAuth({
  basePath: '/auth',
  trustedOrigins: ['http://localhost:3000'],
  emailAndPassword: {
    enabled: true,
  },
  database: new Pool({
    connectionString: process.env.POSTGRES_URL,
  }),
});

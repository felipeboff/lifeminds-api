import { betterAuth } from 'better-auth';
import { Pool } from 'pg';
import { config } from 'dotenv';
import { bearer } from 'better-auth/plugins';

// Load environment variables from .env file
config();

export const auth = betterAuth({
  baseURL: 'http://localhost:3001',
  basePath: '/auth',
  trustedOrigins: ['http://localhost:3000'],
  plugins: [bearer()],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 5,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: new Pool({
    connectionString: process.env.POSTGRES_URL,
  }),
  advanced: {
    database: {
      generateId: () => {
        return crypto.randomUUID();
      },
    },
  },
});

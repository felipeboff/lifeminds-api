import { betterAuth } from 'better-auth';
import { Pool } from 'pg';
import { config } from 'dotenv';
import { bearer } from 'better-auth/plugins';
import { google } from 'better-auth/social-providers'

config();

export const auth = betterAuth({
  baseURL: 'http://localhost:3001',
  basePath: '/api/auth',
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
      scope: ['https://www.googleapis.com/auth/calendar'],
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

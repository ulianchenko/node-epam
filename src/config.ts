import dotenv from 'dotenv';
import path from 'path';

const envName = process.env.NODE_ENV || 'test';
dotenv.config({ path: path.resolve(process.cwd(), `.env.${envName}`) });

export interface AppConfig {
  PORT: string;
  NODE_ENV: string;
  LOG_LEVEL: string;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  DB_HOST: string;
  DB_PORT: string;
}

export const config: AppConfig = {
  PORT: process.env.PORT || '8000',
  NODE_ENV: process.env.NODE_ENV || 'test',
  LOG_LEVEL: process.env.LOG_LEVEL || 'debug',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'postgres',
  DB_NAME: process.env.DB_NAME || 'postgres',
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: process.env.DB_PORT || '5432',
};

const requiredEnvVars = ['PORT', 'NODE_ENV', 'LOG_LEVEL'] as const;

export const validateEnv = (): void => {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

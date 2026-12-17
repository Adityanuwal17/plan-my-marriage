import 'server-only';
import type { ConnectOptions } from 'mongoose';
import { getDatabaseEnv } from '@/config/env.server';

export function getDatabaseConfig() {
  const { MONGODB_URI, MONGODB_DB_NAME } = getDatabaseEnv();
  const options: ConnectOptions = {
    dbName: MONGODB_DB_NAME,
    // Each warm application instance has its own pool.
    maxPoolSize: 5,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 10_000,
    bufferCommands: false,
  };
  return { uri: MONGODB_URI, options };
}

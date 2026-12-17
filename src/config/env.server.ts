import 'server-only';
import { z } from 'zod';

// Leave host discovery, authentication and driver options to MongoDB.
// The database is selected in exactly one place, outside the URI.
const databaseEnv = z.object({
  MONGODB_URI: z
    .string()
    .trim()
    .regex(/^mongodb(?:\+srv)?:\/\/(?:[^\s/?#@]+@)?[^\s/?#@]+\/?(?:\?[^\s#]*)?$/),
  MONGODB_DB_NAME: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_-]{1,63}$/),
});

export function getDatabaseEnv() {
  const result = databaseEnv.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    MONGODB_DB_NAME: process.env.MONGODB_DB_NAME,
  });

  if (!result.success) {
    const fields = result.error.issues.map((issue) => issue.path[0]);
    throw new Error(`Missing or invalid database configuration: ${fields.join(', ')}`);
  }
  return result.data;
}

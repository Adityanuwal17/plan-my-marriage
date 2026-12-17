import 'server-only';
import mongoose, { type Connection } from 'mongoose';
import { getDatabaseConfig } from './config';

// Preserve the in-flight attempt across Next.js development module reloads.
// Mongoose owns the established default connection and its pool.
const runtime = globalThis as typeof globalThis & {
  pmmDatabasePending?: Promise<Connection>;
};

async function openDatabase(): Promise<Connection> {
  const { uri, options } = getDatabaseConfig();
  try {
    const client = await mongoose.connect(uri, options);
    return client.connection;
  } catch {
    // Driver errors can include connection details. Never forward the raw error.
    throw new Error(
      'MongoDB connection failed. Check the database configuration and network access.',
    );
  }
}

export async function connectDatabase(): Promise<Connection> {
  if (runtime.pmmDatabasePending) return runtime.pmmDatabasePending;
  if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) {
    return mongoose.connection;
  }
  runtime.pmmDatabasePending = openDatabase().finally(() => {
    delete runtime.pmmDatabasePending;
  });
  return runtime.pmmDatabasePending;
}

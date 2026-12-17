// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import mongoose from 'mongoose';
import { DatabaseConnectionError } from '@/shared/errors/database-error';
import { connectDatabase } from './connection';

vi.mock('server-only', () => ({}));
vi.mock('mongoose', () => ({
  default: {
    connect: vi.fn(),
    connection: {
      get readyState() {
        return 0;
      },
    },
    ConnectionStates: { connected: 1 },
  },
}));

const uri = 'mongodb+srv://example.invalid/?retryWrites=true&w=majority';
const connect = vi.mocked(mongoose.connect);

beforeEach(() => {
  vi.stubEnv('MONGODB_URI', uri);
  vi.stubEnv('MONGODB_DB_NAME', 'plan_my_marriage_dev');
  connect.mockResolvedValue(mongoose);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  connect.mockReset();
});

test('shares an in-flight attempt with the configured database and bounded pool', async () => {
  const results = await Promise.all([connectDatabase(), connectDatabase(), connectDatabase()]);
  expect(connect).toHaveBeenCalledTimes(1);
  expect(connect).toHaveBeenCalledWith(
    uri,
    expect.objectContaining({
      dbName: 'plan_my_marriage_dev',
      maxPoolSize: 5,
      minPoolSize: 0,
      bufferCommands: false,
    }),
  );
  for (const connection of results) expect(connection).toBe(mongoose.connection);
});

test('reuses an active connection and reopens a disconnected one', async () => {
  const state = vi.spyOn(mongoose.connection, 'readyState', 'get');
  state.mockReturnValue(1);
  expect(await connectDatabase()).toBe(mongoose.connection);
  expect(connect).not.toHaveBeenCalled();
  state.mockReturnValue(0);
  await connectDatabase();
  expect(connect).toHaveBeenCalledOnce();
});

test('does not contact the driver for empty credentials and allows a later retry', async () => {
  vi.stubEnv('MONGODB_URI', '');
  await expect(connectDatabase()).rejects.toThrow('MONGODB_URI');
  expect(connect).not.toHaveBeenCalled();
  vi.stubEnv('MONGODB_URI', uri);
  await expect(connectDatabase()).resolves.toBe(mongoose.connection);
});

test('sanitises driver failures and releases the rejected attempt', async () => {
  connect.mockRejectedValueOnce(new Error('sensitive driver details'));
  const attempt = connectDatabase();
  await expect(attempt).rejects.toBeInstanceOf(DatabaseConnectionError);
  await expect(attempt).rejects.toThrow(
    /^MongoDB connection failed\. Check the database configuration and network access\.$/,
  );
  await expect(connectDatabase()).resolves.toBe(mongoose.connection);
  expect(connect).toHaveBeenCalledTimes(2);
});

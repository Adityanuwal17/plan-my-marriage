import { randomUUID } from 'node:crypto';
import mongoose, { type mongo } from 'mongoose';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { connectDatabase } from '@/infrastructure/database/connection';
import { getTestUri, testDatabase, verifyTestAccess } from './target';

vi.mock('server-only', () => ({}));

const collectionName = 'integration_' + randomUUID().replaceAll('-', '');
let ownedCollection: mongo.Collection | undefined;

beforeAll(async () => {
  const uri = getTestUri(process.env.MONGODB_TEST_URI);
  if (mongoose.connection.readyState !== mongoose.ConnectionStates.disconnected) {
    throw new Error('Expected a fresh test worker with no active connections.');
  }
  vi.stubEnv('MONGODB_URI', uri);
  vi.stubEnv('MONGODB_DB_NAME', testDatabase);
  const [connection, concurrent] = await Promise.all([connectDatabase(), connectDatabase()]);
  if (connection !== concurrent || connection !== (await connectDatabase())) {
    throw new Error('Expected a shared database connection.');
  }
  const db = connection.db;
  if (!db) throw new Error('No database selected.');
  const status = await db
    .admin()
    .command({ connectionStatus: 1, showPrivileges: false })
    .catch(() => {
      throw new Error('Cannot verify database privileges. No test writes attempted.');
    });
  verifyTestAccess(db.databaseName, status);
  // Never claim or drop a pre-existing collection if creation fails.
  ownedCollection = await db.createCollection(collectionName);
});

afterAll(async () => {
  try {
    if (ownedCollection) {
      await ownedCollection.drop();
      const remaining = await mongoose.connection
        .db!.listCollections({ name: collectionName }, { nameOnly: true })
        .hasNext();
      if (remaining) throw new Error('Cleanup failed for ' + collectionName);
    }
  } finally {
    vi.unstubAllEnvs();
    await mongoose.disconnect();
  }
});

test('writes, reads, updates and removes a synthetic record', async () => {
  const collection = ownedCollection!;
  const { insertedId } = await collection.insertOne({ state: 'new' });
  const filter = { _id: insertedId };
  expect(await collection.findOne(filter)).toMatchObject({ state: 'new' });
  expect((await collection.updateOne(filter, { $set: { state: 'updated' } })).modifiedCount).toBe(
    1,
  );
  expect(await collection.findOne(filter)).toMatchObject({ state: 'updated' });
  expect((await collection.deleteOne(filter)).deletedCount).toBe(1);
  expect(await collection.findOne(filter)).toBeNull();
});

test('commits both documents together', async () => {
  const collection = ownedCollection!;
  const connection = await connectDatabase();
  await connection.transaction(async (session) => {
    await collection.insertMany(
      [
        { batch: 'commit', n: 1 },
        { batch: 'commit', n: 2 },
      ],
      { session },
    );
  });
  expect(await collection.countDocuments({ batch: 'commit' })).toBe(2);
});

test('an intentional abort rolls back both documents', async () => {
  const collection = ownedCollection!;
  const connection = await connectDatabase();
  const abort = new Error('Intentional test rollback');
  await expect(
    connection.transaction(async (session) => {
      await collection.insertMany(
        [
          { batch: 'abort', n: 1 },
          { batch: 'abort', n: 2 },
        ],
        { session },
      );
      expect(await collection.countDocuments({ batch: 'abort' }, { session })).toBe(2);
      throw abort;
    }),
  ).rejects.toBe(abort);
  expect(await collection.countDocuments({ batch: 'abort' })).toBe(0);
});

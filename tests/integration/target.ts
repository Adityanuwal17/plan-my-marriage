import { z } from 'zod';

export const testDatabase = 'plan_my_marriage_test';

// Do not accept a database path, secondary host or options that could override
// authentication, TLS or the primary read preference used for transactions.
export function getTestUri(value: string | undefined) {
  if (!value?.trim()) {
    throw new Error('Set MONGODB_TEST_URI in .env.test.local to run Atlas integration tests.');
  }
  const uri = value.trim();
  const invalid = new Error(
    'Expected an Atlas SRV URI for the test user with an empty database path. See README.md.',
  );
  let url: URL;
  try {
    url = new URL(uri);
  } catch {
    throw invalid;
  }
  if (
    url.protocol !== 'mongodb+srv:' ||
    !/^(?:[a-z0-9-]+\.)+mongodb\.net$/i.test(url.hostname) ||
    !url.username ||
    !url.password ||
    url.port ||
    url.hash ||
    url.pathname !== '/' ||
    !/^mongodb\+srv:\/\/[^\s/?#@]+@[^\s/?#@]+\/(?:\?[^\s#]*)?$/.test(uri) ||
    [...url.searchParams.keys()].some(
      (key) => !['appName', 'retryWrites', 'w', 'authSource'].includes(key),
    )
  )
    throw invalid;
  return uri;
}

// Check the authenticated session, not just the database name in configuration.
const sessionSchema = z.object({
  authInfo: z.object({
    authenticatedUsers: z.tuple([z.object({ user: z.string().min(1) })]),
    authenticatedUserRoles: z.tuple([
      z.object({ db: z.literal(testDatabase), role: z.literal('readWrite') }),
    ]),
  }),
});

export function verifyTestAccess(databaseName: string, status: unknown) {
  if (databaseName !== testDatabase || !sessionSchema.safeParse(status).success) {
    throw new Error(
      'Writes blocked. Expected a single authenticated user with only readWrite on plan_my_marriage_test.',
    );
  }
}

// @vitest-environment node
import { afterEach, expect, test, vi } from 'vitest';
import { getDatabaseEnv } from './env.server';

vi.mock('server-only', () => ({}));
afterEach(() => {
  vi.unstubAllEnvs();
});

test.each([
  'mongodb+srv://example.invalid/?retryWrites=true&w=majority',
  'mongodb://127.0.0.1:27017',
])('accepts a driver URI and separate development database', (uri) => {
  vi.stubEnv('MONGODB_URI', uri);
  vi.stubEnv('MONGODB_DB_NAME', 'plan_my_marriage_dev');
  expect(getDatabaseEnv()).toEqual({ MONGODB_URI: uri, MONGODB_DB_NAME: 'plan_my_marriage_dev' });
});

test.each([undefined, '', '   '])(
  'reports both missing settings without validating on import',
  (value) => {
    vi.stubEnv('MONGODB_URI', value);
    vi.stubEnv('MONGODB_DB_NAME', value);
    expect(getDatabaseEnv).toThrow(
      'Missing or invalid database configuration: MONGODB_URI, MONGODB_DB_NAME',
    );
  },
);

test.each([
  'https://example.invalid',
  'mongodb+srv://',
  'mongodb+srv://example.invalid/other',
  'mongodb://invalid host',
])('rejects malformed or conflicting URIs without echoing input', (uri) => {
  vi.stubEnv('MONGODB_URI', uri);
  vi.stubEnv('MONGODB_DB_NAME', 'dev');
  expect(getDatabaseEnv).toThrow(/^Missing or invalid database configuration: MONGODB_URI$/);
});

test.each(['bad/name', 'my db', 'a'.repeat(64)])('rejects invalid database names', (name) => {
  vi.stubEnv('MONGODB_URI', 'mongodb+srv://example.invalid/');
  vi.stubEnv('MONGODB_DB_NAME', name);
  expect(getDatabaseEnv).toThrow(/^Missing or invalid database configuration: MONGODB_DB_NAME$/);
});

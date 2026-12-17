// @vitest-environment node
import { expect, test } from 'vitest';
import { getTestUri, testDatabase, verifyTestAccess } from './target';

const uri = 'mongodb+srv://tester:example@cluster.example.mongodb.net/';
const role = { db: testDatabase, role: 'readWrite' };
const authInfo = { authenticatedUsers: [{ user: 'tester' }], authenticatedUserRoles: [role] };

test('recognises an isolated Atlas test target', () => {
  const target = uri + '?retryWrites=true&w=majority&appName=Tests';
  expect(getTestUri(target)).toBe(target);
  expect(() => verifyTestAccess(testDatabase, { authInfo })).not.toThrow();
});

test.each([
  undefined,
  '',
  'invalid',
  'mongodb://localhost/',
  uri + 'plan_my_marriage_dev',
  uri + 'plan_my_marriage_prod',
  uri + '?tls=false',
  uri + '?dbName=other',
  uri.replace('.mongodb.net/', '.mongodb.net.example.org/'),
  uri.replace(':example', ''),
  uri.replace('@cluster', '@other.example.org,cluster'),
])('blocks unsafe configuration without echoing the URI (#%#)', (value) => {
  expect(() => getTestUri(value)).toThrow(/^(Set MONGODB_TEST_URI|Expected an Atlas SRV URI)/);
});

test.each([
  'plan_my_marriage_dev',
  'plan_my_marriage_preview',
  'plan_my_marriage_prod',
  'test',
  '',
])('rejects database %s before writes', (name) => {
  expect(() => verifyTestAccess(name, { authInfo })).toThrow('Writes blocked');
});

test.each([
  null,
  {},
  { authInfo: { ...authInfo, authenticatedUsers: [] } },
  ...[
    [],
    [{ ...role, role: 'read' }],
    [{ db: 'admin', role: 'readWriteAnyDatabase' }],
    [{ ...role, db: 'plan_my_marriage_dev' }],
    [role, { db: 'admin', role: 'atlasAdmin' }],
  ].map((authenticatedUserRoles) => ({ authInfo: { ...authInfo, authenticatedUserRoles } })),
])('rejects missing, wrong or additional privileges (#%#)', (status) => {
  expect(() => verifyTestAccess(testDatabase, status)).toThrow('Writes blocked');
});

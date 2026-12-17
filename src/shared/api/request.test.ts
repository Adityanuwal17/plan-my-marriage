// @vitest-environment node
import { expect, test, vi } from 'vitest';
import { z } from 'zod';
import {
  calendarDateSchema,
  objectIdSchema,
  paginationSchema,
  searchSchema,
  sortingSchema,
} from '@/shared/validation/schemas';
import { parseJsonBody, parseParams, parseQuery, parseResourceId } from './request';
import { handleApiRequest } from './handle-api-request';
import { successResponse } from './response';

vi.mock('server-only', () => ({}));

const id = '507f1f77bcf86cd799439011';
const patch = z.strictObject({
  title: z.string().trim().min(1, 'Task title is required.').optional(),
  eventId: objectIdSchema.nullable().optional(),
  dueDate: calendarDateSchema.nullable().optional(),
});

function request(body: string, type = 'application/json; charset=utf-8') {
  return new Request('http://localhost/api/v1/example', {
    method: 'PATCH',
    body,
    headers: { 'Content-Type': type },
  });
}

test('validates route IDs and rejects missing, malformed and extra route parameters', () => {
  const schema = z.object({ taskId: objectIdSchema });
  expect(parseParams({ taskId: id }, schema)).toEqual({ taskId: id });
  expect(parseResourceId(id.toUpperCase())).toBe(id.toUpperCase());
  expect(() => parseParams({ taskId: id, weddingId: id }, schema)).toThrow();
  expect(() => parseParams({}, schema)).toThrow();
  for (const value of [null, 123, '', id.slice(1), 'z'.repeat(24), { $ne: null }]) {
    expect(() => parseResourceId(value)).toThrow('Invalid resource ID.');
  }
});

test('preserves explicit null and omitted PATCH values while trimming strings', async () => {
  const result = await parseJsonBody(
    request(JSON.stringify({ title: '  पूजा  ', dueDate: null })),
    patch,
  );
  expect(result).toStrictEqual({ title: 'पूजा', dueDate: null });
  expect(calendarDateSchema.parse('2028-02-29')).toBe('2028-02-29');
  expect(calendarDateSchema.safeParse('2027-02-29').success).toBe(false);
  expect(calendarDateSchema.safeParse('2027-2-01').success).toBe(false);
});

test.each([
  ['{', 'application/json', 400, 'INVALID_JSON'],
  ['', 'application/json', 400, 'INVALID_JSON'],
  ['{}', 'text/plain', 415, 'UNSUPPORTED_MEDIA_TYPE'],
  ['[]', 'application/json', 422, 'VALIDATION_ERROR'],
  ['{"title":null}', 'application/json', 422, 'VALIDATION_ERROR'],
  ['{"weddingId":"other"}', 'application/json', 422, 'VALIDATION_ERROR'],
  ['{"title":{"$ne":null}}', 'application/json', 422, 'VALIDATION_ERROR'],
  ['{"__proto__":{"admin":true}}', 'application/json', 422, 'VALIDATION_ERROR'],
  ['{"profile.role":"Admin"}', 'application/json', 422, 'VALIDATION_ERROR'],
] as const)('rejects %s (%s)', async (body, type, status, code) => {
  const response = await handleApiRequest(async () =>
    successResponse(await parseJsonBody(request(body, type), patch)),
  );
  expect(response.status).toBe(status);
  expect(await response.json()).toMatchObject({ success: false, error: { code } });
});

test('limits bytes even without a Content-Length header', async () => {
  const text = '{"title":"₹"}';
  const size = new TextEncoder().encode(text).length;
  await expect(parseJsonBody(request(text), patch, size)).resolves.toEqual({ title: '₹' });
  await expect(parseJsonBody(request(text), patch, size - 1)).rejects.toMatchObject({
    code: 'PAYLOAD_TOO_LARGE',
  });
  const oversized = request('{}');
  oversized.headers.set('content-length', '2000');
  await expect(parseJsonBody(oversized, patch, 1000)).rejects.toMatchObject({
    code: 'PAYLOAD_TOO_LARGE',
  });
  expect(oversized.bodyUsed).toBe(false);
});

const list = paginationSchema().safeExtend({
  ...sortingSchema(['title', 'dueDate']).shape,
  status: z.enum(['pending', 'completed']).optional(),
  search: searchSchema.optional(),
  categoryId: objectIdSchema.optional(),
});

test('combines pagination with allowlisted filters, search and sorting', () => {
  expect(parseQuery(new URLSearchParams(), list)).toEqual({ page: 1, limit: 25 });
  expect(
    parseQuery(
      new URLSearchParams(
        'page=2&limit=100&status=pending&search=+Sharma+&sortBy=title&sortOrder=asc&categoryId=' +
          id,
      ),
      list,
    ),
  ).toEqual({
    page: 2,
    limit: 100,
    status: 'pending',
    search: 'Sharma',
    sortBy: 'title',
    sortOrder: 'asc',
    categoryId: id,
  });
  const gallery = paginationSchema({ defaultLimit: 10, maxLimit: 20 });
  expect(parseQuery(new URLSearchParams(), gallery)).toEqual({ page: 1, limit: 10 });
  expect(() => parseQuery(new URLSearchParams('limit=21'), gallery)).toThrow();
});

test.each([
  'page=0',
  'page=-1',
  'page=2.5',
  'limit=',
  'limit=101',
  'limit=1e2',
  'page=9007199254740991',
  'page=2&page=3',
  'sortBy=passwordHash',
  'sortOrder=up',
  'status=unknown',
  'status[$ne]=x',
  '$where=1',
  'search=+',
  'search=' + 'a'.repeat(101),
  'categoryId=bad',
  '__proto__=bad',
])('rejects invalid list query %s', (query) => {
  expect(() => parseQuery(new URLSearchParams(query), list)).toThrow();
});

test('rejects nested operators even when a schema allows a free-form value', async () => {
  const body = request('{"value":{"$gt":0}}');
  await expect(parseJsonBody(body, z.object({ value: z.unknown() }))).rejects.toMatchObject({
    code: 'VALIDATION_ERROR',
  });
});

test('rejects undeclared fields even with a stripping schema', async () => {
  await expect(
    parseJsonBody(request('{"name":"A","createdBy":"other"}'), z.object({ name: z.string() })),
  ).rejects.toBeInstanceOf(z.ZodError);
});

test('returns 413 when a streamed JSON request exceeds its limit', async () => {
  const result = await handleApiRequest(async () =>
    successResponse(await parseJsonBody(request('{}'), patch, 1)),
  );
  expect(result.status).toBe(413);
  expect(await result.json()).toMatchObject({ error: { code: 'PAYLOAD_TOO_LARGE' } });
});

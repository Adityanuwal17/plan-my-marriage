// @vitest-environment node
import { expect, test, vi } from 'vitest';
import { messageResponse, paginatedResponse, successResponse } from './response';

vi.mock('server-only', () => ({}));

test('returns only the supplied data and optional public message', async () => {
  const data = { id: '123' };
  const response = successResponse(data, 201, 'Task created successfully.');
  expect(response.status).toBe(201);
  expect(response.headers.get('cache-control')).toContain('no-store');
  expect(response.headers.get('content-type')).toContain('application/json');
  expect(await response.json()).toStrictEqual({
    success: true,
    data,
    message: 'Task created successfully.',
  });
  expect(await successResponse(null).json()).toStrictEqual({ success: true, data: null });
});

test('distinguishes pending and completed deletions', async () => {
  const accepted = successResponse({ status: 'processing' }, 202);
  expect(accepted.status).toBe(202);
  expect(await accepted.json()).toEqual({ success: true, data: { status: 'processing' } });
  const done = messageResponse('Task deleted successfully.');
  expect(done.status).toBe(200);
  expect(await done.json()).toStrictEqual({ success: true, message: 'Task deleted successfully.' });
});

test.each([
  [1, 120, 5, true],
  [5, 120, 5, false],
  [2, 50, 2, false],
  [1, 0, 0, false],
] as const)(
  'returns pagination for page %i of %i records',
  async (page, total, totalPages, hasNextPage) => {
    const data = total ? [{ id: '123' }] : [];
    const response = paginatedResponse(data, { page, limit: 25, total });
    expect(await response.json()).toStrictEqual({
      success: true,
      data,
      meta: { page, limit: 25, total, totalPages, hasNextPage },
    });
  },
);

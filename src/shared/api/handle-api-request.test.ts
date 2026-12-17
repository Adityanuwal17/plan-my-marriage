// @vitest-environment node
import mongoose from 'mongoose';
import { expect, test, vi } from 'vitest';
import { z } from 'zod';
import { AppError } from '@/shared/errors/app-error';
import { DatabaseConnectionError } from '@/shared/errors/database-error';
import { handleApiRequest } from './handle-api-request';
import { parseResourceId } from './request';

vi.mock('server-only', () => ({}));

test('preserves successful responses and headers', async () => {
  const response = new Response('OK', { headers: { 'X-Example': 'yes' } });
  expect(await handleApiRequest(() => response)).toBe(response);
});

test('reports nested validation paths without submitted values or unknown keys', async () => {
  const result = await handleApiRequest(() => {
    z.strictObject({
      responses: z.array(
        z.strictObject({ confirmedCount: z.int().nonnegative('Enter at least zero.') }),
      ),
    }).parse({
      responses: [{ confirmedCount: -1 }],
      secretValue: 'confidential',
    });
    return new Response();
  });
  expect(result.status).toBe(422);
  expect(await result.json()).toStrictEqual({
    success: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Please provide valid information.',
      details: [
        { field: 'responses.0.confirmedCount', message: 'Enter at least zero.' },
        { field: 'request', message: 'Unexpected field.' },
      ],
    },
  });
});

test('preserves safe application field details for a business error', async () => {
  const details = [
    { field: 'responses.0.confirmedCount', message: 'Maximum invited headcount is 4.' },
  ];
  const result = await handleApiRequest(() => {
    throw new AppError('RSVP_HEADCOUNT_EXCEEDED', { details });
  });
  expect(result.status).toBe(422);
  expect(await result.json()).toMatchObject({
    error: { code: 'RSVP_HEADCOUNT_EXCEEDED', details },
  });
});

test('invalid resource IDs have a distinct code', async () => {
  const result = await handleApiRequest(() => new Response(parseResourceId('bad')));
  expect(result.status).toBe(422);
  expect(await result.json()).toMatchObject({ error: { code: 'INVALID_RESOURCE_ID' } });
});

test('sends matching rate-limit retry metadata and header', async () => {
  const result = await handleApiRequest(() => {
    throw new AppError('RATE_LIMIT_EXCEEDED', { retryAfterSeconds: 60 });
  });
  expect(result.status).toBe(429);
  expect(result.headers.get('Retry-After')).toBe('60');
  expect(await result.json()).toStrictEqual({
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Please try again later.',
      retryAfterSeconds: 60,
    },
  });
});

test.each([
  [new AppError('UNAUTHENTICATED'), 401, 'UNAUTHENTICATED'],
  [new AppError('ADMIN_PERMISSION_REQUIRED'), 403, 'ADMIN_PERMISSION_REQUIRED'],
  [new AppError('RESOURCE_NOT_FOUND'), 404, 'RESOURCE_NOT_FOUND'],
  [new AppError('ADMIN_LIMIT_REACHED'), 409, 'ADMIN_LIMIT_REACHED'],
  [new AppError('EMAIL_PROVIDER_ERROR'), 502, 'EMAIL_PROVIDER_ERROR'],
  [new DatabaseConnectionError(), 503, 'SERVICE_UNAVAILABLE'],
  [new mongoose.mongo.MongoNetworkError('confidential'), 503, 'SERVICE_UNAVAILABLE'],
  [new mongoose.Error.MongooseServerSelectionError('confidential'), 503, 'SERVICE_UNAVAILABLE'],
  [new mongoose.Error.CastError('ObjectId', 'confidential', '_id'), 422, 'VALIDATION_ERROR'],
  [new mongoose.Error.ValidationError(), 422, 'VALIDATION_ERROR'],
  [
    new mongoose.mongo.MongoServerError({ code: 11000, errmsg: 'confidential' }),
    409,
    'DUPLICATE_RESOURCE',
  ],
  [
    new mongoose.mongo.MongoServerError({ code: 42, errmsg: 'confidential' }),
    500,
    'INTERNAL_SERVER_ERROR',
  ],
  [new SyntaxError('confidential'), 500, 'INTERNAL_SERVER_ERROR'],
  [{ code: 11000, message: 'confidential' }, 500, 'INTERNAL_SERVER_ERROR'],
  [null, 500, 'INTERNAL_SERVER_ERROR'],
] as const)('sanitises rejected operations (case %#)', async (error, status, code) => {
  const result = await handleApiRequest(() => Promise.reject(error));
  expect(result.status).toBe(status);
  expect(result.headers.get('cache-control')).toContain('no-store');
  const body = await result.json();
  expect(body).toStrictEqual({ success: false, error: { code, message: expect.any(String) } });
  expect(JSON.stringify(body)).not.toContain('confidential');
});

test('does not expose unrelated error details or retry headers', async () => {
  const response = await handleApiRequest(() => {
    throw new AppError('INTERNAL_SERVER_ERROR', {
      details: [{ field: 'secret', message: 'confidential' }],
      retryAfterSeconds: 10,
    });
  });
  expect(response.headers.has('Retry-After')).toBe(false);
  expect(await response.json()).toEqual({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Something went wrong. Please try again later.',
    },
  });
});

import 'server-only';
import { z } from 'zod';
import { AppError } from '@/shared/errors/app-error';
import { objectIdSchema } from '@/shared/validation/schemas';

export function parseResourceId(value: unknown) {
  const result = objectIdSchema.safeParse(value);
  if (!result.success) throw new AppError('INVALID_RESOURCE_ID');
  return result.data;
}

export function parseParams<S extends z.ZodObject>(params: unknown, schema: S): z.output<S> {
  return schema.strict().parse(params) as z.output<S>;
}

export function parseQuery<S extends z.ZodObject>(params: URLSearchParams, schema: S): z.output<S> {
  const fields = Object.create(null) as Record<string, string>;
  for (const [key, value] of params) {
    if (Object.hasOwn(fields, key)) throw new AppError('VALIDATION_ERROR');
    fields[key] = value;
  }
  return parseParams(fields, schema);
}

// Bound bytes actually read, including requests without a Content-Length header.
async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  if (Number(request.headers.get('content-length')) > maxBytes)
    throw new AppError('PAYLOAD_TOO_LARGE');
  if (!request.body) throw new AppError('INVALID_JSON');
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        throw new AppError('PAYLOAD_TOO_LARGE');
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode(), (key, value) => {
      if (
        key.startsWith('$') ||
        key.includes('.') ||
        key === '__proto__' ||
        key === 'constructor' ||
        key === 'prototype'
      ) {
        throw new AppError('VALIDATION_ERROR');
      }
      return value;
    });
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('INVALID_JSON');
  } finally {
    reader.releaseLock();
  }
}

export async function parseJsonBody<S extends z.ZodObject>(
  request: Request,
  schema: S,
  maxBytes = 1024 * 1024,
): Promise<z.output<S>> {
  const mediaType = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
  if (mediaType !== 'application/json') throw new AppError('UNSUPPORTED_MEDIA_TYPE');
  return parseParams(await readJson(request, maxBytes), schema);
}

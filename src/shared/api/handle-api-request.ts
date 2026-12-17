import 'server-only';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { AppError, errorCatalogue } from '@/shared/errors/app-error';
import { DatabaseConnectionError } from '@/shared/errors/database-error';
import { jsonResponse } from './response';

function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => ({
      field: issue.path.join('.') || 'request',
      // Zod includes the submitted keys in its default unknown-field message.
      message: issue.code === 'unrecognized_keys' ? 'Unexpected field.' : issue.message,
    }));
    return new AppError('VALIDATION_ERROR', { details });
  }
  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError
  ) {
    return new AppError('VALIDATION_ERROR');
  }
  if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
    return new AppError('DUPLICATE_RESOURCE');
  }
  if (error instanceof mongoose.Error.VersionError)
    return new AppError('CONCURRENT_UPDATE_CONFLICT');
  if (
    error instanceof DatabaseConnectionError ||
    error instanceof mongoose.mongo.MongoNetworkError ||
    error instanceof mongoose.mongo.MongoServerSelectionError ||
    error instanceof mongoose.Error.MongooseServerSelectionError
  ) {
    return new AppError('SERVICE_UNAVAILABLE');
  }
  return new AppError('INTERNAL_SERVER_ERROR');
}

export async function handleApiRequest(
  handler: () => Response | Promise<Response>,
): Promise<Response> {
  try {
    return await handler();
  } catch (cause) {
    const { code, options } = toAppError(cause);
    const [status, message] = errorCatalogue[code];
    const retry = options.retryAfterSeconds;
    const retryAfterSeconds =
      status === 429 && retry !== undefined && Number.isSafeInteger(retry) && retry > 0
        ? retry
        : undefined;
    const details =
      status === 422
        ? options.details?.map(({ field, message }) => ({ field, message }))
        : undefined;
    return jsonResponse(
      { success: false, error: { code, message, details, retryAfterSeconds } },
      status,
      retryAfterSeconds ? { 'Retry-After': String(retryAfterSeconds) } : {},
    );
  }
}

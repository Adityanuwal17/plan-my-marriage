import { z } from 'zod';

export const objectIdSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, 'Invalid resource ID.');
export const calendarDateSchema = z.iso.date('Use a valid date in YYYY-MM-DD format.');

const positiveInteger = z
  .string()
  .regex(/^[1-9]\d*$/, 'Use a positive integer.')
  .transform(Number)
  .pipe(z.int().positive());

export function paginationSchema({ defaultLimit = 25, maxLimit = 100 } = {}) {
  const limit = z.int().min(1).max(maxLimit);
  return z
    .strictObject({
      page: positiveInteger.default(1),
      limit: positiveInteger.pipe(limit).default(limit.parse(defaultLimit)),
    })
    .refine(({ page, limit }) => Number.isSafeInteger((page - 1) * limit), {
      path: ['page'],
      message: 'Page number is too large.',
    });
}

export type Pagination = z.output<ReturnType<typeof paginationSchema>>;

export const searchSchema = z.string().trim().min(1).max(100);

export function sortingSchema<const T extends readonly [string, ...string[]]>(fields: T) {
  return z.strictObject({
    sortBy: z.enum(fields).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
  });
}

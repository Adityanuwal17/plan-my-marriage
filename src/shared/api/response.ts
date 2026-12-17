import 'server-only';
import type { Pagination } from '@/shared/validation/schemas';

export function jsonResponse(body: unknown, status: number, headers: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: { ...headers, 'Cache-Control': 'private, no-store' },
  });
}

// Callers supply an audience-specific DTO, never a raw database document.
export function successResponse<T>(data: T, status: 200 | 201 | 202 = 200, message?: string) {
  return jsonResponse({ success: true, data, message }, status);
}

export function messageResponse(message: string) {
  return jsonResponse({ success: true, message }, 200);
}

export function paginatedResponse<T>(
  data: readonly T[],
  { page, limit, total }: Pagination & { total: number },
) {
  const totalPages = Math.ceil(total / limit);
  return jsonResponse(
    {
      success: true,
      data,
      meta: { page, limit, total, totalPages, hasNextPage: page < totalPages },
    },
    200,
  );
}

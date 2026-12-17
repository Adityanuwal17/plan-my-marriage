// Public messages only. Never use driver, provider or request text here.
// Sections 9 and 42 of docs/04-api-design.md define the status mappings.
export const errorCatalogue = {
  INVALID_JSON: [400, 'Provide a valid JSON body.'],
  PAYLOAD_TOO_LARGE: [413, 'The request body is too large.'],
  UNSUPPORTED_MEDIA_TYPE: [415, 'Use application/json for this request.'],

  INVALID_CREDENTIALS: [401, 'Incorrect email or password.'],
  UNAUTHENTICATED: [401, 'Please sign in.'],
  ACCESS_TOKEN_EXPIRED: [401, 'Your access token has expired.'],
  INVALID_REFRESH_TOKEN: [401, 'Please sign in again.'],
  SESSION_REVOKED: [401, 'Your session has ended. Please sign in again.'],
  EMAIL_NOT_VERIFIED: [403, 'Please verify your email address.'],
  ACCOUNT_DISABLED: [403, 'This account is disabled.'],
  INVALID_VERIFICATION_TOKEN: [422, 'This verification link is invalid or expired.'],
  INVALID_PASSWORD_RESET_TOKEN: [422, 'This password reset link is invalid or expired.'],

  WEDDING_NOT_FOUND: [404, 'Wedding not found.'],
  WEDDING_MEMBERSHIP_REQUIRED: [403, 'Wedding membership is required.'],
  USER_ALREADY_IN_WEDDING: [409, 'You already belong to a wedding.'],
  ADMIN_PERMISSION_REQUIRED: [403, 'Admin permission is required.'],
  ADMIN_LIMIT_REACHED: [409, 'This wedding already has two Admins.'],
  LAST_ADMIN_REQUIRED: [409, 'At least one Admin must remain.'],
  WEDDING_ARCHIVED: [409, 'This wedding is archived.'],
  WEDDING_DELETING: [409, 'Wedding deletion is in progress.'],
  INVALID_WEDDING_STATUS: [422, 'Invalid wedding status.'],
  ORGANISER_INVITATION_EXPIRED: [422, 'This organiser invitation has expired.'],

  VALIDATION_ERROR: [422, 'Please provide valid information.'],
  INVALID_RESOURCE_ID: [422, 'Invalid resource ID.'],
  RESOURCE_NOT_FOUND: [404, 'Resource not found.'],
  DUPLICATE_RESOURCE: [409, 'This resource already exists.'],
  RESOURCE_IN_USE: [409, 'This resource is still in use.'],
  CONCURRENT_UPDATE_CONFLICT: [409, 'The record has changed. Refresh and try again.'],
  INVALID_EVENT_SCHEDULE: [422, 'Invalid event schedule.'],
  INVALID_EXPENSE_AMOUNT: [422, 'Invalid expense amount.'],

  INVALID_INVITATION: [403, 'Invalid invitation.'],
  INVITATION_REVOKED: [403, 'This invitation has been revoked.'],
  GUEST_PORTAL_DISABLED: [403, 'The guest portal is unavailable.'],
  EVENT_ACCESS_DENIED: [404, 'Event not found.'],
  RSVP_DEADLINE_PASSED: [409, 'The RSVP deadline has passed.'],
  RSVP_HEADCOUNT_EXCEEDED: [422, 'Attendance cannot exceed the invited headcount.'],
  GUEST_HEADCOUNT_CONFLICT: [409, 'The headcount conflicts with existing responses.'],
  GUEST_EMAIL_REQUIRED: [422, 'A guest email address is required.'],

  UPLOADS_DISABLED: [403, 'Uploads are disabled.'],
  INVALID_UPLOAD_TOKEN: [403, 'Invalid upload link.'],
  STORAGE_QUOTA_EXCEEDED: [409, 'Storage quota exceeded.'],
  FILE_TOO_LARGE: [413, 'This file is too large.'],
  UNSUPPORTED_FILE_TYPE: [415, 'Unsupported file type.'],
  INVALID_IMAGE_CONTENT: [422, 'Invalid image content.'],
  UPLOAD_EXPIRED: [409, 'This upload has expired.'],
  UPLOAD_NOT_FOUND: [404, 'Upload not found.'],
  PHOTO_PROCESSING_FAILED: [500, 'Photo processing failed.'],
  PHOTO_NOT_READY: [409, 'The photo is still being processed.'],
  DOWNLOADS_DISABLED: [403, 'Downloads are disabled.'],
  PHOTO_CLEANUP_PENDING: [409, 'Photo cleanup is pending.'],

  RATE_LIMIT_EXCEEDED: [429, 'Please try again later.'],
  EXTERNAL_USAGE_LIMIT_REACHED: [429, 'Service usage limit reached. Please try again later.'],
  EMAIL_PROVIDER_ERROR: [502, 'The email service is unavailable.'],
  EMAIL_SUBMISSION_UNKNOWN: [409, 'Email submission could not be confirmed.'],
  GOOGLE_PLACES_UNAVAILABLE: [502, 'Vendor discovery is temporarily unavailable.'],
  STORAGE_PROVIDER_ERROR: [502, 'The storage service is unavailable.'],
  INVALID_YOUTUBE_URL: [422, 'Invalid YouTube URL.'],
  SERVICE_UNAVAILABLE: [503, 'Service temporarily unavailable. Please try again later.'],
  INTERNAL_SERVER_ERROR: [500, 'Something went wrong. Please try again later.'],
} as const;

export type ErrorCode = keyof typeof errorCatalogue;
export type FieldError = { field: string; message: string };

export class AppError extends Error {
  constructor(
    readonly code: ErrorCode,
    readonly options: { details?: FieldError[]; retryAfterSeconds?: number } = {},
  ) {
    super(errorCatalogue[code][1]);
  }
}

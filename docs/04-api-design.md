# REST API DESIGN DOCUMENT

# Plan My Marriage

**Document version:** 1.0  
**API version:** V1  
**Product release:** V1  
**Document status:** Pending review  
**Product owner:** Aditya Nuwal  
**Architecture:** Modular Monolith  
**Backend:** Next.js Route Handlers + Node.js  
**Database:** MongoDB Atlas + Mongoose  
**Last updated:** 15 December 2026

---

# 1. Introduction

Plan My Marriage is a collaborative wedding management application that allows couples and their families to plan and manage weddings through a shared workspace.

The application also provides an account-free guest portal for wedding invitations, RSVPs, event information, photographs and livestreams.

The REST API will act as the communication layer between the frontend, backend business modules, database and external services.

This document defines the API endpoints, request and response structures, authentication requirements, permissions, validation rules, business logic and error-handling mechanisms required to implement V1.

## 1.1. Purpose

- Define the complete REST API structure.
- Establish consistent request and response formats.
- Define authentication and authorisation workflows.
- Specify module-wise API endpoints.
- Define input validation and business rules.
- Establish database operations and transaction boundaries.
- Define external service integration workflows.
- Handle important edge cases and failures.
- Provide a direct reference for backend and frontend implementation.

This document also includes essential module-level implementation logic so that a separate Low-Level Design Document is not required.

## 1.2. Reference documents

| Document | Version | Status |
|---|---|---|
| Product Requirements Document | 1.1 | Approved |
| System Design & Architecture Document | 1.0 | Approved |
| Database Design Document | 1.0 | Approved |
| REST API Design Document | 1.0 | Pending review |
| UI/UX Design Document | 1.0 | Upcoming |

---

# 2. API Technology Stack

| Component | Technology |
|---|---|
| Backend framework | Next.js |
| API implementation | Next.js Route Handlers |
| Backend runtime | Node.js |
| Language | TypeScript |
| API architecture | REST |
| Data format | JSON |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Request validation | Zod |
| Authentication | Custom JWT authentication |
| Token storage | Secure HTTP-only cookies |
| Object storage | Cloudflare R2 |
| Image processing | Sharp |
| Email provider | Resend |
| Vendor discovery | Google Places API |
| Livestream | YouTube Embed |
| Application hosting | Vercel |

The application shall not use Express, GraphQL, tRPC or Server Actions for business mutations.

---

# 3. API Design Principles

## 3.1. Simplicity

- Use standard REST conventions.
- Maintain predictable endpoint names.
- Avoid unnecessary endpoints.
- Avoid complex request structures.
- Reuse common validation and response utilities.

## 3.2. Security

- Authenticate protected requests.
- Validate current user permissions.
- Enforce wedding-level data isolation.
- Validate all incoming data.
- Restrict guest and QR access.
- Protect sensitive credentials.
- Prevent unauthorised database operations.

## 3.3. Consistency

- Maintain common response formats.
- Use consistent HTTP status codes.
- Follow consistent naming conventions.
- Use predictable pagination and filtering.
- Return meaningful error messages.

## 3.4. Maintainability

- Keep Route Handlers lightweight.
- Separate business logic from HTTP handling.
- Reuse business services across related modules.
- Keep external integration logic isolated.
- Maintain TypeScript request and response types.

## 3.5. Cost efficiency

- Limit unnecessary external API calls.
- Avoid retrieving unnecessary database fields.
- Use pagination for large datasets.
- Upload photographs directly to Cloudflare R2.
- Send emails through bounded batches.
- Enforce external service usage limits.

---

# 4. API Base URL and Versioning

## 4.1. Base path

All application APIs shall use the following base path:

```text
/api/v1
```

## 4.2. Environment examples

| Environment | Base URL |
|---|---|
| Local development | http://localhost:3000/api/v1 |
| Preview | Configured preview deployment URL + /api/v1 |
| Production | Configured production domain + /api/v1 |

The production domain shall be finalised before deployment.

## 4.3. Versioning rules

- V1 endpoints shall remain under `/api/v1`.
- Backward-compatible improvements may be introduced within V1.
- Significant breaking changes may require a new API version.
- API versioning is independent of documentation versioning and product release versioning.

For example, Product Release V2 does not automatically require `/api/v2`.

---

# 5. API Naming Conventions

## 5.1. Resource naming

Resource names shall use lowercase plural nouns, except singleton resources such as the current wedding.

Examples:

```http
GET /api/v1/events
GET /api/v1/tasks
GET /api/v1/expenses
GET /api/v1/wedding
```

## 5.2. Resource identifiers

Resource identifiers shall be passed through URL parameters.

```http
GET /api/v1/events/:eventId
PATCH /api/v1/tasks/:taskId
DELETE /api/v1/expenses/:expenseId
```

Identifiers shall be validated before database access.

## 5.3. Action endpoints

Action-specific endpoints may be used when an operation does not represent ordinary resource creation or modification.

Examples:

```http
POST /api/v1/auth/login
POST /api/v1/wedding/archive
POST /api/v1/wedding/reopen
POST /api/v1/invitations/send
POST /api/v1/gallery/photos/:photoId/approve
```

## 5.4. JSON naming

JSON request and response fields shall use camelCase.

Examples:

- weddingId
- guestGroupId
- invitedCount
- amountPaise
- createdAt
- paymentDate

## 5.5. Identifier representation

MongoDB ObjectIds shall be represented as strings in API responses.

Database `_id` fields shall normally be exposed as `id`.

Mongoose-specific internal fields shall not be exposed unnecessarily.

---

# 6. HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Create resources or initiate operations |
| PATCH | Partially update existing resources |
| PUT | Replace a complete configuration or relationship set |
| DELETE | Delete resources or revoke access |

GET endpoints shall not intentionally modify business records.

PATCH requests shall update only the fields explicitly provided.

Unknown or protected fields shall be rejected rather than passed directly to MongoDB.

---

# 7. Standard Request Structure

## 7.1. Request headers

Most JSON requests shall use:

```http
Content-Type: application/json
Accept: application/json
```

Authentication cookies shall be sent automatically by the browser for same-origin requests.

Sensitive authentication tokens shall not need to be manually accessed by frontend JavaScript.

## 7.2. Example request

```http
POST /api/v1/tasks
Content-Type: application/json
```

```json
{
  "title": "Finalise photographer",
  "priority": "high",
  "dueDate": "2027-01-15",
  "assignedToMemberId": "<memberId>"
}
```

## 7.3. Server-controlled fields

The following fields shall normally be controlled by the backend:

- id
- weddingId
- createdBy
- updatedBy
- createdAt
- updatedAt
- processingStatus
- moderation metadata
- authentication token fields
- internal concurrency fields

The frontend shall not be permitted to assign arbitrary values to these fields.

---

# 8. Standard Response Structure

## 8.1. Successful response

```json
{
  "success": true,
  "data": {
    "id": "<taskId>",
    "title": "Finalise photographer",
    "status": "pending"
  }
}
```

## 8.2. Successful response with a message

```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "id": "<taskId>"
  }
}
```

## 8.3. Successful list response

```json
{
  "success": true,
  "data": [
    {
      "id": "<taskId>",
      "title": "Finalise photographer",
      "status": "pending"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 25,
    "total": 120,
    "totalPages": 5,
    "hasNextPage": true
  }
}
```

## 8.4. Error response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please provide valid information.",
    "details": [
      {
        "field": "title",
        "message": "Task title is required."
      }
    ]
  }
}
```

## 8.5. Deletion response

```json
{
  "success": true,
  "message": "Task deleted successfully."
}
```

For operations requiring multiple cleanup steps, the API may return a processing state rather than claiming that deletion has already completed.

## 8.6. Response guidelines

- Never expose passwords or password hashes.
- Never expose raw refresh tokens.
- Never expose private database configuration.
- Never expose unnecessary internal fields.
- Never expose internal stack traces.
- Return only information required by the frontend.
- Use separate response projections for organisers and guests.
- Authentication and guest-access cookies shall be issued through HTTP headers rather than JSON response bodies.

---

# 9. HTTP Status Codes

| Status code | Meaning | Example |
|---|---|---|
| 200 | Successful operation | Retrieve or update task |
| 201 | Resource created | Create event |
| 202 | Operation accepted but incomplete | Wedding deletion or pending processing |
| 400 | Malformed request | Invalid JSON |
| 401 | Authentication required | Expired access token |
| 403 | Operation forbidden | Manager attempts to remove organiser |
| 404 | Resource not found or inaccessible | Event belonging to another wedding |
| 409 | Business conflict | Attempt to add third Admin |
| 413 | Payload too large | Oversized CSV import |
| 415 | Unsupported media type | Unsupported file format |
| 422 | Validation failed | RSVP exceeds invited headcount |
| 429 | Usage limit exceeded | Too many vendor searches |
| 500 | Unexpected internal error | Unhandled database failure |
| 502 | External service failure | Google Places request fails |
| 503 | Service temporarily unavailable | Database temporarily inaccessible |

Returning 404 for inaccessible wedding resources helps avoid exposing the existence of another wedding's private records.

---

# 10. Pagination, Filtering and Sorting

## 10.1. Pagination

V1 shall use simple page-based pagination for ordinary application lists.

```http
GET /api/v1/tasks?page=1&limit=25
```

Proposed initial defaults:

| Parameter | Default |
|---|---:|
| page | 1 |
| limit | 25 |
| Maximum limit | 100 |

Gallery pagination may use a smaller default page size.

These values shall remain configurable.

## 10.2. Filtering

Examples:

```http
GET /api/v1/tasks?status=pending

GET /api/v1/tasks?priority=high

GET /api/v1/expenses?categoryId=<categoryId>

GET /api/v1/guests?side=bride

GET /api/v1/vendors?bookingStatus=booked
```

Multiple supported filters may be combined.

## 10.3. Searching

```http
GET /api/v1/guests?search=Sharma
GET /api/v1/vendors?search=photographer
GET /api/v1/tasks?search=decoration
```

Search values shall be length-limited, validated and safely handled before MongoDB queries are executed.

## 10.4. Sorting

```http
GET /api/v1/expenses?sortBy=paymentDate&sortOrder=desc
```

Supported sorting fields shall be explicitly defined for each module.

Arbitrary database field names and MongoDB query operators shall not be accepted.

A stable secondary sort using the resource ID shall be applied when necessary.

---

# 11. API Data Conventions

| Data | API representation |
|---|---|
| Resource ID | String |
| Timestamp | ISO 8601 UTC string |
| Calendar-only date | YYYY-MM-DD |
| Monetary amount | Integer paise |
| Currency | INR |
| Boolean | true or false |
| Language | en or hi |
| Enumeration | Machine-readable string |
| Optional field | Omitted or null, depending on contract |

## 11.1. Date example

```json
{
  "weddingDate": "2027-02-20",
  "startAt": "2027-02-19T13:30:00Z",
  "timezone": "Asia/Kolkata"
}
```

## 11.2. Monetary example

```json
{
  "amountPaise": 2500000
}
```

The frontend shall display this amount as ₹25,000.

## 11.3. PATCH behaviour

- Omitted fields remain unchanged.
- Explicit null values may clear nullable fields.
- Required fields cannot be cleared.
- Read-only fields cannot be modified.
- Unknown fields shall be rejected.
- Cross-field validation shall consider the existing record and the requested changes together.

---

# 12. Authentication and Access Types

The application shall support four API access categories.

| Access type | Description |
|---|---|
| Public | No authentication required |
| Authenticated user | Registered organiser account |
| Wedding organiser | Active Admin or Manager membership |
| Restricted visitor | Guest invitation or QR upload access |

## 12.1. Access notation

The endpoint tables in this document use the following access labels.

| Label | Meaning |
|---|---|
| Public | Unauthenticated access permitted |
| User | Authenticated and verified user |
| Organiser | Active Admin or Manager |
| Admin | Active Admin only |
| Guest | Valid restricted guest session |
| QR | Valid restricted QR upload session |
| Visitor | Guest or QR access, subject to upload permissions |
| Media access | Organiser or Guest with permission for the requested image |

Public authentication endpoints may still require a valid verification, recovery or invitation token.

## 12.2. Wedding-level access

The backend shall determine the organiser's wedding through their verified membership.

Ordinary organiser APIs shall not require the frontend to provide a weddingId.

For example:

```http
GET /api/v1/expenses
```

The backend automatically retrieves expenses belonging to the authenticated organiser's wedding.

## 12.3. Archived wedding access

Archived weddings shall allow authorised read operations.

Ordinary write operations shall return a `WEDDING_ARCHIVED` error.

Exceptions include:

- Reopening the wedding.
- Revoking guest access.
- Revoking upload credentials.
- Removing exposed private content.
- Deleting the wedding.

These exceptions shall remain subject to the appropriate permissions.

---

# 13. Backend Request Lifecycle

Every protected API request shall follow a consistent processing pattern.

```text
Incoming HTTP Request
          │
          ▼
Validate Request Format
          │
          ▼
Authenticate Request
          │
          ▼
Verify Current Session
          │
          ▼
Resolve Wedding Membership
          │
          ▼
Check Permissions and Lifecycle
          │
          ▼
Validate Request Data with Zod
          │
          ▼
Execute Business Service
          │
          ▼
Repository / External Integration
          │
          ▼
Format API Response
```

Public endpoints shall skip irrelevant membership checks but retain input validation and abuse-prevention controls.

Guest and QR endpoints shall use their own restricted access checks.

---

# 14. Backend Service Structure

The API shall follow the domain-based architecture defined in the SDD.

## 14.1. Example Route Handler structure

```text
src/
├── app/
│   └── api/
│       └── v1/
│           └── tasks/
│               ├── route.ts
│               └── [taskId]/
│                   └── route.ts
│
└── modules/
    └── tasks/
        ├── task.model.ts
        ├── task.repository.ts
        ├── task.service.ts
        ├── task.validation.ts
        └── task.types.ts
```

## 14.2. Layer responsibilities

| Layer | Responsibility |
|---|---|
| Route Handler | HTTP request and response |
| Authentication helper | Verify identity and credentials |
| Authorisation helper | Verify access and permissions |
| Zod schema | Validate incoming data |
| Business service | Apply business rules |
| Repository | Execute database operations |
| Mongoose model | Define document structure |
| Infrastructure adapter | Communicate with external services |

## 14.3. Example Route Handler

```typescript
export async function POST(request: Request) {
  return handleApiRequest(async () => {
    const context = await requireOrganiser(request);

    const body = await request.json();

    const input = createTaskSchema.parse(body);

    const task = await taskService.create(
      context,
      input
    );

    return successResponse(task, 201);
  });
}
```

This is an illustrative implementation pattern.

The task service remains responsible for business rules, wedding lifecycle checks and database consistency.

---

# 15. Authentication APIs

**Module:** Authentication  
**Base path:** `/api/v1/auth`

## 15.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /auth/register | Public | Register an organiser |
| POST | /auth/verify-email | Public | Verify email |
| POST | /auth/resend-verification | Public | Request new verification email |
| POST | /auth/login | Public | Authenticate user |
| POST | /auth/refresh | Refresh cookie | Rotate refresh token |
| POST | /auth/logout | Session cookie | Logout |
| POST | /auth/forgot-password | Public | Request password reset |
| POST | /auth/reset-password | Public | Reset password |
| POST | /auth/change-password | User | Change password |
| GET | /auth/me | User | Retrieve current account and membership |

All paths in endpoint tables are relative to `/api/v1`.

## 15.2. Register user

```http
POST /auth/register
```

Request:

```json
{
  "name": "Arjun Sharma",
  "email": "arjun@example.com",
  "password": "<password>",
  "preferredLanguage": "en"
}
```

Required fields:

- name
- email
- password

Optional fields:

- preferredLanguage

Business logic:

1. Validate the request.
2. Normalise the email.
3. Check whether the account already exists.
4. Hash the password using an approved hashing library.
5. Create the user document.
6. Generate a single-use email verification token.
7. Store its hash in verification_tokens.
8. Send a verification email through Resend.
9. Return the appropriate registration response.

Response:

```json
{
  "success": true,
  "message": "Please verify your email address.",
  "data": {
    "emailVerificationRequired": true
  }
}
```

If email delivery fails after account creation, the account shall remain recoverable through the resend-verification flow.

The response should not unnecessarily disclose whether a particular email address is already registered.

## 15.3. Verify email

```http
POST /auth/verify-email
```

Request:

```json
{
  "token": "<verificationToken>"
}
```

Business logic:

- Hash the supplied token.
- Find a valid email verification record.
- Verify expiration and single-use restrictions.
- Update the user's emailVerifiedAt.
- Consume the token atomically with the account update.
- Return success.

## 15.4. Resend verification

```http
POST /auth/resend-verification
```

Request:

```json
{
  "email": "arjun@example.com"
}
```

The API shall apply rate limits and return a generic response to reduce account enumeration.

## 15.5. Login

```http
POST /auth/login
```

Request:

```json
{
  "email": "arjun@example.com",
  "password": "<password>"
}
```

Business logic:

1. Validate the request.
2. Check login attempt limits.
3. Find the user by normalised email.
4. Verify password.
5. Verify account status.
6. Verify email status.
7. Create a refresh session.
8. Generate access and refresh tokens.
9. Set secure HTTP-only cookies.
10. Retrieve current wedding membership.

Response:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "<userId>",
      "name": "Arjun Sharma",
      "email": "arjun@example.com",
      "preferredLanguage": "en"
    },
    "membership": {
      "id": "<memberId>",
      "weddingId": "<weddingId>",
      "role": "admin"
    },
    "onboardingRequired": false
  }
}
```

For users without a wedding, membership shall be null and onboardingRequired shall be true.

## 15.6. Refresh access token

```http
POST /auth/refresh
```

No request body is required.

The refresh token shall be retrieved from its HTTP-only cookie.

Business logic:

1. Validate the refresh token.
2. Find the associated session.
3. Check session expiration and revocation.
4. Compare the token hash.
5. Verify current account status.
6. Generate a new access token.
7. Generate a new refresh token.
8. Atomically rotate the refresh token record.
9. Set updated cookies.
10. Return success.

The refresh session has an absolute seven-day lifetime from login.

Refresh rotation shall not extend that absolute expiration.

Concurrent refresh requests must be coordinated to avoid invalidating legitimate sessions.

## 15.7. Logout

```http
POST /auth/logout
```

Business logic:

- Identify the associated session where possible.
- Revoke the refresh session.
- Clear authentication cookies.
- Return success.

Repeated logout requests should remain safe.

## 15.8. Forgot password

```http
POST /auth/forgot-password
```

Request:

```json
{
  "email": "arjun@example.com"
}
```

The API shall return a generic response regardless of whether the account exists.

```json
{
  "success": true,
  "message": "If an eligible account exists, a password reset email will be sent."
}
```

## 15.9. Reset password

```http
POST /auth/reset-password
```

Request:

```json
{
  "token": "<passwordResetToken>",
  "newPassword": "<newPassword>"
}
```

Business logic:

- Verify token purpose and expiration.
- Hash the new password.
- Update the account.
- Consume the reset token.
- Revoke existing authentication sessions.
- Require the user to log in again.

## 15.10. Change password

```http
POST /auth/change-password
```

Request:

```json
{
  "currentPassword": "<currentPassword>",
  "newPassword": "<newPassword>"
}
```

The current password must be verified before changing it.

Existing sessions shall be revoked following the password change.

## 15.11. Current user

```http
GET /auth/me
```

Returns:

- User identity.
- Email verification status.
- Language preference.
- Current membership.
- Role.
- Wedding lifecycle status, when associated.
- Onboarding requirement.

Sensitive authentication records shall not be returned.

## 15.12. Database dependencies

- users
- refresh_tokens
- verification_tokens
- wedding_members
- weddings
- usage_counters

---

# 16. JWT and Session Management

## 16.1. Token configuration

| Credential | Validity |
|---|---|
| Access JWT | 15 minutes |
| Refresh session | 7 days |
| Guest session | Configurable |
| QR session | Configurable |

## 16.2. Cookie configuration

Proposed cookie names:

| Cookie | Purpose |
|---|---|
| pmm_access | Organiser access JWT |
| pmm_refresh | Organiser refresh credential |
| pmm_guest | Restricted guest session |
| pmm_upload | Restricted QR upload session |

Cookies shall use:

- HttpOnly.
- Secure in production.
- Appropriate SameSite configuration.
- Appropriate expiration.
- Restricted paths where practical.

The organiser access token and restricted visitor sessions shall use distinct purposes and verification rules.

Guest credentials must never be accepted as organiser credentials.

## 16.3. Access JWT contents

Example logical payload:

```json
{
  "sub": "<userId>",
  "sid": "<sessionId>",
  "type": "access",
  "iat": 1797314400,
  "exp": 1797315300
}
```

Role and wedding access shall not rely exclusively on JWT claims.

The backend shall verify current membership and session validity.

## 16.4. Frontend refresh handling

```text
Protected API request
          │
          ▼
Access token expired
          │
          ▼
POST /auth/refresh
          │
          ├── Success → Retry original request
          │
          └── Failure → Redirect to login
```

The frontend should coordinate refresh operations so multiple simultaneous requests do not trigger competing token rotations.

An original request shall only be automatically replayed when its previous authentication failure guarantees that the business operation was not executed.

Unknown network outcomes shall not trigger unsafe duplicate mutations.

---

# 17. User Profile APIs

**Module:** User Profile  
**Base path:** `/users`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| PATCH | /users/me | User | Update personal profile |

## 17.1. Update profile

Request:

```json
{
  "name": "Arjun Sharma",
  "phoneNumber": "<phoneNumber>",
  "preferredLanguage": "hi"
}
```

Editable fields:

- name
- phoneNumber
- preferredLanguage

The following fields shall not be directly editable through this endpoint:

- email
- passwordHash
- account status
- role
- wedding membership

Changing registered email addresses is not part of the initial V1 API scope.

Password changes shall use the dedicated authentication endpoint.

---

# 18. Wedding Management APIs

**Module:** Wedding  
**Base path:** `/wedding`

## 18.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /wedding | User without membership | Create wedding |
| GET | /wedding | Organiser | Retrieve wedding details |
| PATCH | /wedding | Admin | Update core wedding information |
| POST | /wedding/archive | Admin | Archive wedding |
| POST | /wedding/reopen | Admin | Reopen archived wedding |
| DELETE | /wedding | Admin | Initiate wedding deletion |
| GET | /wedding/deletion | Deletion-authorised Admin | Retrieve deletion progress |
| POST | /wedding/deletion/retry | Deletion-authorised Admin | Resume incomplete deletion |

## 18.2. Create wedding

```http
POST /wedding
```

Request:

```json
{
  "brideName": "Ananya",
  "groomName": "Arjun",
  "weddingDate": "2027-02-20",
  "location": {
    "city": "Jaipur",
    "state": "Rajasthan",
    "country": "India"
  },
  "timezone": "Asia/Kolkata",
  "description": "Celebrating our wedding with family and friends."
}
```

Required:

- brideName
- groomName
- weddingDate
- location.city
- location.country

The timezone defaults to Asia/Kolkata.

Business logic:

1. Verify account and absence of active wedding membership.
2. Validate wedding information.
3. Create wedding document.
4. Create Admin membership with adminSlot 1.
5. Initialise website, gallery and invitation settings.
6. Initialise storage usage.
7. Create default expense categories.
8. Commit the database transaction.
9. Return the wedding and membership.

Wedding creation shall be transactional to prevent partially created workspaces.

## 18.3. Update wedding

```http
PATCH /wedding
```

Request:

```json
{
  "weddingDate": "2027-02-21",
  "location": {
    "city": "Udaipur",
    "state": "Rajasthan",
    "country": "India"
  }
}
```

Editable fields:

- brideName
- groomName
- weddingDate
- description
- location
- timezone
- coverPhotoId
- status

Archived status shall be managed only through the archive endpoint.

Changing timezone shall not silently reinterpret already stored event timestamps.

## 18.4. Archive wedding

```http
POST /wedding/archive
```

Request:

```json
{
  "confirm": true
}
```

Business logic:

- Verify Admin permission.
- Verify wedding is not being deleted.
- Validate the wedding lifecycle transition.
- Mark wedding as archived.
- Record archivedAt and archivedBy.
- Prevent subsequent ordinary write operations.
- Reject new guest RSVPs and uploads.

Existing invitation access may remain available in read-only mode.

Pending external operations shall recheck wedding state before further processing.

## 18.5. Reopen wedding

```http
POST /wedding/reopen
```

Request:

```json
{
  "status": "completed"
}
```

Allowed target statuses:

- planning
- ongoing
- completed

Reopening restores permitted application operations but shall not automatically recreate revoked guest or QR credentials.

## 18.6. Delete wedding

```http
DELETE /wedding
```

Request:

```json
{
  "confirm": true,
  "password": "<currentPassword>"
}
```

Business logic:

1. Verify Admin permission.
2. Re-authenticate the Admin.
3. Mark the wedding as being deleted.
4. Block ordinary access and modification.
5. Revoke guest and QR credentials.
6. Cancel pending email operations.
7. Remove associated R2 media.
8. Remove wedding-specific database records.
9. Remove wedding memberships.
10. Remove the wedding after successful cleanup.

If the operation cannot finish within the request execution limit:

```json
{
  "success": true,
  "data": {
    "status": "deleting",
    "cleanupPending": true
  }
}
```

HTTP status: 202.

The deletion progress and retry endpoints shall remain accessible only to the Admin who is authorised to complete the deletion.

Required deletion state must be preserved until cleanup finishes.

No untracked background deletion process shall be assumed.

## 18.7. Database dependencies

- weddings
- wedding_members
- expense_categories
- All wedding-specific collections during deletion
- Cloudflare R2 during media cleanup

---

# 19. Team Management APIs

**Module:** Wedding Team  
**Base path:** `/team`

## 19.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /team/members | Organiser | List wedding organisers |
| GET | /team/members/:memberId | Organiser | Retrieve member details |
| PATCH | /team/members/:memberId | Admin | Modify member role or relationship |
| DELETE | /team/members/:memberId | Admin | Remove organiser |
| GET | /team/invitations | Admin | List organiser invitations |
| POST | /team/invitations | Admin | Invite organiser |
| POST | /team/invitations/:invitationId/resend | Admin | Resend invitation |
| DELETE | /team/invitations/:invitationId | Admin | Revoke invitation |
| POST | /team/invitations/resolve | Public | Validate invitation token |
| POST | /team/invitations/accept | User | Accept invitation |
| POST | /team/invitations/decline | User | Decline invitation |

## 19.2. Invite organiser

```http
POST /team/invitations
```

Request:

```json
{
  "email": "sister@example.com",
  "role": "manager",
  "relationship": "Sister"
}
```

Business logic:

- Verify Admin permission.
- Validate email and role.
- Prevent duplicate pending invitations.
- Check existing membership where applicable.
- Check current Admin capacity.
- Generate an invitation token.
- Store its hash.
- Send an invitation email.
- Return invitation status.

A pending Admin invitation does not guarantee that an Admin slot will still be available when accepted.

## 19.3. Resolve organiser invitation

```http
POST /team/invitations/resolve
```

Request:

```json
{
  "token": "<organiserInvitationToken>"
}
```

Returns limited information required by the invitation page:

- Wedding display name.
- Proposed role.
- Invited email, appropriately masked where needed.
- Invitation validity.

It shall not expose the internal wedding workspace.

## 19.4. Accept invitation

```http
POST /team/invitations/accept
```

Request:

```json
{
  "token": "<organiserInvitationToken>"
}
```

Business logic:

1. Verify authenticated and email-verified user.
2. Verify invitation token.
3. Verify that the account matches the invited email.
4. Check invitation expiration and status.
5. Check absence of another active wedding membership.
6. Check wedding lifecycle.
7. Allocate an Admin slot if required.
8. Create or reactivate membership.
9. Mark invitation as accepted.
10. Commit the database transaction.

## 19.5. Update member

```http
PATCH /team/members/:memberId
```

Request:

```json
{
  "role": "admin",
  "relationship": "Bride"
}
```

Business rules:

- Maximum two Admins.
- Minimum one Admin.
- Admin slots must be unique.
- Role changes shall take effect immediately.
- Membership changes shall coordinate through the wedding consistencyVersion.
- The target member must belong to the same wedding.

## 19.6. Remove member

```http
DELETE /team/members/:memberId
```

Business logic:

- Verify Admin permission.
- Prevent removal of the last Admin.
- Mark membership as removed.
- Release its Admin slot.
- Unassign incomplete tasks.
- Clear event coordinator assignments.
- Remove selected guest-facing contact references.
- Preserve historical record attribution.

The removed organiser shall immediately lose wedding access.

Their user account does not need to be deleted.

## 19.7. Resend and revoke invitations

Resending shall generate a new organiser invitation credential when necessary and invalidate the previous credential.

Revocation shall change the invitation status so the old link can no longer be accepted.

## 19.8. Database dependencies

- users
- weddings
- wedding_members
- organiser_invitations
- tasks
- events
- email_sends

---

# 20. Dashboard APIs

**Module:** Dashboard  
**Base path:** `/dashboard`

## 20.1. Endpoint

```http
GET /dashboard
```

Access: Organiser.

A single dashboard endpoint shall provide the primary information required by the dashboard screen.

## 20.2. Example response

```json
{
  "success": true,
  "data": {
    "wedding": {
      "brideName": "Ananya",
      "groomName": "Arjun",
      "weddingDate": "2027-02-20",
      "daysRemaining": 67,
      "status": "planning"
    },
    "expenses": {
      "totalPaise": 84000000,
      "categoryBreakdown": [
        {
          "categoryId": "<categoryId>",
          "name": "Venue",
          "amountPaise": 35000000
        }
      ]
    },
    "tasks": {
      "total": 50,
      "pending": 8,
      "inProgress": 4,
      "completed": 38,
      "overdue": 3,
      "completionPercentage": 76
    },
    "guests": {
      "totalGroups": 120,
      "totalInvited": 350
    },
    "events": {
      "total": 8,
      "upcoming": []
    },
    "eventAttendance": [],
    "myTasks": [],
    "upcomingDeadlines": []
  }
}
```

## 20.3. Business logic

Dashboard Service shall retrieve:

- Wedding identity and countdown.
- Event statistics.
- Task statistics.
- Current user's assigned tasks.
- Upcoming task deadlines.
- Expense totals.
- Category-wise expenses.
- Guest group counts.
- Total invited headcount.
- Event-specific RSVP summaries.

Only bounded lists shall be returned for dashboard previews.

Full lists shall be retrieved from their respective module APIs.

## 20.4. Calculation rules

- Expense totals shall be calculated from expenses.
- Task completion shall be based on completed tasks divided by total tasks.
- Overdue tasks shall be a subset of incomplete tasks.
- Wedding countdown shall use the wedding timezone.
- Guest counts shall be calculated from invitation groups.
- Confirmed event attendance shall not be presented as unique wedding attendance across multiple events.
- A wedding without data shall return valid empty states and zero totals.

No separate dashboard collection is required.

---

# 21. Event Management APIs

**Module:** Events  
**Base path:** `/events`

## 21.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /events | Organiser | List events |
| POST | /events | Organiser | Create event |
| GET | /events/:eventId | Organiser | Retrieve event details |
| PATCH | /events/:eventId | Organiser | Update event |
| DELETE | /events/:eventId | Organiser | Delete event |
| GET | /events/:eventId/summary | Organiser | Retrieve event statistics |
| GET | /events/:eventId/guests | Organiser | Retrieve event guest list |
| GET | /events/:eventId/dependencies | Organiser | Preview deletion impact |

## 21.2. Create event

```http
POST /events
```

Request:

```json
{
  "name": "Sangeet",
  "templateKey": "sangeet",
  "description": "Music and dance celebration.",
  "startAt": "2027-02-19T13:30:00Z",
  "endAt": "2027-02-19T17:30:00Z",
  "venue": {
    "name": "Royal Gardens",
    "address": "Jaipur, Rajasthan",
    "mapsUrl": "<mapsUrl>"
  },
  "dressCode": "Traditional",
  "guestInstructions": "Please arrive before the ceremony.",
  "coordinatorMemberId": "<memberId>"
}
```

Required:

- name
- startAt

Optional:

- All other fields shown above.

Default status: upcoming.

## 21.3. Event response

```json
{
  "success": true,
  "data": {
    "id": "<eventId>",
    "name": "Sangeet",
    "status": "upcoming",
    "startAt": "2027-02-19T13:30:00Z",
    "endAt": "2027-02-19T17:30:00Z",
    "venue": {
      "name": "Royal Gardens",
      "address": "Jaipur, Rajasthan"
    },
    "coordinator": {
      "id": "<memberId>",
      "name": "Priya Sharma"
    },
    "livestream": null
  }
}
```

## 21.4. Supported filters

- status
- startDate
- endDate
- search

Default sorting: startAt ascending.

## 21.5. Update event

Editable fields:

- name
- description
- templateKey
- startAt
- endAt
- venue
- dressCode
- guestInstructions
- coordinatorMemberId
- coverPhotoId
- status

Livestream configuration shall use the dedicated livestream endpoints.

## 21.6. Event summary

```http
GET /events/:eventId/summary
```

Returns:

```json
{
  "success": true,
  "data": {
    "tasks": {
      "total": 15,
      "completed": 10
    },
    "expenses": {
      "totalPaise": 12500000
    },
    "vendors": {
      "total": 4,
      "booked": 3
    },
    "guests": {
      "invitedCount": 200,
      "confirmedCount": 150,
      "pendingGroups": 12,
      "declinedGroups": 5
    }
  }
}
```

Detailed related records may be retrieved using existing filtered task, expense and vendor APIs.

## 21.7. Event deletion

Before deleting an event, the frontend may retrieve its dependencies.

```http
GET /events/:eventId/dependencies
```

Returns counts of:

- Associated tasks.
- Expenses.
- Vendors.
- Guest assignments.
- Gallery photographs.
- Cover images.

Deletion request:

```json
{
  "confirm": true
}
```

Deletion rules:

- Preserve tasks and expenses by safely removing their event references.
- Remove event references from vendors.
- Require guest event assignments to be resolved.
- Block deletion while private photographs or cover images remain unresolved.
- Prevent accidental conversion of private event photos into general wedding photos.
- Recommend cancellation instead of deletion when retaining historical information is important.

---

# 22. Task Management APIs

**Module:** Tasks  
**Base path:** `/tasks`

## 22.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /tasks | Organiser | List and filter tasks |
| POST | /tasks | Organiser | Create task |
| GET | /tasks/:taskId | Organiser | Retrieve task |
| PATCH | /tasks/:taskId | Organiser | Update or reassign task |
| DELETE | /tasks/:taskId | Organiser | Delete task |
| GET | /tasks/my | Organiser | Retrieve assigned tasks |

## 22.2. Create task

Request:

```json
{
  "title": "Finalise photographer",
  "description": "Compare photography packages.",
  "eventId": "<eventId>",
  "assignedToMemberId": "<memberId>",
  "priority": "high",
  "dueDate": "2027-01-15",
  "notes": "Discuss with both families."
}
```

Required: title.

Defaults:

| Field | Value |
|---|---|
| priority | medium |
| status | pending |
| assignedToMemberId | null |
| eventId | null |

## 22.3. Supported filters

```http
GET /tasks?status=pending
GET /tasks?priority=high
GET /tasks?eventId=<eventId>
GET /tasks?assignedToMemberId=<memberId>
GET /tasks?overdue=true
GET /tasks?unassigned=true
GET /tasks?search=photographer
```

Supported sorting:

- createdAt
- updatedAt
- dueDate
- priority, using an explicit priority order

## 22.4. Update task

```http
PATCH /tasks/:taskId
```

Request:

```json
{
  "status": "completed"
}
```

Supported editable fields:

- title
- description
- eventId
- assignedToMemberId
- priority
- dueDate
- status
- notes

## 22.5. Status transition

| New status | Backend behaviour |
|---|---|
| pending | Clear completion information |
| in_progress | Clear completion information |
| completed | Set completedAt and completedBy |

Repeating an already completed status shall not unnecessarily overwrite the original completion timestamp.

## 22.6. Business rules

- A task may have one assignee.
- An assignee must be an active member of the same wedding.
- Tasks may remain unassigned.
- Event association is optional.
- Completed tasks cannot be overdue.
- Overdue status is calculated using the wedding timezone.
- All organisers may manage shared tasks.
- Task changes do not trigger automated notifications in V1.

## 22.7. My Tasks

```http
GET /tasks/my?status=pending
```

The backend shall use the authenticated user's current membership ID.

The frontend does not need to provide the current user ID.

## 22.8. Database dependencies

- tasks
- events
- wedding_members
- weddings

---

# 23. Expense Category APIs

**Module:** Expense Categories  
**Base path:** `/expense-categories`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /expense-categories | Organiser | List categories |
| POST | /expense-categories | Organiser | Create custom category |
| PATCH | /expense-categories/:categoryId | Organiser | Update category |
| DELETE | /expense-categories/:categoryId | Organiser | Delete unused category |

## 23.1. Create category

```json
{
  "name": "Wedding Jewellery"
}
```

The backend shall generate normalizedName and enforce uniqueness within the wedding.

## 23.2. Update category

```json
{
  "name": "Bridal Jewellery",
  "isActive": true
}
```

Predefined categories retain their internal defaultKey for localisation.

## 23.3. Delete category

- Unused custom categories may be deleted.
- Categories referenced by expenses cannot be permanently deleted.
- Referenced categories may be deactivated.
- Historical expenses shall continue to display their category.

Inactive categories are excluded from new expense selections by default.

---

# 24. Expense Management APIs

**Module:** Expenses  
**Base path:** `/expenses`

## 24.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /expenses | Organiser | List expenses |
| POST | /expenses | Organiser | Record expense |
| GET | /expenses/:expenseId | Organiser | Retrieve expense |
| PATCH | /expenses/:expenseId | Organiser | Update expense |
| DELETE | /expenses/:expenseId | Organiser | Delete expense |
| GET | /expenses/summary | Organiser | Retrieve financial summaries |

## 24.2. Record expense

```json
{
  "title": "Photographer booking advance",
  "amountPaise": 2500000,
  "categoryId": "<categoryId>",
  "paymentDate": "2026-12-15",
  "paidByMemberId": "<memberId>",
  "paidByName": "Arjun Sharma",
  "vendorId": "<vendorId>",
  "eventId": "<eventId>",
  "payeeName": "Royal Wedding Photography",
  "paymentMethod": "upi",
  "notes": "Advance payment."
}
```

Required:

- title
- amountPaise
- categoryId
- paymentDate
- paidByName

If paidByMemberId is provided, the backend shall validate that membership and derive or validate the payer name.

## 24.3. Supported filters

- categoryId
- eventId
- vendorId
- paidByMemberId
- paymentMethod
- fromDate
- toDate
- minAmountPaise
- maxAmountPaise
- search

Default sorting: paymentDate descending.

## 24.4. Expense summary

```http
GET /expenses/summary
```

Optional filters:

```http
GET /expenses/summary?eventId=<eventId>
GET /expenses/summary?fromDate=2026-12-01
```

Response:

```json
{
  "success": true,
  "data": {
    "currency": "INR",
    "totalPaise": 84000000,
    "expenseCount": 32,
    "byCategory": [
      {
        "categoryId": "<categoryId>",
        "name": "Venue",
        "amountPaise": 35000000
      }
    ],
    "byEvent": [],
    "byVendor": []
  }
}
```

Unassigned expenses shall remain included in overall expenditure and may appear under a general wedding grouping.

## 24.5. Update expense

All editable financial and association fields may be updated after validation.

Updated totals shall be derived from existing expense records.

No independent dashboard total needs to be manually adjusted.

## 24.6. Business rules

- Only actual paid expenses are supported.
- Amount must be a positive safe integer.
- All amounts are in paise.
- Categories, events and vendors must belong to the same wedding.
- New expenses cannot use inactive categories.
- Payers need not be registered organisers.
- Deleting a vendor shall not delete its expenses.
- No budgets, payments, settlements or financial approvals are supported.

## 24.7. Database dependencies

- expenses
- expense_categories
- wedding_members
- events
- vendors
- weddings

---

# 25. Vendor Management APIs

**Module:** My Vendors  
**Base path:** `/vendors`

## 25.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /vendors | Organiser | List saved vendors |
| POST | /vendors | Organiser | Add vendor |
| GET | /vendors/:vendorId | Organiser | Retrieve vendor |
| PATCH | /vendors/:vendorId | Organiser | Update vendor |
| DELETE | /vendors/:vendorId | Organiser | Remove vendor |

## 25.2. Create manual vendor

```json
{
  "name": "Royal Wedding Photography",
  "category": "photographer",
  "contactPerson": "Rahul",
  "phoneNumber": "<phoneNumber>",
  "email": "vendor@example.com",
  "address": "Jaipur, Rajasthan",
  "websiteUrl": "<websiteUrl>",
  "eventIds": [
    "<sangeetEventId>",
    "<weddingEventId>"
  ],
  "bookingStatus": "shortlisted",
  "notes": "Package discussion pending.",
  "source": "manual"
}
```

Required:

- name
- category

Defaults:

- bookingStatus: shortlisted
- source: manual
- eventIds: empty array

## 25.3. Booking statuses

- shortlisted
- contacted
- booked
- cancelled

## 25.4. Supported filters

- category
- bookingStatus
- eventId
- source
- search

## 25.5. Vendor details

Vendor details may include a calculated expense summary.

```json
{
  "success": true,
  "data": {
    "id": "<vendorId>",
    "name": "Royal Wedding Photography",
    "category": "photographer",
    "bookingStatus": "booked",
    "expenseSummary": {
      "totalPaise": 2500000,
      "expenseCount": 1
    }
  }
}
```

## 25.6. Delete vendor

The backend shall:

- Preserve existing expense records.
- Remove or clear vendor associations appropriately.
- Preserve historical payee information.
- Delete the saved vendor record.

No external Google Places business listing shall be modified.

---

# 26. Vendor Discovery APIs

**Module:** Discover Vendors

## 26.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /vendors/discover | Organiser | Search Google Places |
| GET | /vendors/discover/:placeId | Organiser | Retrieve additional place details |
| POST | /vendors | Organiser | Save discovered vendor |

## 26.2. Search vendors

```http
GET /vendors/discover?location=Jaipur&category=photographer
```

Query parameters:

| Parameter | Required | Description |
|---|---|---|
| location | No | Defaults to wedding location |
| category | Conditional | Wedding service category |
| search | Conditional | Custom search term |
| pageToken | No | Provider continuation token |

At least one valid category or custom search term shall be required.

## 26.3. Example response

```json
{
  "success": true,
  "data": [
    {
      "placeId": "<googlePlaceId>",
      "name": "Example Photography Studio",
      "address": "Jaipur, Rajasthan",
      "rating": 4.7,
      "reviewCount": 120,
      "mapsUrl": "<googleMapsUrl>",
      "isSaved": false
    }
  ],
  "meta": {
    "nextPageToken": null
  }
}
```

The values above are illustrative.

Provider fields may be unavailable and shall then be omitted or returned as null according to the final response schema.

Required Google attribution shall be included in the interface.

## 26.4. Additional place details

```http
GET /vendors/discover/:placeId
```

May return available:

- Business name.
- Address.
- Rating.
- Review count.
- Phone number.
- Website.
- Google Maps link.

Additional fields shall be requested only when needed.

## 26.5. Save discovered vendor

```http
POST /vendors
```

Request:

```json
{
  "source": "google_places",
  "googlePlaceId": "<googlePlaceId>",
  "name": "Example Photography Studio",
  "category": "photographer",
  "bookingStatus": "shortlisted",
  "notes": "Contact for package details."
}
```

Organiser-maintained information shall be distinguished from provider-supplied data.

External business information shall only be stored or refreshed as permitted by applicable Google Maps Platform policies.

Duplicate saved Place IDs within a wedding shall be rejected.

## 26.6. External request workflow

```text
Validate organiser
        │
        ▼
Validate search parameters
        │
        ▼
Reserve permitted API usage
        │
        ▼
Call Google Places
        │
        ▼
Format permitted results
        │
        ▼
Return vendor information
```

## 26.7. Cost and failure handling

- Search only when the organiser explicitly requests it.
- Do not call Google Places on every keystroke.
- Use limited result counts.
- Request only necessary fields.
- Enforce per-user and global usage limits.
- Protect the Google API key.
- Handle quota exhaustion gracefully.
- Keep My Vendors functional during provider outages.
- Do not repeatedly retry failed provider calls without limits.

The exact Google Places endpoint selection and field masks shall be finalised during integration.

---

# 27. Guest Management APIs

**Module:** Guest Groups  
**Base path:** `/guests`

## 27.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /guests | Organiser | List guest groups |
| POST | /guests | Organiser | Create guest group |
| GET | /guests/:guestGroupId | Organiser | Retrieve group |
| PATCH | /guests/:guestGroupId | Organiser | Update group |
| DELETE | /guests/:guestGroupId | Organiser | Delete group |
| GET | /guests/summary | Organiser | Retrieve guest statistics |
| POST | /guests/import/preview | Organiser | Validate CSV import |
| POST | /guests/import | Organiser | Import validated guest records |
| GET | /guests/:guestGroupId/events | Organiser | Retrieve event assignments |
| PUT | /guests/:guestGroupId/events | Organiser | Replace event assignments |

## 27.2. Create guest group

```json
{
  "name": "Sharma Family",
  "contactName": "Rajesh Sharma",
  "email": "family@example.com",
  "phoneNumber": "<phoneNumber>",
  "invitedCount": 4,
  "side": "bride",
  "preferredLanguage": "hi",
  "notes": "Family friends",
  "eventIds": [
    "<haldiEventId>",
    "<sangeetEventId>",
    "<weddingEventId>"
  ]
}
```

Required:

- name
- invitedCount
- side

eventIds is an optional convenience field.

When provided, the backend shall create the guest group and its pending event response records in a transaction.

## 27.3. Guest response

```json
{
  "success": true,
  "data": {
    "id": "<guestGroupId>",
    "name": "Sharma Family",
    "invitedCount": 4,
    "side": "bride",
    "events": [
      {
        "eventId": "<haldiEventId>",
        "name": "Haldi",
        "status": "attending",
        "confirmedCount": 2
      }
    ]
  }
}
```

This is an organiser response. Organiser-only notes may be included in appropriate organiser views but never in guest-facing responses.

## 27.4. Supported filters

- side
- eventId
- rsvpStatus, when eventId is supplied
- search

## 27.5. Update invited headcount

```http
PATCH /guests/:guestGroupId
```

Request:

```json
{
  "invitedCount": 3
}
```

If an existing RSVP confirms four attendees, the operation shall be rejected.

The organiser must first resolve conflicting RSVP responses.

The headcount update and concurrent RSVP operations shall coordinate through the guest group document.

## 27.6. Replace event assignments

```http
PUT /guests/:guestGroupId/events
```

Request:

```json
{
  "eventIds": [
    "<haldiEventId>",
    "<weddingEventId>"
  ]
}
```

Business logic:

- Validate all event IDs.
- Preserve RSVP records for existing assignments.
- Create pending responses for newly assigned events.
- Remove response records for removed events.
- Immediately revoke access to removed events.
- Commit related changes consistently.

Unchanged event assignments shall not lose their existing RSVP responses.

## 27.7. Guest summary

```http
GET /guests/summary
```

Returns:

- Total invitation groups.
- Total invited people.
- Bride-side counts.
- Groom-side counts.
- Both-side counts.
- Event-specific attendance summaries.
- Invitation response information where appropriate.

## 27.8. Delete guest group

The backend shall:

- Revoke guest invitation access.
- Remove associated event response records.
- Cancel pending invitation email sends.
- Handle associated contact information according to the deletion policy.
- Preserve approved gallery photographs unless removal is separately requested or required.

---

# 28. CSV Guest Import APIs

CSV import shall use a two-step process to prevent accidental creation of invalid guest records.

## 28.1. Supported CSV columns

```csv
name,contactName,email,phoneNumber,invitedCount,side,preferredLanguage,notes
Sharma Family,Rajesh Sharma,family@example.com,,4,bride,hi,Family friends
Rahul and Priya,Rahul,rahul@example.com,,2,groom,en,College friends
```

Required columns:

- name
- invitedCount
- side

Optional columns:

- contactName
- email
- phoneNumber
- preferredLanguage
- notes

## 28.2. Preview import

```http
POST /guests/import/preview
Content-Type: multipart/form-data
```

Form field:

- file

The API shall parse and validate the CSV within configured request and row limits.

Example response:

```json
{
  "success": true,
  "data": {
    "totalRows": 100,
    "validRows": 92,
    "invalidRows": 5,
    "duplicateCandidates": 3,
    "rows": [
      {
        "rowNumber": 2,
        "status": "valid",
        "data": {
          "name": "Sharma Family",
          "invitedCount": 4,
          "side": "bride"
        },
        "errors": []
      }
    ]
  }
}
```

Preview does not create database records.

## 28.3. Confirm import

```http
POST /guests/import
```

Request:

```json
{
  "groups": [
    {
      "name": "Sharma Family",
      "email": "family@example.com",
      "invitedCount": 4,
      "side": "bride"
    }
  ],
  "eventIds": [
    "<weddingEventId>"
  ],
  "allowDuplicateCandidates": false
}
```

Business logic:

1. Validate submitted rows again.
2. Check current duplicate candidates.
3. Validate event assignments.
4. Import records through bounded operations.
5. Create event responses when requested.
6. Return row-level results.

Response:

```json
{
  "success": true,
  "data": {
    "importedCount": 90,
    "skippedCount": 2,
    "failedCount": 0,
    "results": []
  }
}
```

## 28.4. Duplicate handling

Duplicate detection shall identify possible duplicates rather than assume that every matching email represents the same guest group.

No existing guest records shall be silently overwritten.

A persistent import job collection is not required for the initial implementation.

---

# 29. RSVP Management APIs

**Module:** RSVP

## 29.1. Organiser endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /guests/:guestGroupId/rsvp | Organiser | Retrieve group RSVP responses |
| PATCH | /guests/:guestGroupId/rsvp/:eventId | Organiser | Record manual RSVP |
| PATCH | /guest/rsvp | Guest | Submit own RSVP responses |

The event guest-list endpoint also returns event-level RSVP information.

## 29.2. Manual RSVP

```http
PATCH /guests/:guestGroupId/rsvp/:eventId
```

Request:

```json
{
  "status": "attending",
  "confirmedCount": 3
}
```

Business logic:

- Verify guest group.
- Verify event assignment.
- Validate attendance status.
- Validate confirmed headcount.
- Set responseSource to organiser.
- Record respondedByUserId and respondedAt.
- Persist the response.

Organisers may update responses after the guest RSVP deadline, provided the wedding is not archived.

## 29.3. Guest RSVP submission

```http
PATCH /guest/rsvp
```

Request:

```json
{
  "responses": [
    {
      "eventId": "<haldiEventId>",
      "status": "attending",
      "confirmedCount": 2
    },
    {
      "eventId": "<sangeetEventId>",
      "status": "attending",
      "confirmedCount": 4
    },
    {
      "eventId": "<receptionEventId>",
      "status": "not_attending",
      "confirmedCount": 0
    }
  ]
}
```

The guestGroupId shall be resolved from the guest session.

## 29.4. Validation rules

| Status | Confirmed count |
|---|---|
| pending | 0 |
| attending | Between 1 and invitedCount |
| not_attending | 0 |

Guests shall normally submit attending or not_attending responses.

Organisers may reset a response to pending where necessary.

## 29.5. Guest RSVP business rules

- Guest must have a valid invitation.
- Event must belong to the guest's invited events.
- Cancelled events cannot receive new guest attendance responses.
- Wedding must not be archived.
- RSVP deadline must not have passed.
- Confirmed count cannot exceed invited count.
- Duplicate event IDs in one submission are rejected.
- All submitted responses shall be validated before updates.
- Multi-event submission shall be transactional.

## 29.6. Example validation failure

```json
{
  "success": false,
  "error": {
    "code": "RSVP_HEADCOUNT_EXCEEDED",
    "message": "Confirmed attendance cannot exceed 4 guests.",
    "details": [
      {
        "field": "responses.0.confirmedCount",
        "message": "Maximum invited headcount is 4."
      }
    ]
  }
}
```

---

# 30. Digital Invitation APIs

**Module:** Invitations  
**Base path:** `/invitations`

## 30.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /invitations | Organiser | List invitation information |
| GET | /invitations/settings | Organiser | Retrieve invitation settings |
| PATCH | /invitations/settings | Organiser | Update invitation defaults |
| POST | /invitations | Organiser | Generate group invitation |
| GET | /invitations/:invitationId | Organiser | Retrieve invitation |
| PATCH | /invitations/:invitationId | Organiser | Update invitation content |
| GET | /invitations/:invitationId/preview | Organiser | Retrieve preview data |
| POST | /invitations/:invitationId/share-link | Organiser | Retrieve shareable link |
| POST | /invitations/:invitationId/regenerate | Organiser | Regenerate access credential |
| POST | /invitations/:invitationId/revoke | Organiser | Revoke guest access |
| POST | /invitations/send | Organiser | Send invitation emails |
| POST | /invitations/remind | Organiser | Send manual RSVP reminders |

## 30.2. Invitation settings

```http
PATCH /invitations/settings
```

Request:

```json
{
  "themeKey": "traditional_royal",
  "defaultMessage": "We warmly invite you to celebrate our wedding.",
  "rsvpDeadline": "2027-02-10T18:29:59Z"
}
```

Invitation settings shall be stored within the wedding document.

## 30.3. Generate invitation

```http
POST /invitations
```

Request:

```json
{
  "guestGroupId": "<guestGroupId>",
  "themeKey": "floral_elegance",
  "customMessage": "We look forward to celebrating with your family."
}
```

Business logic:

- Verify guest group.
- Validate available invitation theme.
- Ensure there is no conflicting current invitation.
- Generate a cryptographically random token.
- Store token hash.
- Store an authenticated encrypted version for future sharing.
- Initialise tokenVersion.
- Return invitation metadata.

Example response:

```json
{
  "success": true,
  "data": {
    "id": "<invitationId>",
    "guestGroupId": "<guestGroupId>",
    "themeKey": "floral_elegance",
    "status": "active"
  }
}
```

## 30.4. Retrieve shareable link

```http
POST /invitations/:invitationId/share-link
```

Response:

```json
{
  "success": true,
  "data": {
    "invitationUrl": "<applicationInvitationUrl>"
  }
}
```

The API shall decrypt the stored invitation token only after verifying organiser access.

This endpoint shall use no-store caching and must not log the generated URL.

The frontend shall use the link for:

- Copy invitation link.
- Manual WhatsApp sharing.
- Invitation preview actions where appropriate.

No automated WhatsApp messaging integration is required.

## 30.5. Invitation preview

The preview endpoint shall return guest-facing information without creating an actual guest session.

It shall use the same data projection as the guest portal wherever practical.

## 30.6. Regenerate invitation link

Business logic:

- Generate a new token.
- Replace tokenHash and encryptedToken.
- Increment tokenVersion.
- Invalidate previous guest credentials.
- Restore active status where appropriate.
- Preserve event assignments and RSVP responses.

Previously sent links will no longer work.

Pending email operations using obsolete invitation credentials shall be cancelled or safely recreated.

## 30.7. Revoke invitation

Revocation shall invalidate current guest access without deleting the guest group or its existing RSVP responses.

Revocation is permitted for privacy purposes even when the wedding is archived.

---

# 31. Email Sending and Batch APIs

**Module:** Email Communication  
**Provider:** Resend

## 31.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /invitations/send | Organiser | Send invitations |
| POST | /invitations/remind | Organiser | Send manual reminders |
| GET | /emails/operations/:operationId | Organiser | Retrieve operation progress |
| POST | /emails/operations/:operationId/continue | Organiser | Submit remaining pending emails |
| POST | /emails/operations/:operationId/retry | Organiser | Retry eligible failed emails |

## 31.2. Send wedding invitations

```http
POST /invitations/send
Idempotency-Key: <uniqueOperationKey>
```

Request:

```json
{
  "guestGroupIds": [
    "<guestGroupId1>",
    "<guestGroupId2>",
    "<guestGroupId3>"
  ],
  "allowResend": false
}
```

Business logic:

1. Validate organiser and wedding state.
2. Validate selected guest groups.
3. Verify recipient email addresses.
4. Verify or generate active guest invitations.
5. Check email usage allowances.
6. Create persistent email send records.
7. Group records into bounded batches.
8. Submit a permitted batch through Resend.
9. Persist provider responses.
10. Return operation status.

Response:

```json
{
  "success": true,
  "data": {
    "operationId": "<operationId>",
    "totalRecipients": 150,
    "acceptedCount": 50,
    "pendingCount": 100,
    "failedCount": 0,
    "status": "partially_processed"
  }
}
```

HTTP status: 202 when work remains.

## 31.3. Continue sending

```http
POST /emails/operations/:operationId/continue
```

Submits the next permitted batch of pending records.

The frontend may continue through bounded requests while the sending screen remains active.

If the user closes the screen, pending work shall remain stored and may be resumed later.

No permanently running background email worker is required.

## 31.4. Manual reminders

```http
POST /invitations/remind
```

Request:

```json
{
  "guestGroupIds": [
    "<guestGroupId1>",
    "<guestGroupId2>"
  ],
  "message": "Please confirm your attendance before the RSVP deadline."
}
```

The backend shall validate current guest invitation access and check for pending responses before sending an RSVP reminder.

## 31.5. Email operation status

```http
GET /emails/operations/:operationId
```

Response:

```json
{
  "success": true,
  "data": {
    "operationId": "<operationId>",
    "total": 150,
    "accepted": 140,
    "pending": 0,
    "failed": 8,
    "submissionUnknown": 2,
    "cancelled": 0,
    "canRetry": true
  }
}
```

## 31.6. Retry failed emails

```http
POST /emails/operations/:operationId/retry
```

The backend shall retry only eligible records.

Accepted records shall not be submitted again unintentionally.

## 31.7. Duplicate prevention

- Use an application-level operation idempotency key.
- Maintain unique per-recipient send records.
- Maintain stable provider batch identifiers.
- Persist batch membership and submission status.
- Avoid competing submissions using conditional processing leases.
- Reuse provider idempotency keys only with the corresponding original request.
- Do not blindly retry requests whose provider outcome is unknown.

If an invitation link or email content changes, obsolete pending operations must be cancelled or recreated rather than replayed with an incompatible payload.

Where needed, the existing email_sends schema may include a provider batch key and a protected minimal payload snapshot to support safe retries.

## 31.8. Email status meanings

| Status | Meaning |
|---|---|
| pending | Waiting for submission |
| sending | Submission currently claimed |
| accepted | Resend accepted the email |
| failed | Submission failed |
| retry_pending | Eligible for later retry |
| submission_unknown | Provider outcome could not be confirmed |
| cancelled | Sending operation cancelled |

An accepted status does not mean the recipient has received or opened the email.

## 31.9. V1 email limitations

- No automated reminder scheduling.
- No automated task notifications.
- No delivery analytics dashboard.
- No open tracking requirement.
- No dedicated email queue.
- No Redis or permanent worker.

Exact batch size and sending quotas shall be verified against the selected Resend plan.

---

# 32. Wedding Website Management APIs

**Module:** Wedding Website  
**Base path:** `/website`

## 32.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /website/settings | Organiser | Retrieve website settings |
| PATCH | /website/settings | Organiser | Update guest-facing content |
| PATCH | /website/visibility | Admin | Enable or disable guest portal |
| GET | /website/preview | Organiser | Retrieve guest website preview |

## 32.2. Update website settings

```json
{
  "themeKey": "modern_minimal",
  "welcomeMessage": "Join us in celebrating our special day.",
  "contactMemberIds": [
    "<memberId>"
  ],
  "defaultLanguage": "en"
}
```

Business rules:

- Selected contact members must belong to the same wedding.
- Only appropriate selected contact details shall be shown to guests.
- Website themes must be supported.
- The website shall use existing wedding and event information.
- Internal organiser records shall not be duplicated.

## 32.3. Portal visibility

```http
PATCH /website/visibility
```

Request:

```json
{
  "isEnabled": false
}
```

Only an Admin may disable or re-enable guest portal access.

Disabling the portal shall take effect on subsequent guest API requests.

Disabling guest portal access does not automatically revoke independent QR upload credentials; those shall be managed separately.

## 32.4. Website preview

```http
GET /website/preview?guestGroupId=<guestGroupId>
```

Returns the appropriate guest-facing preview projection.

The preview shall not create a guest session or modify RSVP information.

---

# 33. Guest Access and Guest Portal APIs

**Module:** Guest Portal  
**Base path:** `/guest`

Guests do not register or log in using organiser credentials.

## 33.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /guest/access | Public with token | Establish guest session |
| GET | /guest/session | Guest | Retrieve session context |
| POST | /guest/logout | Guest session | Clear guest access cookie |
| GET | /guest/portal | Guest | Retrieve wedding portal data |
| GET | /guest/events | Guest | Retrieve invited events |
| GET | /guest/events/:eventId | Guest | Retrieve authorised event |
| GET | /guest/rsvp | Guest | Retrieve own RSVP responses |
| PATCH | /guest/rsvp | Guest | Submit RSVP |
| GET | /guest/gallery/photos | Guest | Retrieve approved photos |
| GET | /guest/gallery/photos/:photoId/download | Guest | Request full-resolution download |

## 33.2. Establish guest access

```http
POST /guest/access
```

Request:

```json
{
  "token": "<guestInvitationToken>"
}
```

Business logic:

1. Hash supplied token.
2. Find the corresponding invitation.
3. Verify invitation status and expiration.
4. Verify guest group and wedding.
5. Verify website visibility.
6. Create a restricted signed guest session.
7. Set the HTTP-only guest cookie.
8. Return session context.

The guest cookie shall identify the current invitation and tokenVersion.

Subsequent requests must validate the current invitation record.

## 33.3. Invitation-link entry workflow

```text
Guest opens invitation link
             │
             ▼
Invitation token validated
             │
             ▼
Restricted guest cookie issued
             │
             ▼
Redirect to clean guest portal URL
```

The raw token shall be removed from the browser URL as soon as practical.

Token-entry pages shall not expose the token through analytics, external requests or application logs.

## 33.4. Guest portal response

```json
{
  "success": true,
  "data": {
    "wedding": {
      "brideName": "Ananya",
      "groomName": "Arjun",
      "weddingDate": "2027-02-20",
      "city": "Jaipur",
      "description": "Celebrating our special day.",
      "status": "planning"
    },
    "guest": {
      "groupName": "Sharma Family",
      "invitedCount": 4
    },
    "website": {
      "themeKey": "floral_elegance",
      "welcomeMessage": "Welcome to our wedding."
    },
    "events": [
      {
        "id": "<eventId>",
        "name": "Sangeet",
        "startAt": "2027-02-19T13:30:00Z",
        "status": "upcoming",
        "venue": {
          "name": "Royal Gardens",
          "address": "Jaipur, Rajasthan"
        },
        "rsvp": {
          "status": "attending",
          "confirmedCount": 3
        },
        "livestream": null
      }
    ],
    "permissions": {
      "canRsvp": true,
      "canUploadPhotos": false,
      "canViewGallery": true,
      "canDownloadPhotos": true
    },
    "contacts": []
  }
}
```

## 33.5. Guest data restrictions

Guest responses shall not contain:

- Internal expenses.
- Task assignments.
- Vendor details.
- Complete organiser membership.
- Other guest groups.
- Private guest notes.
- Uninvited event information.
- Unapproved photographs.
- Internal storage keys.
- Invitation encryption data.
- Authentication credentials.

## 33.6. Event access

```http
GET /guest/events/:eventId
```

The backend must verify an existing guest_event_responses record for the current guest group and requested event.

An event ID alone does not grant access.

---

# 34. Gallery Management APIs

**Module:** Wedding Gallery  
**Base path:** `/gallery`

## 34.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /gallery/settings | Organiser | Retrieve gallery settings |
| PATCH | /gallery/settings | Organiser | Update gallery permissions |
| GET | /gallery/storage | Organiser | Retrieve storage usage |
| GET | /gallery/photos | Organiser | List gallery photos |
| GET | /gallery/photos/:photoId | Organiser | Retrieve photo information |
| PATCH | /gallery/photos/:photoId | Organiser | Update allowed photo information |
| POST | /gallery/photos/:photoId/approve | Organiser | Approve photo |
| POST | /gallery/photos/:photoId/reject | Organiser | Reject photo |
| DELETE | /gallery/photos/:photoId | Organiser | Delete photo |
| GET | /gallery/photos/:photoId/download | Organiser | Request full-resolution download |
| POST | /gallery/photos/moderation | Organiser | Moderate selected photos |

## 34.2. Update gallery settings

```json
{
  "isEnabled": true,
  "guestUploadsEnabled": true,
  "guestDownloadsEnabled": true
}
```

Disabling uploads shall prevent new upload authorisations and reject publication of outstanding unauthorised guest uploads.

Disabling downloads shall prevent new guest download permissions.

Previously issued signed URLs may remain usable until expiration.

## 34.3. Storage information

```http
GET /gallery/storage
```

Example response:

```json
{
  "success": true,
  "data": {
    "usedBytes": 850000000,
    "reservedBytes": 15000000,
    "quotaBytes": 2000000000,
    "availableBytes": 1135000000,
    "photoCount": 250
  }
}
```

The quota value above is illustrative only.

The actual storage quota remains undecided.

## 34.4. List photographs

Supported filters:

- eventId
- kind
- moderationStatus
- processingStatus
- uploadSource
- page
- limit

Response:

```json
{
  "success": true,
  "data": [
    {
      "id": "<photoId>",
      "eventId": "<eventId>",
      "kind": "gallery",
      "previewUrl": "<shortLivedSignedUrl>",
      "processingStatus": "ready",
      "moderationStatus": "pending_review",
      "createdAt": "2027-02-19T15:30:00Z"
    }
  ]
}
```

## 34.5. Update photograph

```http
PATCH /gallery/photos/:photoId
```

Request:

```json
{
  "eventId": "<newEventId>"
}
```

Changing a photo's event association shall be treated as a potential access-permission change.

Moving an event-private photograph into the general gallery shall require explicit confirmation.

## 34.6. Approve photograph

```http
POST /gallery/photos/:photoId/approve
```

Business rules:

- Photo must belong to the wedding.
- Photo processing must be complete.
- Photo must not be undergoing deletion.
- Wedding must be editable.
- Approval records the moderator and timestamp.
- Approved photos become visible only to authorised guests.

## 34.7. Reject photograph

```http
POST /gallery/photos/:photoId/reject
```

Request:

```json
{
  "reason": "Duplicate or unsuitable photograph."
}
```

Rejection reason is optional and remains internal.

Rejected photographs shall not be displayed to guests.

The final retention duration for rejected photographs shall be decided during gallery implementation.

## 34.8. Bulk moderation

```http
POST /gallery/photos/moderation
```

Request:

```json
{
  "photoIds": [
    "<photoId1>",
    "<photoId2>"
  ],
  "action": "approve"
}
```

Supported actions:

- approve
- reject

This is a convenience operation for handling multiple wedding photographs without requiring a separate moderation feature.

The operation shall return individual success or failure results.

---

# 35. Media Upload and Image Processing APIs

The media upload process shall be separated into upload authorisation, direct storage upload, server verification and image processing.

This is necessary because large photographs should not pass through ordinary browser-to-Vercel upload requests.

## 35.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /gallery/uploads/prepare | Organiser | Prepare organiser upload |
| POST | /gallery/uploads/:photoId/complete | Organiser | Confirm uploaded object |
| GET | /gallery/uploads/:photoId | Organiser | Retrieve processing status |
| POST | /gallery/uploads/:photoId/retry | Organiser | Retry failed processing |
| DELETE | /gallery/uploads/:photoId | Organiser | Cancel pending upload |
| POST | /visitor/uploads/prepare | Visitor | Prepare restricted upload |
| POST | /visitor/uploads/:photoId/complete | Visitor | Confirm visitor upload |
| GET | /visitor/uploads/:photoId | Visitor | Retrieve own upload status |
| POST | /visitor/uploads/:photoId/retry | Visitor | Retry own eligible upload |
| DELETE | /visitor/uploads/:photoId | Visitor | Cancel own pending upload |

## 35.2. Prepare upload

```http
POST /gallery/uploads/prepare
```

Request:

```json
{
  "kind": "gallery",
  "eventId": "<eventId>",
  "files": [
    {
      "fileName": "wedding-photo.jpg",
      "mimeType": "image/jpeg",
      "sizeBytes": 4500000
    }
  ]
}
```

Supported image kinds:

- wedding_cover
- event_cover
- gallery

Visitors may upload gallery photographs only.

## 35.3. Prepare upload response

```json
{
  "success": true,
  "data": {
    "uploads": [
      {
        "photoId": "<photoId>",
        "uploadUrl": "<presignedR2UploadUrl>",
        "method": "PUT",
        "requiredHeaders": {
          "Content-Type": "image/jpeg"
        },
        "expiresAt": "2027-02-19T15:40:00Z"
      }
    ]
  }
}
```

## 35.4. Prepare upload business logic

1. Validate organiser, guest or QR access.
2. Verify wedding state.
3. Verify gallery upload permissions.
4. Validate declared file information.
5. Validate event association.
6. Check file and storage limits.
7. Reserve required storage capacity.
8. Create photo records with upload_pending status.
9. Generate short-lived signed R2 upload URLs.
10. Return upload instructions.

Photo record creation and storage reservations shall be coordinated transactionally.

Client-declared file information shall not be treated as verified file content.

## 35.5. Direct R2 upload

The browser shall use the provided signed URL to upload the file directly to Cloudflare R2.

```http
PUT <presignedR2UploadUrl>
Content-Type: image/jpeg

<binary image data>
```

The application shall not expose permanent R2 credentials.

Each authorisation shall be restricted to a specific temporary object.

## 35.6. Complete upload

```http
POST /gallery/uploads/:photoId/complete
```

No request body is required for the initial single-object upload approach.

Business logic:

1. Validate current access again.
2. Verify the photo belongs to the requesting upload context.
3. Check the stored upload authorization.
4. Verify the temporary R2 object exists.
5. Verify actual file size and content.
6. Claim the processing operation.
7. Process the image using Sharp.
8. Remove sensitive GPS metadata.
9. Preserve full-resolution dimensions.
10. Generate an optimised viewing image.
11. Store both processed objects.
12. Commit photo metadata and storage usage.
13. Clean up the temporary upload.
14. Set the appropriate moderation status.

## 35.7. Processing response

Completed organiser upload:

```json
{
  "success": true,
  "data": {
    "photoId": "<photoId>",
    "processingStatus": "ready",
    "moderationStatus": "approved"
  }
}
```

Completed guest upload:

```json
{
  "success": true,
  "data": {
    "photoId": "<photoId>",
    "processingStatus": "ready",
    "moderationStatus": "pending_review"
  }
}
```

If processing cannot finish safely within the request, the API shall return an explicit incomplete or retryable state.

A permanently running background processor is not assumed.

## 35.8. Processing status

```http
GET /gallery/uploads/:photoId
```

Response:

```json
{
  "success": true,
  "data": {
    "photoId": "<photoId>",
    "processingStatus": "processing",
    "canRetry": false
  }
}
```

Supported processing states:

- upload_pending
- processing
- ready
- failed

A stale processing lease may allow the operation to be retried.

## 35.9. Guest and QR upload ownership

Visitor upload endpoints shall only expose uploads created within the visitor's authorised upload context.

A photoId supplied by a visitor shall not be sufficient to retrieve or process another visitor's upload.

QR uploads shall be bound to a specific restricted uploader context in addition to the shared QR link.

This may require a small uploader-context identifier within the photo metadata.

## 35.10. File security

- Validate actual file signatures and decoded image content.
- Enforce actual file size after upload.
- Enforce maximum pixel dimensions.
- Reject malformed or unsupported images.
- Protect image processing from excessive memory consumption.
- Remove sensitive GPS metadata.
- Prevent publication until processing completes.
- Keep temporary objects private.
- Recheck authorisation before finalisation.
- Clean up abandoned or oversized temporary uploads.
- Account for actual processed image sizes before converting storage reservations.

Exact size limits, image formats and processing limits shall be established during Phase 5.

## 35.11. Retry and cleanup

Image processing and cleanup operations shall be safe to repeat.

Processing leases shall prevent simultaneous work on the same photo.

Deterministic or tracked object keys shall allow partial uploads to be reconciled.

Storage reservations shall not be released twice.

If Sharp processing exceeds Vercel's practical limits, the image processing approach shall be reconsidered before introducing any additional infrastructure.

---

# 36. QR Upload Access APIs

**Module:** QR Upload Links

## 36.1. Organiser endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /gallery/upload-link | Organiser | Retrieve current upload link metadata |
| POST | /gallery/upload-link | Organiser | Create active upload link |
| PATCH | /gallery/upload-link | Organiser | Update allowed events or expiration |
| POST | /gallery/upload-link/share-link | Organiser | Retrieve shareable upload URL |
| POST | /gallery/upload-link/regenerate | Organiser | Generate replacement link |
| DELETE | /gallery/upload-link | Organiser | Revoke upload link |

## 36.2. Visitor endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /visitor/access | Public with QR token | Establish upload-only session |
| GET | /visitor/upload-context | Visitor | Retrieve permitted upload information |
| POST | /visitor/logout | Visitor session | Clear QR upload session |

The actual photograph upload endpoints are defined in Section 35.

## 36.3. Create upload link

```json
{
  "allowedEventIds": [
    "<haldiEventId>",
    "<sangeetEventId>",
    "<weddingEventId>"
  ],
  "expiresAt": null
}
```

Business rules:

- One current active wedding-wide QR link.
- Allowed events must belong to the wedding.
- Archived weddings cannot create ordinary new upload links.
- Uploads must be enabled before credentials can authorise submissions.

## 36.4. Retrieve QR upload URL

```http
POST /gallery/upload-link/share-link
```

Response:

```json
{
  "success": true,
  "data": {
    "uploadUrl": "<applicationUploadUrl>"
  }
}
```

The frontend shall generate the downloadable QR code from this URL.

A separate QR code image file or database collection is not required.

## 36.5. Establish QR access

```http
POST /visitor/access
```

Request:

```json
{
  "token": "<qrUploadToken>"
}
```

The backend shall issue a restricted HTTP-only upload session.

QR token validity and version shall be checked during subsequent operations.

## 36.6. Upload context response

```json
{
  "success": true,
  "data": {
    "weddingDisplayName": "Ananya & Arjun",
    "canUpload": true,
    "allowedEvents": [
      {
        "id": "<eventId>",
        "name": "Sangeet"
      }
    ],
    "uploadLimits": {
      "maxFileSizeBytes": 10000000,
      "maxFilesPerBatch": 10
    }
  }
}
```

Upload limit values are illustrative.

QR visitors shall not receive private event schedules, guest information or gallery access.

## 36.7. Regeneration and revocation

Regenerating the upload link shall:

- Generate a new credential.
- Increment tokenVersion or replace the active record.
- Invalidate previous QR access.
- Require a new QR code to be shared.

Outstanding signed R2 upload URLs may remain valid until expiration, but revoked uploads shall not be published.

---

# 37. Guest Gallery and Photograph Downloads

## 37.1. Retrieve approved photographs

```http
GET /guest/gallery/photos?page=1&limit=20
```

Optional filter:

```http
GET /guest/gallery/photos?eventId=<eventId>
```

Business logic:

- Verify current guest invitation.
- Verify gallery visibility.
- Determine invited events.
- Retrieve only processed and approved photographs.
- Include general wedding photographs where authorised.
- Exclude uninvited private event photographs.
- Generate short-lived preview URLs.

Example response:

```json
{
  "success": true,
  "data": [
    {
      "id": "<photoId>",
      "eventId": "<eventId>",
      "previewUrl": "<signedPreviewUrl>",
      "width": 1200,
      "height": 900,
      "canDownload": true
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150
  }
}
```

## 37.2. Full-resolution download

```http
GET /guest/gallery/photos/:photoId/download
```

Response:

```json
{
  "success": true,
  "data": {
    "downloadUrl": "<shortLivedSignedDownloadUrl>",
    "expiresAt": "2027-02-20T10:05:00Z"
  }
}
```

The backend shall verify:

- Guest invitation validity.
- Gallery visibility.
- Photo processing status.
- Photo moderation status.
- Event-level access.
- Guest download permission.

The browser shall download directly from Cloudflare R2.

The downloaded version preserves full image resolution while removing sensitive GPS metadata.

## 37.3. Cover image access

A wedding or event cover image shall be returned through its corresponding wedding or authorised event response using a restricted viewing URL.

Cover images shall follow the same tenant and guest access restrictions.

## 37.4. Photograph deletion

When a photo is deleted:

1. Immediately remove its application visibility.
2. Mark deletion as pending.
3. Remove associated R2 objects.
4. Update storage usage.
5. Remove the database record after successful cleanup.

If cleanup is incomplete, return a pending deletion state and retain metadata for retry.

Repeated authorised deletion requests may safely resume cleanup.

---

# 38. Livestream APIs

**Module:** Livestream

Livestream configuration shall be stored within its associated event.

## 38.1. Endpoint overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | /events/:eventId/livestream | Organiser | Retrieve configuration |
| PUT | /events/:eventId/livestream | Organiser | Set YouTube livestream |
| PATCH | /events/:eventId/livestream | Organiser | Update visibility |
| DELETE | /events/:eventId/livestream | Organiser | Remove livestream |

Guests shall receive authorised livestream information through existing guest portal and event endpoints.

## 38.2. Configure livestream

```http
PUT /events/:eventId/livestream
```

Request:

```json
{
  "youtubeUrl": "https://www.youtube.com/watch?v=<videoId>",
  "isEnabled": true
}
```

Business logic:

1. Validate event ownership.
2. Validate supported YouTube URL.
3. Extract video ID.
4. Reject unsupported URLs or arbitrary iframe content.
5. Store video ID and visibility configuration.
6. Return configuration.

Response:

```json
{
  "success": true,
  "data": {
    "youtubeVideoId": "<videoId>",
    "isEnabled": true
  }
}
```

## 38.3. Update visibility

```json
{
  "isEnabled": false
}
```

Disabling visibility prevents future guest responses from exposing the embedded player configuration.

## 38.4. Guest-facing livestream data

```json
{
  "livestream": {
    "youtubeVideoId": "<videoId>",
    "embedUrl": "https://www.youtube.com/embed/<videoId>",
    "watchUrl": "https://www.youtube.com/watch?v=<videoId>"
  }
}
```

Only authorised event guests shall receive this information.

The application shall not claim a stream is currently live because real-time stream detection is not implemented.

No YouTube Data API integration is required.

---

# 39. Application Configuration APIs

**Module:** Shared Configuration

## 39.1. Endpoint

```http
GET /config/options
```

Access: Public for non-sensitive static configuration.

Returns application-defined options such as:

- Supported languages.
- Event templates.
- Invitation themes.
- Website themes.
- Vendor categories.
- Payment methods.
- Task priorities.
- Task statuses.
- Event statuses.
- Relationship labels.
- Family-side options.

Example:

```json
{
  "success": true,
  "data": {
    "languages": ["en", "hi"],
    "taskPriorities": ["low", "medium", "high"],
    "paymentMethods": [
      "cash",
      "upi",
      "card",
      "bank_transfer",
      "other"
    ],
    "invitationThemes": [
      "traditional_royal",
      "floral_elegance",
      "modern_minimal"
    ]
  }
}
```

This endpoint is optional if the same static configuration can be safely shared through TypeScript constants.

Private operational configuration, secrets and provider limits shall not be exposed here.

---

# 40. Permissions Matrix

| API module | Public | User without wedding | Admin | Manager | Guest | QR |
|---|---|---|---|---|---|---|
| Registration and login | Yes | Yes | Yes | Yes | Yes | Yes |
| Own user profile | No | Yes | Yes | Yes | No | No |
| Create wedding | No | Yes | No | No | No | No |
| Read wedding | No | No | Yes | Yes | Limited portal | No |
| Core wedding settings | No | No | Yes | No | No | No |
| Team viewing | No | No | Yes | Yes | No | No |
| Team administration | No | No | Yes | No | No | No |
| Events | No | No | Yes | Yes | Invited only | Upload labels only |
| Tasks | No | No | Yes | Yes | No | No |
| Expenses | No | No | Yes | Yes | No | No |
| Vendors | No | No | Yes | Yes | No | No |
| Vendor discovery | No | No | Yes | Yes | No | No |
| Guest management | No | No | Yes | Yes | No | No |
| Invitations | No | No | Yes | Yes | Own invitation | No |
| RSVP | No | No | Manage | Manage | Own group | No |
| Website content | No | No | Yes | Yes | Read | No |
| Website visibility | No | No | Yes | No | No | No |
| Gallery moderation | No | No | Yes | Yes | No | No |
| Photo upload | No | No | Yes | Yes | If enabled | If enabled |
| Gallery viewing | No | No | Yes | Yes | Authorised | No |
| Photo download | No | No | Yes | Yes | If enabled | No |
| Livestream configuration | No | No | Yes | Yes | No | No |
| Livestream viewing | No | No | Yes | Yes | Invited only | No |
| Archive and reopen | No | No | Yes | No | No | No |
| Delete wedding | No | No | Yes | No | No | No |

All permissions remain subject to current session validity, wedding lifecycle and relevant resource-level restrictions.

---

# 41. API Validation Strategy

## 41.1. Validation layers

| Layer | Purpose |
|---|---|
| Zod | Validate request structure and field values |
| Business service | Validate permissions and business rules |
| Repository | Execute correctly scoped database operations |
| Mongoose | Validate document structure |
| MongoDB indexes | Enforce uniqueness and supported constraints |

## 41.2. Example Zod schema

```typescript
import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/);

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(150),

  description: z
    .string()
    .max(2000)
    .optional(),

  eventId: objectIdSchema
    .nullable()
    .optional(),

  assignedToMemberId: objectIdSchema
    .nullable()
    .optional(),

  priority: z
    .enum(["low", "medium", "high"])
    .default("medium"),

  dueDate: z
    .string()
    .refine(isValidCalendarDate)
    .nullable()
    .optional(),

  notes: z
    .string()
    .max(2000)
    .optional()
}).strict();
```

`isValidCalendarDate` represents a shared calendar-date validation utility.

Field length limits above are proposed implementation defaults.

## 41.3. Business validation example

Zod can validate that an assignedToMemberId looks like an ObjectId.

The Task Service must additionally verify that:

- The membership exists.
- The membership is active.
- The membership belongs to the authorised wedding.

Mongoose references do not automatically enforce these business rules.

---

# 42. Error Code Catalogue

The application shall maintain consistent machine-readable error codes.

## 42.1. Authentication errors

| Error code | HTTP status |
|---|---:|
| INVALID_CREDENTIALS | 401 |
| UNAUTHENTICATED | 401 |
| ACCESS_TOKEN_EXPIRED | 401 |
| INVALID_REFRESH_TOKEN | 401 |
| SESSION_REVOKED | 401 |
| EMAIL_NOT_VERIFIED | 403 |
| ACCOUNT_DISABLED | 403 |
| INVALID_VERIFICATION_TOKEN | 422 |
| INVALID_PASSWORD_RESET_TOKEN | 422 |

## 42.2. Wedding and team errors

| Error code | HTTP status |
|---|---:|
| WEDDING_NOT_FOUND | 404 |
| WEDDING_MEMBERSHIP_REQUIRED | 403 |
| USER_ALREADY_IN_WEDDING | 409 |
| ADMIN_PERMISSION_REQUIRED | 403 |
| ADMIN_LIMIT_REACHED | 409 |
| LAST_ADMIN_REQUIRED | 409 |
| WEDDING_ARCHIVED | 409 |
| WEDDING_DELETING | 409 |
| INVALID_WEDDING_STATUS | 422 |
| ORGANISER_INVITATION_EXPIRED | 422 |

## 42.3. General resource errors

| Error code | HTTP status |
|---|---:|
| VALIDATION_ERROR | 422 |
| INVALID_RESOURCE_ID | 422 |
| RESOURCE_NOT_FOUND | 404 |
| DUPLICATE_RESOURCE | 409 |
| RESOURCE_IN_USE | 409 |
| CONCURRENT_UPDATE_CONFLICT | 409 |
| INVALID_EVENT_SCHEDULE | 422 |
| INVALID_EXPENSE_AMOUNT | 422 |

## 42.4. Guest and invitation errors

| Error code | HTTP status |
|---|---:|
| INVALID_INVITATION | 403 |
| INVITATION_REVOKED | 403 |
| GUEST_PORTAL_DISABLED | 403 |
| EVENT_ACCESS_DENIED | 404 |
| RSVP_DEADLINE_PASSED | 409 |
| RSVP_HEADCOUNT_EXCEEDED | 422 |
| GUEST_HEADCOUNT_CONFLICT | 409 |
| GUEST_EMAIL_REQUIRED | 422 |

## 42.5. Gallery errors

| Error code | HTTP status |
|---|---:|
| UPLOADS_DISABLED | 403 |
| INVALID_UPLOAD_TOKEN | 403 |
| STORAGE_QUOTA_EXCEEDED | 409 |
| FILE_TOO_LARGE | 413 |
| UNSUPPORTED_FILE_TYPE | 415 |
| INVALID_IMAGE_CONTENT | 422 |
| UPLOAD_EXPIRED | 409 |
| UPLOAD_NOT_FOUND | 404 |
| PHOTO_PROCESSING_FAILED | 500 |
| PHOTO_NOT_READY | 409 |
| DOWNLOADS_DISABLED | 403 |
| PHOTO_CLEANUP_PENDING | 409 |

## 42.6. External integration errors

| Error code | HTTP status |
|---|---:|
| RATE_LIMIT_EXCEEDED | 429 |
| EXTERNAL_USAGE_LIMIT_REACHED | 429 |
| EMAIL_PROVIDER_ERROR | 502 |
| EMAIL_SUBMISSION_UNKNOWN | 409 |
| GOOGLE_PLACES_UNAVAILABLE | 502 |
| STORAGE_PROVIDER_ERROR | 502 |
| INVALID_YOUTUBE_URL | 422 |
| SERVICE_UNAVAILABLE | 503 |
| INTERNAL_SERVER_ERROR | 500 |

The frontend shall use error codes to display appropriate messages and actions rather than rely on exact English error text.

---

# 43. API Idempotency and Concurrent Updates

## 43.1. Idempotency

Certain operations must avoid unintended duplication when requests are retried.

Important operations:

- Wedding creation.
- Organiser invitation acceptance.
- Email sending.
- Upload preparation.
- Upload completion.
- RSVP updates.
- Wedding deletion.

## 43.2. Idempotency key

Email sending and other retry-sensitive creation operations may accept:

```http
Idempotency-Key: <unique-client-generated-key>
```

The same key shall not be reused for a different logical operation.

For V1, idempotency information may be stored within existing relevant business records.

A universal idempotency infrastructure collection is not required unless implementation demonstrates a need.

## 43.3. Optimistic concurrency

Important editable resources may return a version field.

Example:

```json
{
  "id": "<expenseId>",
  "title": "Photographer advance",
  "amountPaise": 2500000,
  "version": 3
}
```

Update request:

```json
{
  "amountPaise": 3000000,
  "version": 3
}
```

If another organiser has already modified the expense, the backend may return:

```json
{
  "success": false,
  "error": {
    "code": "CONCURRENT_UPDATE_CONFLICT",
    "message": "This expense has been updated. Refresh and try again."
  }
}
```

Version checks may be introduced for important editable records without requiring them for every simple operation.

---

# 44. Database Transactions and Consistency

MongoDB transactions shall be used for important multi-document operations.

## 44.1. Transaction requirements

| Operation | Transaction purpose |
|---|---|
| Wedding creation | Wedding, initial membership and default categories |
| Organiser invitation acceptance | Membership and invitation status |
| Admin promotion or demotion | Maintain Admin constraints |
| Organiser removal | Preserve valid membership and assignments |
| Guest creation with events | Guest group and event responses |
| Guest event assignment replacement | Preserve valid RSVP relationships |
| Multi-event RSVP submission | Consistent response changes |
| Guest headcount reduction | Prevent invalid confirmed attendance |
| Password reset | Account update, token use and session revocation |
| Upload reservation | Photo records and storage counters |
| Photo finalisation | Media metadata and storage accounting |

## 44.2. Shared business constraints

Transactions shall coordinate through common records when necessary.

Examples:

- Wedding membership operations coordinate through the wedding record.
- RSVP updates and headcount changes coordinate through the guest group.
- Storage reservations coordinate through wedding storage usage.
- Archive operations and ordinary writes coordinate through lifecycle state.

Simply reading a shared constraint before writing different documents is not always sufficient to prevent race conditions.

## 44.3. External services

MongoDB transactions cannot include actual Resend or Cloudflare R2 operations.

External operations shall use persistent state and retryable workflows.

Database transactions shall not remain open while waiting for unnecessary external network operations.

---

# 45. Rate Limiting and Cost Protection

The application shall use persistent MongoDB-backed usage counters where consistent limits are required across Vercel instances.

## 45.1. Rate-limited operations

| Operation | Limiting scope |
|---|---|
| Registration | IP and application |
| Login | IP and account identifier |
| Password reset | IP and account identifier |
| Verification email | Account and IP |
| Organiser invitations | Wedding and user |
| Guest invitation emails | Wedding and application |
| RSVP reminders | Wedding and application |
| Guest token validation | IP and credential context |
| QR token validation | IP and credential context |
| Photo uploads | Visitor, wedding and application |
| Google Places searches | User, wedding and application |
| Google Places details | User, wedding and application |

Exact numerical limits remain configurable and shall be selected before deployment.

## 45.2. Rate-limit response

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Please try again later.",
    "retryAfterSeconds": 60
  }
}
```

HTTP status: 429.

The response may include a Retry-After header.

## 45.3. Cost protection

- Reserve usage before initiating costly provider operations.
- Enforce global API limits.
- Restrict email batch sizes.
- Restrict storage and upload reservations.
- Avoid unlimited retries.
- Avoid exposing external API credentials.
- Stop costly operations when usage allowances are exhausted.

---

# 46. API Security Requirements

## 46.1. Authentication security

- Verify JWT signatures.
- Verify expiration.
- Validate token purpose.
- Verify associated session.
- Enforce refresh token rotation.
- Revoke compromised sessions.
- Store passwords using approved hashing libraries.
- Store authentication credentials in HTTP-only cookies.

## 46.2. Tenant isolation

All wedding-specific operations shall derive their scope from verified credentials.

Example:

```typescript
await Expense.findOne({
  _id: expenseId,
  weddingId: context.weddingId
});
```

Updates and deletes must use equivalent restrictions.

## 46.3. CSRF protection

Because cookies are used for authentication:

- Apply appropriate SameSite restrictions.
- Validate Origin for unsafe requests.
- Restrict cross-origin API access.
- Use additional CSRF protection where required.
- Keep GET endpoints free from ordinary business mutations.

## 46.4. Input protection

- Reject unknown fields.
- Validate identifiers.
- Prevent MongoDB operator injection.
- Avoid passing raw client objects into database queries.
- Validate external URLs.
- Validate uploaded content.
- Limit request sizes.
- Limit search text lengths.

## 46.5. Guest credential security

- Use cryptographically random guest tokens.
- Store token hashes for verification.
- Encrypt retrievable guest and QR credentials.
- Validate current tokenVersion.
- Revoke previous sessions after regeneration.
- Avoid token exposure through referrers and logs.
- Use separate guest and QR access purposes.

## 46.6. Private response caching

Protected wedding, guest and media-authorisation responses shall not be stored in public caches.

Sensitive link and signed URL responses shall use appropriate no-store cache controls.

## 46.7. Secrets

The following shall remain server-side:

- MongoDB credentials.
- JWT signing secrets.
- Guest token encryption keys.
- Resend API credentials.
- Google Places API credentials.
- Cloudflare R2 credentials.

---

# 47. External Integration Failure Handling

## 47.1. Google Places

If the provider fails:

- Return a controlled external service error.
- Allow a limited retry.
- Keep saved vendors available.
- Preserve manually maintained vendor information.

## 47.2. Resend

If an email request fails:

- Preserve existing invitation records.
- Record the email submission result.
- Distinguish confirmed failure from unknown outcome.
- Allow controlled retries.
- Prevent unintended duplicate sends.

## 47.3. Cloudflare R2

If an upload or storage operation fails:

- Preserve the photo processing state.
- Keep incomplete photographs private.
- Preserve required cleanup information.
- Allow controlled retries.
- Reconcile storage reservations.

## 47.4. YouTube

If embedding is unavailable:

- Display an appropriate guest-facing fallback.
- Provide the direct YouTube link.
- Do not treat the external playback failure as an application database error.

---

# 48. API Performance Strategy

The application shall be designed for approximately 20–30 registered weddings.

## 48.1. Performance guidelines

- Retrieve only required fields.
- Use indexed database queries.
- Paginate large lists.
- Avoid unnecessary database population.
- Use MongoDB aggregations for statistics.
- Keep response payloads reasonably small.
- Use direct R2 uploads and downloads.
- Use optimised gallery previews.
- Limit external API requests.
- Reuse MongoDB connections where possible.

## 48.2. Frontend request strategy

After a successful mutation:

- Refetch the affected resource.
- Refetch relevant summaries when needed.
- Invalidate stale frontend data.
- Avoid reloading the entire application unnecessarily.

No WebSocket or real-time push infrastructure is required.

## 48.3. Vercel execution

API operations must remain bounded.

Longer workflows such as email distribution, media processing and wedding deletion shall expose resumable states rather than assume unlimited request execution.

Actual performance and execution limits shall be verified during implementation.

---

# 49. API Logging and Error Handling

The application shall use standard application and Vercel logs.

## 49.1. Useful logging information

- Request method.
- API route template.
- HTTP response status.
- Operation duration.
- Sanitised error code.
- External provider failure category.
- Request correlation identifier where useful.

## 49.2. Restricted logging information

Logs must not contain:

- Passwords.
- JWT values.
- Refresh tokens.
- Guest invitation tokens.
- QR upload tokens.
- Signed media URLs.
- API keys.
- Complete sensitive request bodies.
- Unnecessary contact information.
- Private financial details.

## 49.3. Central error handler

A shared error handler shall convert known errors into consistent API responses.

Examples:

- Zod validation errors.
- Mongoose validation errors.
- Duplicate index errors.
- Authentication errors.
- Business rule errors.
- External provider errors.
- Unexpected application errors.

No Sentry, dedicated monitoring stack or user-facing activity log is required for V1.

---

# 50. API Testing Strategy

The automated testing framework remains deferred.

However, the API shall be verified incrementally as each module is implemented.

## 50.1. Testing approaches

- Manual API testing using an appropriate HTTP client.
- Functional request-response verification.
- Invalid input testing.
- Permission testing.
- Database consistency testing.
- External integration testing.
- Concurrent request testing.
- Complete user journey testing.

A Postman collection or equivalent request collection may be maintained as a practical testing resource.

## 50.2. Critical authentication tests

- Login with correct credentials.
- Login with incorrect credentials.
- Expired access token.
- Refresh token rotation.
- Concurrent refresh attempts.
- Revoked session.
- Password reset.
- Account enumeration resistance.

## 50.3. Critical wedding tests

- Create wedding without existing membership.
- Prevent second active wedding membership.
- Prevent third Admin.
- Prevent removal of final Admin.
- Verify immediate access removal.
- Prevent cross-wedding resource access.

## 50.4. Critical guest tests

- Valid guest invitation.
- Revoked invitation.
- Regenerated invitation.
- Access to uninvited event.
- RSVP count exceeding invitation headcount.
- RSVP submission after deadline.
- Concurrent headcount and RSVP updates.

## 50.5. Critical media tests

- Valid direct upload.
- Oversized upload.
- Invalid image content.
- Expired upload authorisation.
- Storage quota violation.
- Concurrent storage reservations.
- QR visitor attempting gallery access.
- Unapproved photo access.
- Unauthorised event photo access.
- GPS metadata removal.
- Full-resolution download.
- Failed media cleanup and retry.

## 50.6. Critical email tests

- Individual invitation email.
- Batch submission.
- Partial submission failure.
- Unknown provider response.
- Retry duplicate prevention.
- Pending operation continuation.
- Revoked guest link during a pending send.

## 50.7. Critical lifecycle tests

- Archived wedding read access.
- Block archived wedding writes.
- Block new RSVPs after archiving.
- Block new uploads after archiving.
- Reopen wedding.
- Delete wedding and associated media.
- Resume incomplete deletion.

---

# 51. API Implementation Phases

API implementation shall follow the six phases defined in the approved PRD.

## Phase 1 — Application Foundation

API modules:

- Authentication.
- User profile.
- Wedding creation.
- Wedding settings.
- Team management.
- Organiser invitations.

Supporting functionality:

- Database connection.
- Shared API responses.
- Zod validation.
- JWT access and refresh tokens.
- Secure cookies.
- Role-based access.
- Wedding-level isolation.
- Rate limiting.
- Resend integration for essential authentication and team emails.

Expected outcome:

Users can securely register, log in, create a wedding and invite organisers.

---

## Phase 2 — Core Wedding Planning

API modules:

- Events.
- Tasks.
- Expense categories.
- Expenses.
- Vendor management.
- Google Places vendor discovery.
- Dashboard.

Expected outcome:

Organisers can manage core wedding planning information and retrieve consolidated statistics.

---

## Phase 3 — Guest Management and Invitations

API modules:

- Guest groups.
- CSV import.
- Event assignments.
- RSVP.
- Digital invitations.
- Guest invitation access.
- Email batches.
- Manual reminders.

Expected outcome:

Organisers can manage invitation groups, send invitations and collect event-level attendance responses.

---

## Phase 4 — Wedding Website

API modules:

- Website settings.
- Website preview.
- Portal visibility.
- Guest session.
- Guest portal.
- Guest event information.

Expected outcome:

Invited guests can access a personalised, account-free wedding website.

---

## Phase 5 — Gallery and Livestream

API modules:

- Gallery settings.
- Media upload authorisation.
- Direct R2 uploads.
- Image processing.
- Gallery moderation.
- QR upload access.
- Photograph downloads.
- Storage usage.
- YouTube livestream configuration.

Expected outcome:

Guests can contribute photographs, access approved wedding memories and watch embedded livestreams.

---

## Phase 6 — Product Completion and Deployment

API functionality:

- Wedding archiving and reopening.
- Controlled wedding deletion.
- Media cleanup.
- Final integration testing.
- Security verification.
- Rate-limit verification.
- External service quota verification.
- Performance review.
- Production configuration.

Expected outcome:

The complete V1 backend is integrated, verified and ready for public deployment.

---

# 52. API Module Summary

| Module | Base path |
|---|---|
| Authentication | /auth |
| User Profile | /users |
| Wedding Management | /wedding |
| Team Management | /team |
| Dashboard | /dashboard |
| Events | /events |
| Tasks | /tasks |
| Expense Categories | /expense-categories |
| Expenses | /expenses |
| Vendor Management | /vendors |
| Vendor Discovery | /vendors/discover |
| Guest Management | /guests |
| CSV Import | /guests/import |
| RSVP | /guests and /guest/rsvp |
| Digital Invitations | /invitations |
| Email Operations | /emails |
| Wedding Website | /website |
| Guest Portal | /guest |
| Gallery | /gallery |
| Visitor Uploads | /visitor |
| Livestream | /events/:eventId/livestream |
| Shared Configuration | /config |

All modules are implemented within the same Next.js modular monolith.

No additional backend application is required.

---

# 53. Database Collection Mapping

| API module | Primary collections |
|---|---|
| Authentication | users, refresh_tokens, verification_tokens |
| User Profile | users |
| Wedding | weddings, wedding_members |
| Team | wedding_members, organiser_invitations |
| Dashboard | weddings, events, tasks, expenses, guest_groups, guest_event_responses |
| Events | events |
| Tasks | tasks |
| Expenses | expenses, expense_categories |
| Vendors | vendors |
| Guest Management | guest_groups, guest_event_responses |
| RSVP | guest_event_responses, guest_groups |
| Invitations | guest_invitations |
| Emails | email_sends |
| Website | weddings, events |
| Guest Portal | guest_invitations, guest_groups, guest_event_responses, weddings, events |
| Gallery | photos, weddings |
| QR Upload | upload_links, photos |
| Livestream | events |
| Rate Limiting | usage_counters |

The approved 18-collection database architecture remains sufficient for the proposed V1 API.

Small supporting fields may be added during implementation without introducing new collections.

---

# 54. API Features Excluded from V1

The following API modules shall not be implemented in V1.

| Feature | Status |
|---|---|
| Notification centre | V2 |
| Automated task reminders | V2 |
| Automated RSVP reminders | V2 |
| Activity logs | V2 |
| Activity history | V2 |
| Direct WhatsApp messaging | V2 |
| Google sign-in | V2 |
| Vendor attachments | V2 |
| Task comments and subtasks | V2 |
| Expense receipt uploads | V2 |
| Guest data exports | V2 |
| Payments | Out of scope |
| Financial settlements | Out of scope |
| Vendor marketplace | Out of scope |
| Professional planner accounts | Out of scope |
| Internal chat | Out of scope |
| Native livestream broadcasting | Out of scope |
| AI features | Out of scope |
| Native mobile application APIs | No dedicated API required |

---

# 55. Decisions Deferred to Implementation

The following configurations remain open.

## 55.1. Authentication

- Final password hashing library.
- JWT signing algorithm and key management.
- Email verification expiration.
- Password reset expiration.
- Organiser invitation expiration.
- Guest session expiration.
- QR upload session expiration.
- Concurrent refresh coordination details.

## 55.2. Gallery

- Per-wedding storage quota.
- Global storage quota.
- Maximum photograph size.
- Maximum image dimensions.
- Supported image formats.
- Optimised image dimensions and compression quality.
- Maximum files per batch.
- Signed URL validity.
- Temporary upload cleanup schedule.
- Rejected photograph retention.

## 55.3. Email

- Resend batch size.
- Daily and monthly email limits.
- Retry limits.
- Provider idempotency behaviour.
- Email template implementation.
- Production sending domain.

## 55.4. Google Places

- Exact search endpoint.
- Field masks.
- Search result limit.
- Request quotas.
- Provider attribution.
- Permitted external data storage.
- Pricing and billing configuration.

## 55.5. API implementation

- Final field length limits.
- Final default pagination limits.
- Resource-specific sorting options.
- Exact optimistic concurrency coverage.
- OpenAPI generation approach.
- API testing tools.

## 55.6. Product rules

- Account reuse after leaving or deleting a wedding.
- Permanent account deletion and personal-data handling.
- Expense refunds and reversals.
- Accidental deletion recovery policy.

These decisions shall be resolved before their corresponding functionality is publicly deployed.

---

# 56. API Implementation Guidelines

Every API endpoint shall meet the following expectations before being considered complete.

- Route Handler implemented.
- Correct HTTP method used.
- Authentication enforced where required.
- Role permissions enforced.
- Wedding-level isolation enforced.
- Wedding lifecycle checked.
- Zod validation implemented.
- Business rules implemented.
- Database operations correctly scoped.
- Appropriate transaction handling.
- Consistent response structure.
- Meaningful error codes.
- Sensitive information excluded.
- Rate limits applied where necessary.
- External failures handled.
- Important success and failure scenarios verified.

This checklist shall serve as a common definition of done for backend development.

---

# 57. API Design Decisions

| ID | Decision | Reason |
|---|---|---|
| API-001 | REST APIs using Next.js Route Handlers | Simple full-stack architecture |
| API-002 | /api/v1 versioning | Consistent API organisation |
| API-003 | JSON request and response contracts | Standard frontend communication |
| API-004 | Common success and error formats | Predictable error handling |
| API-005 | Cookie-based JWT authentication | Protect browser credentials |
| API-006 | Rotating refresh tokens | Secure session renewal |
| API-007 | Current membership verification | Immediate permission enforcement |
| API-008 | Implicit wedding scope | Simplify APIs and prevent tenant manipulation |
| API-009 | Page-based pagination | Suitable for initial data volume |
| API-010 | Zod input validation | Consistent runtime validation |
| API-011 | Domain-based service architecture | Maintainable business logic |
| API-012 | Separate guest access endpoints | Restrict guest capabilities |
| API-013 | Separate QR upload credentials | Prevent unintended gallery access |
| API-014 | Combined event assignment and RSVP APIs | Avoid redundant data structures |
| API-015 | Batch email operations | Efficient invitation distribution |
| API-016 | Persisted email operation progress | Reliable continuation and retries |
| API-017 | Direct R2 uploads | Avoid large application-server upload requests |
| API-018 | Explicit upload completion | Validate objects before publication |
| API-019 | Separate processing and moderation states | Reliable media workflows |
| API-020 | Signed media URLs | Private viewing and downloads |
| API-021 | Server-side Google Places requests | Protect credentials and usage |
| API-022 | YouTube URL validation and embedding | Simple livestream functionality |
| API-023 | Calculated dashboard statistics | Maintain accurate source data |
| API-024 | Refetch-based collaboration | Avoid real-time infrastructure |
| API-025 | Database-backed usage counters | Avoid Redis dependency |
| API-026 | Resumable external operations | Handle serverless execution constraints |
| API-027 | Entity-specific deletion behaviour | Preserve important historical records |

---

# 58. Final API Design Summary

| Component | Selection |
|---|---|
| API architecture | REST |
| API framework | Next.js Route Handlers |
| Runtime | Node.js |
| Language | TypeScript |
| Base path | /api/v1 |
| Request validation | Zod |
| Database access | Mongoose |
| Authentication | Custom JWT |
| Access token | 15 minutes |
| Refresh session | 7 days |
| Token storage | HTTP-only cookies |
| Authorisation | Admin and Manager RBAC |
| Tenant isolation | Server-resolved weddingId |
| Guest access | Restricted revocable sessions |
| QR access | Upload-only sessions |
| Media storage | Cloudflare R2 |
| Image processing | Sharp |
| Media access | Signed URLs |
| Email | Resend |
| Bulk email | Batches with persistent status |
| Vendor discovery | Google Places |
| Livestream | YouTube Embed |
| Pagination | Page-based |
| Error handling | Common machine-readable codes |
| Collaboration | Refetch-based |
| Logging | Application and Vercel logs |
| Deployment | Vercel |

---

# 59. Project Documentation Structure

Plan My Marriage shall maintain the following five primary design documents.

| Document | Responsibility |
|---|---|
| PRD | Product scope, features and requirements |
| SDD | System architecture and technical decisions |
| DBD | Database schemas and data relationships |
| API Design | Backend contracts, workflows and business implementation |
| UI/UX Design | Screens, navigation, user journeys and visual design |

A separate Low-Level Design Document is not required.

Essential backend service logic, operation sequences, security checks and transaction requirements are included in this API Design Document.

A separate Information Architecture and User Flow Document is not required.

Application structure, navigation, screen inventory and user flows shall be included in the UI/UX Design Document.

---

# 60. Document Approval

**Document:** Plan My Marriage — REST API Design Document

**Version:** 1.0

**API version:** V1

**Product release:** V1

**Status:** Pending review

This document establishes the proposed API contracts and backend implementation guidelines for Plan My Marriage.

It follows the approved PRD v1.1, SDD v1.0 and DBD v1.0.

Subsequent frontend design and backend development shall follow the endpoint structures, business rules, security requirements and operation workflows defined in this document.

Minor implementation-level refinements may be introduced where necessary.

Significant changes to the API architecture or approved product scope shall be reviewed before implementation.

---

**END OF DOCUMENT**

**Plan My Marriage — REST API Design Document v1.0**
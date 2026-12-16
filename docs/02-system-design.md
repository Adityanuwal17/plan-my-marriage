# SYSTEM DESIGN & ARCHITECTURE DOCUMENT

# Plan My Marriage

**Document version:** 1.0  
**Product release:** V1  
**Reference document:** Plan My Marriage — PRD v1.1  
**Document status:** Pending review  
**Product owner:** Aditya Nuwal  
**Architecture:** Modular Monolith  
**Project type:** Portfolio project with real-world usability  
**Last updated:** 15 December 2026

---

# 1. Introduction

Plan My Marriage is a collaborative wedding management web application that enables couples and their families to plan, organise and manage their weddings through a single shared workspace.

The application also provides an account-free guest portal for digital invitations, RSVPs, wedding information, photo sharing and livestreams.

This document defines the system architecture, technology stack, application structure, database strategy, authentication mechanism, security, external integrations and deployment approach required to implement the product.

The architecture is designed for a solo developer and an initial deployment of approximately 20–30 registered weddings.

## 1.1. Purpose of this document

- Establish the technical foundation of the application.
- Define the responsibilities of different system components.
- Establish how different modules communicate.
- Define the database and data isolation strategy.
- Establish authentication and security mechanisms.
- Define external service integrations.
- Establish deployment and operational guidelines.
- Provide a reference for subsequent database design, API design and implementation.

## 1.2. Related documents

| Document | Version | Status |
|---|---|---|
| Product Requirements Document | 1.1 | Approved |
| Architecture Decision Summary | 1.0 | Approved |
| System Design & Architecture Document | 1.0 | Pending review |
| Database Design Document | — | Upcoming |
| API Specification Document | — | Upcoming |
| Low-Level Design Document | — | Upcoming |

---

# 2. Architecture Goals

The architecture of Plan My Marriage shall focus on the following goals.

## 2.1. Simplicity

- Maintain a single application and codebase.
- Avoid unnecessary infrastructure and services.
- Use straightforward architectural patterns.
- Keep development and maintenance manageable.

## 2.2. Modularity

- Organise the application into independent business modules.
- Maintain clear responsibilities between modules.
- Allow individual modules to be developed incrementally.
- Avoid unnecessary dependencies between unrelated features.

## 2.3. Security

- Protect wedding information and personal data.
- Enforce wedding-level data isolation.
- Secure organiser and guest access.
- Protect wedding photographs and financial information.
- Prevent unauthorised application operations.

## 2.4. Maintainability

- Use TypeScript throughout the application.
- Maintain consistent coding conventions.
- Separate presentation, business logic and database operations.
- Use reusable components and utilities.
- Maintain appropriate technical documentation.

## 2.5. Cost efficiency

- Use managed infrastructure wherever practical.
- Utilise available free or low-cost service allowances.
- Limit unnecessary external API calls.
- Control media storage and email usage.
- Avoid dedicated infrastructure that is not required for V1.

## 2.6. Scalability

- Support the expected initial usage comfortably.
- Allow the application to accommodate additional weddings.
- Avoid architectural decisions that unnecessarily restrict future growth.
- Introduce more advanced infrastructure only when required.

---

# 3. Technology Stack

## 3.1. Core application stack

| Category | Technology |
|---|---|
| Architecture | Modular Monolith |
| Full-stack framework | Next.js |
| Routing | Next.js App Router |
| Frontend | React |
| Backend | Next.js Route Handlers |
| Backend runtime | Node.js |
| Programming language | TypeScript |
| API architecture | REST |
| API version | V1 — /api/v1/ |
| Request validation | Zod |

## 3.2. Database and storage

| Category | Technology |
|---|---|
| Database | MongoDB |
| Database hosting | MongoDB Atlas |
| ODM | Mongoose |
| Database architecture | Shared database with wedding-level isolation |
| Object storage | Cloudflare R2 |
| Image processing | Sharp |
| Image delivery | Private signed URLs |

## 3.3. Authentication and security

| Category | Technology or approach |
|---|---|
| Authentication | Custom authentication |
| Session mechanism | JWT |
| Access token validity | 15 minutes |
| Refresh token validity | 7 days |
| Token storage | Secure HTTP-only cookies |
| Refresh token management | Rotation and database-backed revocation |
| Password storage | Secure password hashing |
| Authorisation | Role-Based Access Control |
| Guest access | Revocable invitation tokens |
| QR access | Revocable upload-only tokens |

## 3.4. External integrations

| Integration | Purpose |
|---|---|
| Resend | Transactional emails and wedding invitations |
| Google Places API | Vendor discovery |
| Cloudflare R2 | Wedding media storage |
| YouTube Embed | Wedding livestream |

## 3.5. Development and deployment

| Category | Technology or approach |
|---|---|
| Version control | Git |
| Source code hosting | GitHub |
| Application hosting | Vercel |
| Deployment | Vercel native Git integration |
| Logging | Application and Vercel logs |
| Docker | Not required for V1 |
| GitHub Actions | Not required for V1 |
| Automated testing framework | To be decided later |
| Dedicated monitoring | Not required for V1 |

## 3.6. Frontend technologies to be finalised later

The following decisions will be made during UI/UX design and frontend planning:

- Styling framework.
- UI component library.
- Form management library.
- Client-side state management.
- Server-state management.
- Charting library.
- Table components.
- Icon library.
- Localisation library.
- Design system.

These decisions do not affect the approved high-level system architecture.

---

# 4. Architectural Style

## 4.1. Modular Monolith

Plan My Marriage shall follow a modular monolith architecture.

All frontend functionality, backend APIs and business modules shall reside within a single Next.js application.

Each business module shall maintain its own responsibilities, validation, business logic and database operations where appropriate.

The application shall:

- Maintain a single codebase.
- Maintain a single application deployment.
- Use a shared managed database.
- Organise functionality into logical business modules.
- Allow modules to communicate through internal service calls.
- Avoid independent microservice deployments.

## 4.2. Why Modular Monolith?

- Suitable for a solo developer.
- Easier to develop and maintain.
- Simpler deployment process.
- Lower operational costs.
- Easier debugging.
- Simplified database operations.
- Supports incremental development.
- Avoids distributed system complexity.
- Provides sufficient modularity for future improvements.

## 4.3. Architecture boundaries

The application shall maintain the following logical boundaries:

| Boundary | Responsibility |
|---|---|
| Frontend | User interface and user interactions |
| REST API | HTTP request and response handling |
| Authentication | Identity verification and token management |
| Authorisation | Permission and access checks |
| Business modules | Business logic and application operations |
| Data access | Database queries and persistence |
| Infrastructure | Communication with external services |

Although Vercel may execute different backend routes across multiple function instances, the application remains a single modular monolith at the codebase and deployment level.

---

# 5. High-Level System Architecture

The system shall consist of the following major components:

1. Organiser application.
2. Guest application.
3. Next.js frontend.
4. Next.js REST API backend.
5. Authentication and authorisation layer.
6. Business modules.
7. MongoDB Atlas database.
8. External service integrations.
9. Cloudflare R2 media storage.
10. Vercel hosting infrastructure.

## 5.1. System architecture diagram

```text
                   APPLICATION USERS
         ┌────────────┬────────────┬────────────┐
         │   Admin    │  Manager   │   Guest    │
         └──────┬─────┴──────┬─────┴──────┬─────┘
                └────────────┼────────────┘
                             │ HTTPS
                             ▼
     ┌──────────────────────────────────────────┐
     │              VERCEL HOSTING              │
     │                                          │
     │  ┌────────────────────────────────────┐  │
     │  │          NEXT.JS APPLICATION       │  │
     │  │                                    │  │
     │  │  Frontend: React + TypeScript      │  │
     │  │  Organiser Workspace              │  │
     │  │  Guest Portal                     │  │
     │  └─────────────────┬──────────────────┘  │
     │                    │ REST API            │
     │  ┌─────────────────▼──────────────────┐  │
     │  │       NEXT.JS ROUTE HANDLERS       │  │
     │  │           Node.js Runtime          │  │
     │  │                                    │  │
     │  │ Authentication | RBAC | Validation │  │
     │  └─────────────────┬──────────────────┘  │
     │                    │                     │
     │  ┌─────────────────▼──────────────────┐  │
     │  │         BUSINESS MODULES          │  │
     │  │                                    │  │
     │  │ Auth      Wedding      Team        │  │
     │  │ Events    Tasks        Expenses    │  │
     │  │ Guests    Invitations  Vendors     │  │
     │  │ Gallery   Dashboard    Portal      │  │
     │  └─────────────────┬──────────────────┘  │
     │                    │                     │
     │  ┌─────────────────▼──────────────────┐  │
     │  │    DATA ACCESS & INFRASTRUCTURE    │  │
     │  │ Mongoose | External Service APIs   │  │
     │  └─────────────────┬──────────────────┘  │
     └────────────────────┼─────────────────────┘
                          │
          ┌───────────────┼────────────────┐
          │               │                │
          ▼               ▼                ▼
     MongoDB Atlas   Cloudflare R2    External APIs
     Application     Photographs      Resend
     Data            and Media        Google Places
```

YouTube livestream playback shall occur directly within the guest's browser using the embedded YouTube player.

Photograph uploads and downloads shall also communicate directly with Cloudflare R2 using permissions issued by the backend.

---

# 6. Application Components

## 6.1. Organiser application

The authenticated application used by Admins and Managers.

Responsibilities:

- Wedding dashboard.
- Wedding setup and settings.
- Team management.
- Event management.
- Task management.
- Expense tracking.
- Guest management.
- Vendor management and discovery.
- Digital invitations.
- Wedding website configuration.
- Gallery moderation.
- Livestream configuration.

## 6.2. Guest application

An account-free application accessible through authorised links.

Responsibilities:

- Display personalised wedding information.
- Display invited wedding events.
- Collect RSVP responses.
- Display venue details.
- Display authorised wedding photographs.
- Provide photograph upload functionality.
- Display embedded YouTube livestreams.

## 6.3. REST API backend

The backend shall be implemented using Next.js Route Handlers running on the Node.js runtime.

Responsibilities:

- Handle incoming HTTP requests.
- Authenticate requests.
- Validate user input.
- Enforce authorisation.
- Execute business operations.
- Communicate with the database.
- Communicate with external services.
- Return consistent HTTP responses.

No separate Express application shall be required.

## 6.4. Database

MongoDB Atlas shall store structured application data.

Responsibilities:

- User information.
- Wedding information.
- Membership and roles.
- Wedding events.
- Tasks.
- Expenses.
- Guests and RSVP records.
- Vendor information.
- Invitation credentials.
- Authentication sessions.
- Photograph metadata.
- Email send records.

## 6.5. Object storage

Cloudflare R2 shall store actual image files.

Responsibilities:

- Wedding cover images.
- Event cover images.
- Full-resolution photographs.
- Optimised gallery photographs.
- Temporary uploads awaiting validation.

Actual image files shall not be stored directly in MongoDB.

---

# 7. Application Modules

The application shall be divided into the following business modules.

| Module | Responsibility |
|---|---|
| Authentication | Registration, login, verification, password reset and JWT management |
| Wedding | Wedding profile, settings and lifecycle |
| Team | Organiser membership, roles and invitations |
| Dashboard | Consolidated wedding statistics |
| Events | Wedding events and event-related information |
| Tasks | Responsibilities, assignments and completion tracking |
| Expenses | Expense recording and financial summaries |
| Guests | Invitation groups and event-wise attendance |
| Invitations | Digital invitations, RSVP access and email sending |
| Vendors | Vendor directory and Google Places discovery |
| Gallery | Photograph uploads, processing, moderation and access |
| Guest Portal | Personalised guest-facing wedding experience |
| Livestream | YouTube URL configuration and embedded playback |
| Localisation | English and Hindi interface support |

Livestream and localisation may be implemented as smaller components within relevant modules rather than requiring complex independent module structures.

## 7.1. Shared functionality

The following functionality shall be reusable across modules:

- Authentication helpers.
- Authorisation helpers.
- Wedding membership checks.
- Request validation.
- Database connection management.
- Pagination.
- Error handling.
- Date and time utilities.
- Currency utilities.
- Email integration.
- Media storage integration.
- Logging utilities.
- Application configuration.

## 7.2. Module communication

Modules shall communicate using internal service functions where required.

For example:

- Expense Service provides financial information to Dashboard Service.
- Guest Service provides attendance information to Event Service.
- Invitation Service uses Email Service to send invitations.
- Gallery Service uses Storage Service to manage photographs.
- Vendor Service uses Google Places Service for discovery.

Modules shall not communicate with one another through unnecessary internal HTTP requests.

---

# 8. Application Layered Architecture

The application shall follow a domain-based layered architecture.

## 8.1. Presentation layer

Responsibilities:

- Render pages and user interfaces.
- Display application data.
- Collect user inputs.
- Perform client-side form validation.
- Display loading, success and error states.
- Communicate with REST APIs.

The presentation layer shall not directly access MongoDB or contain critical business rules.

## 8.2. API layer

Responsibilities:

- Receive HTTP requests.
- Authenticate the request.
- Validate request parameters and body.
- Invoke the appropriate business service.
- Return HTTP responses.
- Handle application errors.

Next.js Route Handlers shall remain lightweight and shall not contain large amounts of business logic.

## 8.3. Service layer

Responsibilities:

- Implement business rules.
- Enforce application permissions.
- Coordinate operations across modules.
- Validate relationships between entities.
- Manage database operations through repositories.
- Communicate with infrastructure services.

For example, the Expense Service shall ensure that an expense belongs to the correct wedding, has a valid amount and references an authorised event or vendor.

## 8.4. Repository layer

Responsibilities:

- Query MongoDB.
- Create, update and delete records.
- Perform database aggregations.
- Apply wedding-level query restrictions.
- Manage database-specific operations.

Simple modules may use lightweight repositories rather than introducing unnecessary abstractions.

## 8.5. Model layer

Responsibilities:

- Define Mongoose schemas.
- Define database field types.
- Define document relationships.
- Define required fields.
- Define database indexes.
- Apply model-level validation.

## 8.6. Infrastructure layer

Responsibilities:

- MongoDB connection management.
- Cloudflare R2 communication.
- Resend email communication.
- Google Places API communication.
- Image processing.
- Application configuration.

---

# 9. Proposed Project Structure

The following folder structure shall serve as the initial project organisation.

```text
plan-my-marriage/
│
├── src/
│   │
│   ├── app/
│   │   ├── (public)/
│   │   ├── (auth)/
│   │   ├── (organiser)/
│   │   ├── (guest)/
│   │   │
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── auth/
│   │   │       ├── wedding/
│   │   │       ├── team/
│   │   │       ├── dashboard/
│   │   │       ├── events/
│   │   │       ├── tasks/
│   │   │       ├── expenses/
│   │   │       ├── guests/
│   │   │       ├── invitations/
│   │   │       ├── vendors/
│   │   │       ├── gallery/
│   │   │       └── guest/
│   │   │
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── wedding/
│   │   ├── team/
│   │   ├── dashboard/
│   │   ├── events/
│   │   ├── tasks/
│   │   ├── expenses/
│   │   ├── guests/
│   │   ├── invitations/
│   │   ├── vendors/
│   │   ├── gallery/
│   │   └── guest-portal/
│   │
│   ├── components/
│   ├── hooks/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── storage/
│   │   ├── email/
│   │   ├── image-processing/
│   │   └── google-places/
│   │
│   ├── shared/
│   │   ├── auth/
│   │   ├── validation/
│   │   ├── errors/
│   │   ├── constants/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── config/
│   │
│   └── messages/
│       ├── en.json
│       └── hi.json
│
├── public/
├── docs/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 9.1. Example business module

```text
expenses/
├── expense.model.ts
├── expense.repository.ts
├── expense.service.ts
├── expense.validation.ts
├── expense.types.ts
└── expense.constants.ts
```

Not every module must contain every file type. Files shall be introduced according to actual requirements.

The final folder conventions shall be established during low-level design.

---

# 10. API Architecture

## 10.1. REST API

The application shall use REST APIs for frontend-to-backend communication.

All business operations exposed to the browser shall use Next.js Route Handlers.

The application shall not use:

- Express.js.
- GraphQL.
- tRPC.
- Server Actions for business operations.

Server Components may access protected server-side services directly when rendering pages. They must use the same authentication, authorisation and business rules as the REST APIs.

## 10.2. API versioning

All application APIs shall use the following base path:

```text
/api/v1/
```

This allows future API versions to be introduced without unnecessarily affecting existing contracts.

## 10.3. HTTP methods

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Create records or initiate operations |
| PATCH | Update existing records |
| DELETE | Delete or revoke records |

## 10.4. Example API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/v1/auth/register | Register organiser |
| POST | /api/v1/auth/login | Login |
| POST | /api/v1/auth/logout | Logout |
| POST | /api/v1/auth/refresh | Refresh access token |
| GET | /api/v1/wedding | Get wedding details |
| PATCH | /api/v1/wedding | Update wedding |
| GET | /api/v1/events | Get events |
| POST | /api/v1/events | Create event |
| GET | /api/v1/tasks | Get tasks |
| POST | /api/v1/tasks | Create task |
| GET | /api/v1/expenses | Get expenses |
| POST | /api/v1/expenses | Record expense |
| GET | /api/v1/guests | Get guest groups |
| GET | /api/v1/vendors | Get saved vendors |
| GET | /api/v1/vendors/discover | Discover vendors |
| GET | /api/v1/gallery/photos | Get photographs |

These endpoints are illustrative. The complete endpoint list and request-response contracts shall be defined in the API Specification Document.

## 10.5. API request lifecycle

```text
Incoming HTTP Request
          │
          ▼
Authentication
          │
          ▼
Authorisation
          │
          ▼
Zod Request Validation
          │
          ▼
Business Service
          │
          ▼
Database / External Service
          │
          ▼
HTTP Response
```

Public operations such as registration shall use their own appropriate validation and abuse-prevention controls.

Guest operations shall use guest-specific access checks instead of organiser authentication.

## 10.6. API response conventions

Successful response example:

```json
{
  "success": true,
  "data": {
    "id": "resource-id",
    "name": "Example resource"
  }
}
```

Error response example:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please provide valid information."
  }
}
```

These are proposed response conventions. The final structure shall be defined during API design.

## 10.7. HTTP status codes

| Status code | Purpose |
|---|---|
| 200 | Successful operation |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Conflict or duplicate resource |
| 422 | Validation failed |
| 429 | Request limit exceeded |
| 500 | Unexpected server error |
| 502 | External service failure |
| 503 | Service temporarily unavailable |

## 10.8. API guidelines

- Validate all external inputs.
- Use consistent response formats.
- Support pagination for large datasets.
- Support filtering and searching where required.
- Enforce authorisation on the backend.
- Never expose internal stack traces.
- Avoid duplicate business logic.
- Return meaningful error messages.
- Avoid exposing unnecessary database fields.

---

# 11. Database Architecture

## 11.1. Database selection

MongoDB Atlas shall be used as the managed database service.

The application shall use Mongoose to define schemas, models, indexes and database operations.

## 11.2. Database strategy

| Area | Approach |
|---|---|
| Database type | Document-oriented database |
| Hosting | MongoDB Atlas |
| Data access | Mongoose |
| Tenancy | Shared collections |
| Tenant identifier | weddingId |
| Relationships | ObjectId references where appropriate |
| Configuration data | Embedded documents |
| Large business datasets | Separate collections |
| Media storage | External Cloudflare R2 storage |
| Financial representation | Integer paise |
| Date and time | UTC with appropriate timezone information |

## 11.3. Proposed database collections

| Collection | Purpose |
|---|---|
| users | Registered user accounts |
| weddings | Wedding profile and configuration |
| wedding_members | Wedding membership and roles |
| organiser_invitations | Pending organiser invitations |
| events | Wedding events |
| tasks | Wedding responsibilities |
| expenses | Recorded wedding expenses |
| expense_categories | Custom expense categories |
| guest_groups | Family-level guest information |
| guest_event_responses | Event assignments and RSVP responses |
| guest_invitations | Guest invitation access records |
| vendors | Wedding vendor directory |
| photos | Photograph metadata and moderation status |
| upload_links | QR-based upload credentials |
| refresh_tokens | Authentication refresh sessions |
| verification_tokens | Verification and password reset credentials |
| email_sends | Invitation email send status and retry information |
| usage_counters | Persistent external service and abuse-prevention limits |

These collections are preliminary and may be consolidated where appropriate during detailed database modelling.

## 11.4. Conceptual entity relationships

| Entity | Relationship |
|---|---|
| Wedding → Organisers | One-to-many through membership |
| User → Wedding membership | Maximum one active wedding membership |
| Wedding → Events | One-to-many |
| Wedding → Tasks | One-to-many |
| Wedding → Expenses | One-to-many |
| Wedding → Guest groups | One-to-many |
| Wedding → Vendors | One-to-many |
| Wedding → Photographs | One-to-many |
| Event → Tasks | One-to-many |
| Event → Expenses | One-to-many |
| Event ↔ Guest groups | Many-to-many through RSVP records |
| Event ↔ Vendors | Many-to-many |
| Vendor → Expenses | One-to-many |
| User → Assigned tasks | One-to-many |
| Guest group → Invitation | One current active invitation |

## 11.5. Embedding and referencing

Small and closely related configuration data may be embedded within its parent document.

Examples:

- Wedding website settings.
- Gallery settings.
- Wedding preferences.
- Invitation theme settings.

Large and independently managed records shall use separate collections.

Examples:

- Tasks.
- Expenses.
- Guests.
- Vendors.
- Photographs.
- Events.

The application shall not store the entire wedding inside a single large MongoDB document.

## 11.6. Database indexing

Indexes shall be designed around actual application queries.

Common index requirements include:

- Wedding ID.
- Wedding ID and record status.
- Wedding ID and event ID.
- Wedding ID and assigned organiser.
- Wedding ID and payment date.
- Guest group and event combinations.
- Unique user email.
- Unique active wedding membership.
- Token hashes and expiration dates.

Indexes shall also support common filtering and pagination operations.

## 11.7. Data consistency

- Validate relationships before creating records.
- Prevent references to records belonging to another wedding.
- Use atomic database updates where appropriate.
- Use transactions for critical multi-document operations.
- Enforce unique business constraints at the database level where possible.
- Prevent concurrent operations from creating a third Admin.
- Prevent concurrent membership operations from leaving a wedding without an Admin.
- Prevent accidental removal of historical expenses.
- Use version-based conflict detection for important concurrent edits where necessary.

## 11.8. Database connection management

The application shall reuse MongoDB connections within available Node.js runtime instances where possible.

It shall not create unnecessary database connections for every request.

Connection pooling and database configuration shall be selected according to Vercel's execution model and the MongoDB Atlas cluster limits.

## 11.9. Backup and recovery

- The database backup capabilities of the selected Atlas plan shall be reviewed.
- A practical backup and recovery procedure shall be established before public deployment.
- Database credentials shall be restricted.
- Production data shall not be used directly in development environments.
- Important database changes shall be documented.

Detailed schema definitions, validation constraints, indexes and relationships shall be covered in the Database Design Document.

---

# 12. Multi-Tenancy Architecture

Plan My Marriage is a multi-tenant application because multiple independent weddings share the same application infrastructure.

## 12.1. Tenant definition

Each wedding represents an independent tenant.

A wedding may have multiple organisers, guests, events, expenses, vendors and photographs.

## 12.2. Tenancy strategy

The application shall use:

- One shared application.
- One shared production database.
- Shared database collections.
- Logical isolation through wedding IDs.
- Server-side membership and permission checks.

Separate databases or collections for each wedding shall not be required.

## 12.3. Tenant isolation rules

- Every wedding-specific record must belong to a valid wedding.
- Organisers can access only their associated wedding.
- Guests can access only information authorised by their invitation.
- QR visitors can only perform permitted upload operations.
- All protected database operations must include appropriate wedding-level restrictions.
- The backend must determine the authorised wedding from verified credentials.
- A wedding ID provided by the frontend must never be trusted without verification.
- Media access must enforce the same tenant isolation rules as database access.

## 12.4. Example scoped database query

```typescript
Expense.findOne({
  _id: expenseId,
  weddingId: authorisedWeddingId
});
```

This prevents an organiser from retrieving another wedding's expense simply by changing the expense ID in a request.

Similar restrictions shall be applied to all relevant read, update and delete operations.

---

# 13. Authentication Architecture

## 13.1. Authentication approach

The application shall implement custom authentication using established security and cryptographic libraries.

A third-party authentication framework shall not be required.

## 13.2. Authentication functionality

- User registration.
- Email verification.
- Login.
- Logout.
- Password reset.
- Access token generation.
- Refresh token generation.
- Refresh token rotation.
- Session revocation.

## 13.3. Password security

- Passwords shall never be stored in plain text.
- Passwords shall be hashed using an established password hashing algorithm.
- Argon2id is the preferred approach, subject to runtime compatibility.
- bcrypt may be considered as an alternative.
- Login attempts shall be rate-limited.
- Password reset tokens shall be single-use and time-limited.
- Authentication responses shall avoid unnecessary account-existence disclosure.

## 13.4. JWT strategy

The application shall use short-lived JWT access tokens and rotating refresh tokens.

| Token | Validity | Purpose |
|---|---|---|
| Access token | 15 minutes | Authenticate protected requests |
| Refresh token | 7 days | Obtain a new access token |
| Email verification token | To be finalised | Verify registered email |
| Password reset token | To be finalised | Reset forgotten password |

Access tokens shall contain only the necessary identity and session information.

Refresh tokens shall be backed by revocable database session records.

## 13.5. Token storage

Authentication tokens shall be stored using secure HTTP-only cookies.

Cookie configuration shall include appropriate:

- HttpOnly restrictions.
- Secure flags in production.
- SameSite settings.
- Cookie paths.
- Expiration settings.

Authentication tokens shall not be stored in browser local storage.

## 13.6. Login workflow

```text
User submits email and password
                 │
                 ▼
Validate request
                 │
                 ▼
Find user and verify password
                 │
                 ▼
Verify account status
                 │
                 ▼
Generate access and refresh tokens
                 │
                 ▼
Store refresh session in MongoDB
                 │
                 ▼
Set secure HTTP-only cookies
                 │
                 ▼
Return successful login response
```

## 13.7. Protected request workflow

1. User sends a request to a protected endpoint.
2. Backend retrieves the access token from its cookie.
3. Backend verifies the token signature and expiration.
4. Backend validates the associated user and session.
5. Backend retrieves current wedding membership.
6. Backend verifies the required permissions.
7. Backend executes the requested operation.

## 13.8. Token refresh workflow

1. Access token expires.
2. Client requests the refresh endpoint.
3. Backend validates the refresh token and session.
4. Backend verifies that the session has not been revoked or expired.
5. Backend generates a new access token.
6. Backend generates a new refresh token.
7. Backend atomically replaces the previous refresh token record.
8. Updated tokens are stored in secure cookies.
9. The client retries the original request where appropriate.

Concurrent refresh requests shall be handled carefully to avoid invalidating legitimate sessions unintentionally.

Refresh token reuse detection shall be considered when implementing token rotation.

## 13.9. Session revocation

Refresh sessions shall support revocation.

Sessions may be revoked when:

- The user logs out.
- The user resets their password.
- The user's account is disabled.
- Suspicious token reuse is detected.
- An authorised security operation invalidates the session.

Protected requests shall verify current session validity and wedding membership where required.

Logout or membership removal must not leave the user with unauthorised access merely because a JWT has not yet expired.

## 13.10. Authentication libraries

The proposed implementation libraries are:

| Library | Purpose |
|---|---|
| jose | JWT signing and verification |
| Argon2id or bcrypt library | Password hashing |
| Node.js crypto | Secure random token generation and hashing |
| Zod | Authentication request validation |
| Mongoose | User and session persistence |

Final library versions shall be selected during implementation.

---

# 14. Authorisation Architecture

## 14.1. Role-Based Access Control

The application shall maintain two authenticated roles:

- Admin.
- Manager.

Guest and QR access shall be managed separately through restricted access credentials.

## 14.2. Organiser authorisation

Each protected organiser operation shall verify:

- Valid authentication.
- Current session validity.
- Active wedding membership.
- Required role.
- Ownership of the requested wedding resource.
- Wedding lifecycle restrictions.

## 14.3. Admin permissions

Admins shall have:

- Full planning functionality.
- Organiser management permissions.
- Role management permissions.
- Core wedding configuration permissions.
- Wedding archiving and reopening permissions.
- Wedding deletion permissions.

## 14.4. Manager permissions

Managers shall have:

- Full shared planning access.
- Event management.
- Task management.
- Expense management.
- Guest management.
- Vendor management.
- Invitation management.
- Gallery moderation.
- Livestream configuration.

Managers shall not be permitted to perform restricted administrative operations.

## 14.5. Centralised permission checks

Reusable permission functions may include:

```typescript
requireAuthenticatedUser()

requireWeddingMembership()

requireAdmin()

requireEditableWedding()

requireGuestAccess()

requireEventAccess()

requireUploadPermission()
```

The final implementation may use different function names.

Authorisation shall be enforced on the backend, not only by hiding frontend controls.

## 14.6. Archived wedding restrictions

When a wedding is archived:

- Planning records become read-only.
- New expenses cannot be recorded.
- Tasks cannot be modified.
- RSVPs cannot be submitted.
- New photographs cannot be uploaded.
- Authorised viewing remains available.

Admins may reopen an archived wedding.

Essential privacy and access-revocation operations shall remain available as defined in the PRD.

---

# 15. Guest Access Architecture

Guests shall not be required to create accounts.

## 15.1. Guest invitation tokens

Each guest invitation shall use a cryptographically random access token.

The invitation token shall be associated with:

- Wedding.
- Invitation group.
- Access status.
- Token hash.
- Creation date.
- Expiration date, if configured.

Event permissions shall be determined from the guest group's current invited events.

## 15.2. Guest access workflow

```text
Guest opens invitation link
             │
             ▼
Backend validates invitation token
             │
             ▼
Verify guest group and wedding
             │
             ▼
Create restricted guest access session
             │
             ▼
Redirect to clean guest portal URL
             │
             ▼
Display authorised wedding information
```

Restricted guest sessions must continue to respect invitation revocation and changes to event assignments.

## 15.3. Guest token security

- Tokens shall be generated using secure random values.
- Token hashes shall be stored where practical.
- Tokens shall support revocation.
- Tokens shall support regeneration.
- Regeneration shall invalidate previous access credentials.
- Raw tokens shall not be unnecessarily exposed in application logs.
- Guest access shall not expose organiser APIs or internal information.
- Guest portal responses shall not be publicly cached.

## 15.4. Guest permissions

Guests may access:

- Their own invitation.
- Invited event information.
- Their invitation group's RSVP.
- Authorised event photographs.
- Authorised livestreams.
- Selected contact information.

Guests cannot access:

- Internal dashboard.
- Expenses.
- Tasks.
- Complete guest lists.
- Vendor directory.
- Team management.
- Other guest groups' RSVP records.

## 15.5. QR upload access

QR upload tokens shall be separate from guest invitation tokens.

A QR upload token grants only permission to submit photographs to an authorised wedding upload destination.

It does not grant:

- Guest portal access.
- Gallery viewing.
- Photograph downloading.
- RSVP access.
- Organiser access.

---

# 16. Media Storage Architecture

## 16.1. Storage provider

Cloudflare R2 shall be used for wedding media storage.

The application shall communicate with R2 using its S3-compatible interface.

## 16.2. Media storage strategy

Every gallery photograph shall have two logical versions.

| Version | Purpose |
|---|---|
| Full-resolution photograph | Original-resolution download |
| Optimised photograph | Efficient gallery browsing |

Full-resolution downloads shall preserve image resolution while removing sensitive GPS metadata.

This means the downloaded file may not be byte-for-byte identical to the uploaded file.

## 16.3. Storage organisation

A proposed object key structure is:

```text
weddings/
└── wedding-id/
    ├── covers/
    │   ├── wedding/
    │   └── events/
    │
    └── gallery/
        └── photo-id/
            ├── original.jpg
            └── preview.webp

temporary/
└── upload-id/
```

Actual object keys and file extensions shall be generated securely based on validated file types.

The storage key structure shall not be treated as an access-control mechanism.

## 16.4. Photograph metadata

MongoDB shall store photograph metadata rather than image binaries.

Proposed metadata includes:

- Photograph ID.
- Wedding ID.
- Associated event ID.
- Original image storage key.
- Optimised image storage key.
- Image dimensions.
- File sizes.
- Validated image format.
- Upload source.
- Upload timestamp.
- Processing status.
- Moderation status.

## 16.5. Direct upload architecture

Image files shall be uploaded directly to Cloudflare R2 using short-lived presigned upload URLs.

This prevents large image files from passing through the application server as part of browser upload requests.

## 16.6. Upload workflow

```text
Guest or organiser selects photograph
                  │
                  ▼
Request upload authorisation
                  │
                  ▼
Backend validates access and reserves quota
                  │
                  ▼
Generate short-lived presigned upload URL
                  │
                  ▼
Browser uploads directly to private R2 storage
                  │
                  ▼
Client confirms upload completion
                  │
                  ▼
Backend verifies actual uploaded object
                  │
                  ▼
Validate and process image using Sharp
                  │
                  ▼
Store sanitised full-resolution image
and optimised viewing version
                  │
                  ▼
Save photograph metadata in MongoDB
                  │
                  ▼
Pending Review or Approved
```

Guest-uploaded photographs shall require moderation before being published.

## 16.7. Image processing

Sharp shall be used within the Node.js backend to process photographs, subject to Vercel's execution and memory limits.

Image processing shall include:

- Validate actual image content.
- Validate image dimensions and file size.
- Reject unsupported or invalid images.
- Correct image orientation where necessary.
- Remove sensitive GPS metadata.
- Preserve full-resolution image dimensions.
- Generate an optimised viewing version.
- Save processed images to private storage.
- Remove unnecessary temporary uploads.

Image processing shall be bounded and retryable.

The application shall not assume that an untracked background operation will continue after an HTTP response has been returned.

If representative image processing workloads exceed Vercel's practical limits, an appropriate managed processing approach shall be evaluated during gallery implementation.

## 16.8. Photograph processing states

| State | Description |
|---|---|
| Upload Pending | Upload permission has been issued |
| Processing | Uploaded image is being validated and processed |
| Ready | Image processing completed successfully |
| Failed | Image processing failed |

Moderation status shall be maintained separately:

- Pending Review.
- Approved.
- Rejected.

A photograph must be successfully processed before it can become visible to authorised guests.

## 16.9. Gallery viewing

When an organiser or guest opens the gallery:

1. Backend validates the user's access.
2. Backend retrieves authorised photograph metadata.
3. Backend checks processing and moderation status.
4. Backend generates short-lived viewing URLs.
5. Frontend displays optimised photographs.
6. Additional photographs are loaded incrementally.

Gallery browsing shall not load full-resolution images by default.

## 16.10. Photograph downloads

When a user requests a full-resolution download:

1. Backend validates current access.
2. Backend verifies download permissions.
3. Backend generates a short-lived signed download URL.
4. Browser downloads the sanitised full-resolution photograph directly from R2.

Existing signed URLs may remain usable until they expire. Their validity period shall therefore be kept short.

## 16.11. Media security

- R2 buckets shall remain private.
- Upload and download URLs shall have limited validity.
- Upload permissions shall be restricted to specific objects.
- Uploaded objects shall be validated before publication.
- File-size limits shall be enforced.
- Image-dimension limits shall be enforced.
- Unsupported file types shall be rejected.
- Upload rate limits shall be enforced.
- Guest uploads shall require moderation.
- Event-level gallery permissions shall be enforced.
- R2 CORS settings shall restrict browser access appropriately.
- Failed and abandoned uploads shall be cleaned up.
- Temporary files shall never appear in the published gallery.

## 16.12. Storage quota

The application shall support configurable storage quotas.

The exact per-wedding storage quota, maximum photograph size, batch limits and supported image formats shall be finalised during gallery implementation.

Quota calculations shall account for:

- Full-resolution photographs.
- Optimised photographs.
- Cover images.
- Event images.
- Pending upload reservations.

Both per-wedding and overall application storage limits shall be considered to control operational costs.

## 16.13. Media retention

Photographs shall remain available after a wedding is archived.

Media shall be retained until:

- An authorised organiser deletes a photograph.
- An authorised Admin deletes the wedding.
- Applicable privacy or data-deletion requirements require removal.

Existing photographs shall remain subject to configured storage limits.

No automatic 12-month photograph deletion policy shall be introduced in V1.

---

# 17. Email Architecture

## 17.1. Email provider

Resend shall be used for all application email communication.

## 17.2. Supported email types

| Email type | Sending approach |
|---|---|
| Email verification | Individual |
| Password reset | Individual |
| Organiser invitation | Individual |
| Wedding invitation | Individual or batch |
| Manual RSVP reminder | Individual or batch |

Automated notifications and automated reminder scheduling are deferred to V2.

## 17.3. Email integration

The application shall maintain a reusable email service responsible for:

- Rendering email content.
- Sending emails through Resend.
- Handling provider responses.
- Recording send status where required.
- Handling failed email operations.
- Supporting batch email sending.

## 17.4. Batch email strategy

Wedding invitation and reminder emails may be sent in bounded batches.

For example, if an organiser selects 150 guest groups, the application may divide them into three batches of 50 emails.

The actual batch size shall depend on Resend's supported API limits, configured quotas and Vercel's execution limits.

## 17.5. Batch email workflow

```text
Organiser selects guest groups
                │
                ▼
Validate groups and email addresses
                │
                ▼
Create persistent email send records
                │
                ▼
Divide recipients into bounded batches
                │
                ▼
Send batch through Resend
                │
                ▼
Record provider response
                │
                ▼
Update individual send statuses
                │
                ▼
Allow retry of unsuccessful emails
```

Large sending operations shall be processed through bounded requests so that interrupted operations can be resumed without relying on permanently running background processes.

## 17.6. Email send statuses

Proposed statuses:

| Status | Description |
|---|---|
| Pending | Email is waiting to be submitted |
| Sending | Submission is in progress |
| Accepted | Resend has accepted the email |
| Failed | Email submission failed |
| Retry Pending | Email is eligible for another attempt |

An accepted email does not guarantee that the recipient received or opened it.

Advanced delivery analytics and open tracking are not required.

## 17.7. Email reliability

- Persist send status.
- Prevent accidental duplicate sending.
- Use stable idempotency identifiers where supported.
- Retry transient failures appropriately.
- Respect provider rate limits.
- Respect daily and monthly sending limits.
- Report failed operations clearly.
- Support manual retries in V1.
- Avoid retrying invalid recipient addresses unnecessarily.

No dedicated email queue, Redis instance or permanently running email worker shall be required for V1.

## 17.8. Email domain configuration

Before production deployment:

- Configure an appropriate sending domain.
- Complete required Resend domain verification.
- Configure applicable email authentication records.
- Verify transactional email templates.
- Confirm provider sending allowances and limitations.

---

# 18. Vendor Discovery Architecture

## 18.1. External integration

Google Places API shall be used to discover nearby wedding service providers.

The integration shall remain lightweight.

## 18.2. Vendor discovery functionality

- Search by location.
- Search by vendor category.
- Support optional custom search terms.
- Display available business information.
- Display ratings where available.
- Provide Google Maps links.
- Allow organisers to add discovered vendors to their vendor directory.

## 18.3. Vendor discovery workflow

```text
Organiser selects location and category
                   │
                   ▼
Next.js Vendor Discovery API
                   │
                   ▼
Validate access and search parameters
                   │
                   ▼
Check configured API usage limits
                   │
                   ▼
Request Google Places results
                   │
                   ▼
Return permitted business information
                   │
                   ▼
Organiser selects a vendor
                   │
                   ▼
Save vendor to My Vendors
```

## 18.4. Integration guidelines

- Google Places requests shall be initiated by the backend.
- The API key shall remain protected.
- Searches shall occur only when explicitly requested.
- Search results shall be limited.
- Only necessary API fields shall be requested.
- Additional business details shall be retrieved when needed.
- Per-user and application-wide request limits shall be enforced.
- Google-provided information shall be displayed and retained only as permitted by applicable Google Maps Platform policies.
- Required Google attribution shall be displayed.
- Google Place IDs may be retained according to applicable policies.

## 18.5. Failure handling

If Google Places is unavailable:

- Display a meaningful error message.
- Allow the organiser to retry.
- Keep manually saved vendors accessible.
- Allow vendors to be added manually.
- Prevent failed searches from affecting other modules.

The vendor directory shall remain independent of Google Places availability.

---

# 19. Livestream Architecture

## 19.1. Integration approach

Wedding livestreams shall be supported through simple YouTube embedding.

The application shall not implement its own streaming infrastructure.

## 19.2. Livestream workflow

```text
Organiser adds YouTube livestream URL
                   │
                   ▼
Backend validates supported YouTube URL
                   │
                   ▼
Extract and store video ID
                   │
                   ▼
Associate video with wedding event
                   │
                   ▼
Authorised guest opens event
                   │
                   ▼
Display embedded YouTube player
```

## 19.3. Livestream requirements

- Accept valid supported YouTube URLs.
- Extract the video ID securely.
- Associate the livestream with a wedding event.
- Allow organisers to enable or disable visibility.
- Display the player only to authorised guests.
- Provide a direct YouTube fallback when embedding is unavailable.

## 19.4. Excluded functionality

- YouTube Data API integration.
- YouTube account authentication.
- Native streaming server.
- Video processing.
- Video storage.
- Livestream analytics.
- Automated live-status detection.
- Livestream chat integration.

Access restrictions apply to the Plan My Marriage guest portal. The privacy of the external stream depends on the organiser's YouTube configuration.

---

# 20. Dashboard Architecture

The dashboard shall display information derived from existing wedding records.

## 20.1. Dashboard data sources

| Dashboard information | Source |
|---|---|
| Wedding countdown | Wedding profile |
| Upcoming events | Events |
| Pending tasks | Tasks |
| Completed tasks | Tasks |
| Overdue tasks | Tasks |
| Task completion percentage | Tasks |
| Total expenses | Expenses |
| Category-wise expenses | Expenses |
| Invited guest count | Guest groups |
| Confirmed attendance | Event RSVP records |
| My tasks | Assigned tasks |

## 20.2. Calculation strategy

Dashboard statistics shall be calculated using:

- Indexed MongoDB queries.
- MongoDB aggregation pipelines.
- Business service calculations where appropriate.

Separate precomputed dashboard records shall not be required initially.

## 20.3. Dashboard workflow

```text
Organiser opens dashboard
             │
             ▼
Dashboard API / Server-side Service
             │
             ▼
Validate wedding membership
             │
             ▼
Retrieve relevant wedding statistics
             │
             ▼
Combine and format results
             │
             ▼
Display dashboard
```

## 20.4. Dashboard consistency

- Expense changes shall update calculated expenditure.
- Task changes shall update progress statistics.
- RSVP changes shall update attendance information.
- Event changes shall update event summaries.
- Shared dashboard information shall be consistent for all organisers.

Dashboard information shall reflect the latest underlying records when retrieved.

---

# 21. Collaboration and State Management

## 21.1. Collaboration approach

The application shall use refetch-based collaboration.

When an organiser modifies a record:

1. The frontend sends a REST API request.
2. The backend validates and processes the operation.
3. MongoDB stores the updated information.
4. The frontend refreshes the relevant data.
5. Other organisers receive updated information when they reload or refetch.

## 21.2. Data refresh strategy

The application may refetch information:

- After successful creation.
- After successful modification.
- After successful deletion.
- When navigating to a page.
- When returning to the application.
- When the user manually refreshes.

Limited periodic polling may be introduced if a particular screen requires it.

## 21.3. Concurrent updates

Multiple organisers may modify wedding records simultaneously.

The application shall:

- Use atomic database updates where appropriate.
- Prevent invalid concurrent operations.
- Detect conflicting edits for important records where necessary.
- Return meaningful conflict responses.
- Preserve valid existing information.

## 21.4. Excluded real-time functionality

The application shall not require:

- WebSockets.
- Socket.IO.
- Real-time collaborative editing.
- Server-Sent Events.
- Distributed synchronisation infrastructure.

---

# 22. Caching and Performance

## 22.1. Caching strategy

| Data | Caching approach |
|---|---|
| Public landing pages | Static rendering where appropriate |
| Public assets | Browser and CDN caching |
| Organiser information | Authorised dynamic retrieval |
| Guest portal information | Authorised dynamic retrieval |
| Dashboard statistics | Database queries and aggregations |
| Gallery photographs | Optimised image delivery |
| Vendor discovery | On-demand external requests |

Private wedding information shall not be placed in publicly shared caches.

Any application-level caching of sensitive information must preserve wedding and user isolation.

## 22.2. Performance guidelines

- Use indexed database queries.
- Retrieve only required database fields.
- Paginate large datasets.
- Avoid unnecessary external API calls.
- Use optimised gallery images.
- Load images incrementally.
- Upload and download media directly through R2.
- Avoid unnecessary internal HTTP requests.
- Reuse database connections where possible.

## 22.3. Frontend rendering strategy

The application shall use Next.js rendering capabilities according to individual page requirements.

- Public pages may use static rendering.
- Protected organiser pages may use dynamic rendering.
- Guest pages shall enforce access checks before retrieving private data.
- Interactive forms and uploads may use Client Components.
- Server Components may be used for appropriate server-rendered content.

## 22.4. Redis

Redis shall not be required in V1.

Persistent counters and MongoDB-backed records may be used for operations requiring shared state.

Redis may be introduced in the future if actual performance or infrastructure requirements justify it.

---

# 23. Background Processing Strategy

The application shall avoid dedicated worker infrastructure in V1.

| Operation | Approach |
|---|---|
| Individual email | Direct Resend request |
| Bulk invitations | Bounded email batches |
| Email retries | Persisted status and manual or bounded retries |
| Photograph upload | Direct R2 upload |
| Image processing | Bounded Node.js processing |
| Photograph processing retry | Persisted processing state |
| Token expiration | Database expiration mechanisms |
| Temporary media cleanup | Controlled maintenance operation |
| Automated reminders | V2 |

Operations that must be retried or resumed shall maintain persistent state.

The application shall not rely on:

- Permanently running processes.
- Critical in-memory queues.
- Untracked asynchronous operations.
- Persistent local filesystem storage.

Dedicated job queues may be considered later if measured workloads require them.

---

# 24. Security Architecture

Security shall be considered throughout application development.

## 24.1. Security controls

| Area | Security approach |
|---|---|
| Transport security | HTTPS |
| Password security | Secure password hashing |
| Authentication | JWT access and refresh tokens |
| Token storage | Secure HTTP-only cookies |
| Refresh sessions | Rotation and revocation |
| Authorisation | Role and membership checks |
| Tenant isolation | Wedding-scoped database operations |
| Guest access | Secure revocable invitation tokens |
| QR access | Upload-only tokens |
| Request validation | Zod |
| Database validation | Mongoose |
| Media security | Private R2 storage |
| File access | Short-lived signed URLs |
| API credentials | Protected server-side configuration |
| Abuse prevention | Persistent rate limiting |
| Archived weddings | Server-side write restrictions |

## 24.2. Input validation

All incoming request data shall be validated.

Validation shall cover:

- Request bodies.
- Query parameters.
- Route parameters.
- Database identifiers.
- Email addresses.
- Monetary amounts.
- Date and time values.
- RSVP headcounts.
- External URLs.
- File information.
- CSV import data.

Client-side validation shall improve usability but shall not replace backend validation.

## 24.3. CSRF protection

Because authentication uses cookies, the application shall implement appropriate cross-site request protection.

This may include:

- SameSite cookie settings.
- Origin validation.
- CSRF tokens where required.
- Restrictions on unsafe cross-origin requests.

## 24.4. Browser security

Appropriate browser security headers shall be configured.

These may include:

- Content Security Policy.
- Frame restrictions.
- Content type protection.
- Referrer Policy.
- HTTPS enforcement.
- Other relevant browser security controls.

The Content Security Policy shall permit only the external resources required for supported integrations, including YouTube embedding.

## 24.5. Rate limiting

Rate limiting shall be applied to sensitive or costly operations.

Examples:

- Login attempts.
- Registration.
- Password reset.
- Email verification requests.
- Organiser invitation creation.
- Guest invitation emails.
- Guest token validation.
- QR upload authorisation.
- Photograph uploads.
- Google Places searches.

Rate limits requiring consistency across requests shall use persistent storage or another appropriate deployment-compatible mechanism.

Critical rate limiting shall not rely solely on in-memory counters.

## 24.6. Secret management

Sensitive configuration shall be stored through environment variables or managed platform configuration.

Examples:

- MongoDB connection credentials.
- JWT signing secrets.
- Resend API key.
- Cloudflare R2 credentials.
- Google Places API key.

Secrets shall not be committed to GitHub or exposed to the frontend.

## 24.7. Data privacy

- Wedding information shall remain isolated.
- Guest contact information shall not be publicly exposed.
- Media shall require authorised access.
- Sensitive image GPS metadata shall be removed.
- Invitation credentials shall not be unnecessarily exposed.
- Organisers shall be able to revoke guest access.
- Sensitive information shall not be unnecessarily included in application logs.
- Data deletion shall cover both database records and associated external media.

---

# 25. Error Handling and Logging

## 25.1. Error handling

The application shall maintain consistent error handling across modules.

Common application errors include:

- Authentication failure.
- Permission denied.
- Validation failure.
- Resource not found.
- Duplicate resource.
- Concurrent update conflict.
- Archived wedding restriction.
- External service failure.
- Rate limit exceeded.
- Storage quota exceeded.

## 25.2. Error handling guidelines

- Return appropriate HTTP status codes.
- Provide understandable error messages.
- Avoid exposing internal implementation details.
- Avoid exposing database errors directly to users.
- Avoid exposing stack traces.
- Allow users to retry appropriate failed operations.
- Preserve existing records when an operation fails.

## 25.3. Logging strategy

V1 shall rely on standard application logs and Vercel-provided logs.

The application may use a lightweight shared logging utility.

Logs may cover:

- Application errors.
- Failed API operations.
- Authentication failures.
- External API failures.
- Email submission failures.
- Image processing failures.
- Deployment errors.

## 25.4. Logging restrictions

Logs shall not include:

- Plain-text passwords.
- Raw JWTs.
- Refresh tokens.
- Guest invitation tokens.
- QR upload tokens.
- External API secrets.
- Unnecessary personal or wedding information.

## 25.5. Monitoring scope

Dedicated monitoring tools shall not be required in V1.

The following are excluded initially:

- Sentry.
- Prometheus.
- Grafana.
- Dedicated logging infrastructure.
- Complex observability platforms.

User-facing activity logs and activity history remain deferred to V2.

---

# 26. Deployment Architecture

## 26.1. Hosting provider

Vercel shall host the complete Next.js application.

The application shall use Vercel's native GitHub integration for builds and deployments.

## 26.2. Deployment workflow

```text
Local Development
        │
        ▼
Git Commit
        │
        ▼
Push to GitHub
        │
        ▼
Vercel Build
        │
        ▼
Preview / Production Deployment
        │
        ▼
Connect to Managed External Services
```

## 26.3. Deployment environments

| Environment | Purpose |
|---|---|
| Development | Local development and testing |
| Preview | Reviewing feature branches and changes |
| Production | Publicly deployed application |

Development and preview environments shall use appropriate non-production resources and restricted credentials.

Production wedding data must not be exposed to development or preview environments.

## 26.4. Git workflow

A simple Git workflow shall be followed.

- Maintain a main production branch.
- Create feature branches for individual modules or improvements.
- Review changes before merging.
- Use meaningful commit messages.
- Maintain versioned documentation.
- Deploy production changes through the configured production branch.

A separate GitHub Actions pipeline is not required for V1.

## 26.5. Vercel execution considerations

The application shall account for the managed serverless or function-based execution environment.

- Do not depend on a permanently running Node.js process.
- Do not depend on persistent local file storage.
- Do not store critical application state only in memory.
- Reuse database connections where possible.
- Keep API operations within supported execution limits.
- Perform direct media uploads and downloads through R2.
- Use bounded image processing operations.
- Use bounded email sending operations.
- Persist operations that may need retries.

## 26.6. Deployment configuration

Before production deployment:

- Configure the application domain.
- Configure HTTPS.
- Configure environment variables.
- Configure MongoDB Atlas access.
- Configure Cloudflare R2 permissions and CORS.
- Configure the Resend sending domain.
- Configure Google Places credentials and usage limits.
- Verify production security settings.
- Confirm hosting plan suitability.

The deployment region shall be selected based on supported regions, service availability and proximity to the primary Indian audience.

## 26.7. Docker and infrastructure

The application shall not require:

- Docker.
- Kubernetes.
- Self-managed servers.
- Self-managed load balancers.
- Infrastructure orchestration.
- Custom deployment pipelines.

---

# 27. Environment Configuration

The application shall maintain environment-specific configuration.

A proposed environment variable structure is:

```text
APP_URL=

MONGODB_URI=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

RESEND_API_KEY=
EMAIL_FROM=

R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=

GOOGLE_PLACES_API_KEY=
```

The final variable names and requirements shall be defined during implementation.

## Configuration guidelines

- Maintain an `.env.example` file without real credentials.
- Keep local environment files outside version control.
- Validate required configuration.
- Separate development and production credentials.
- Restrict credentials to required operations.
- Rotate compromised credentials.
- Expose only explicitly approved public configuration to the browser.

---

# 28. Localisation Architecture

The application shall support English and Hindi.

## 28.1. Localisation requirements

- Maintain separate translation resources.
- Support language switching.
- Remember the selected language.
- Support localised invitation content.
- Support localised guest portal content.
- Support Unicode user-generated information.
- Use appropriate date and currency formatting.

## 28.2. Proposed translation structure

```text
messages/
├── en.json
└── hi.json
```

## 28.3. Localisation guidelines

- Avoid hardcoding interface text unnecessarily.
- Keep translation keys consistent.
- Do not automatically translate user-generated content.
- Preserve names and descriptions in their original language.
- Ensure Hindi text is displayed correctly.

The final localisation library shall be selected during frontend planning.

---

# 29. Application Scale and Capacity

The initial application shall be designed for approximately 20–30 registered weddings.

## 29.1. Proposed workload assumptions

| Metric | Initial design assumption |
|---|---:|
| Registered weddings | 20–30 |
| Simultaneously active weddings | 3–5 |
| Organisers per wedding | 5–10 |
| Admins per wedding | Maximum 2 |
| Guests per wedding | 100–500 typical |
| Invitation groups per wedding | Up to 500 |
| Events per wedding | 5–15 |
| Tasks per wedding | 100–300 |
| Expenses per wedding | 100–500 |
| Vendors per wedding | 20–50 |
| Photographs per wedding | 300–500 |
| Concurrent guest visitors per wedding | 50–100 |
| Concurrent photograph uploads per wedding | 10–20 |

These figures are planning assumptions rather than measured infrastructure capacities or fixed application limits.

## 29.2. Expected traffic peaks

The application may experience increased usage during:

- Wedding invitation distribution.
- RSVP collection.
- Wedding celebrations.
- Livestream access.
- QR-based photograph uploads.
- Post-wedding gallery browsing.

## 29.3. Database volume

For 30 registered weddings, the proposed workload assumptions indicate approximately:

| Data type | Estimated upper planning volume |
|---|---:|
| Organisers | 300 |
| Events | 450 |
| Tasks | 9,000 |
| Expenses | 15,000 |
| Vendors | 1,500 |
| Guest groups | 15,000 |
| Photographs | 15,000 |

These volumes exclude RSVP records, authentication records, email records and other supporting data.

This workload does not justify introducing database sharding, separate databases per wedding or distributed database infrastructure.

## 29.4. Media storage estimation

Media storage is expected to be a larger resource requirement than ordinary application records.

Example calculation:

- Registered weddings: 25.
- Photographs per wedding: 500.
- Average full-resolution photograph: 4 MB.
- Average optimised photograph: 150 KB.

Estimated storage:

| Media type | Storage |
|---|---:|
| Full-resolution photographs | 50 GB |
| Optimised photographs | 1.875 GB |
| Total | Approximately 51.88 GB |

This estimate excludes temporary uploads, cover images, rejected photographs and backups.

Actual storage usage shall depend on the configured quota and uploaded photograph sizes.

---

# 30. Operational Cost Strategy

The application shall aim to utilise available free or low-cost infrastructure allowances.

## 30.1. Cost management

| Service | Cost-control approach |
|---|---|
| Vercel | Efficient application execution and single deployment |
| MongoDB Atlas | Appropriately sized managed cluster and efficient queries |
| Cloudflare R2 | Storage quotas and optimised image delivery |
| Resend | Email limits and bounded batches |
| Google Places | On-demand requests and restricted usage |
| YouTube | External video hosting |
| GitHub | Standard repository management |

## 30.2. Cost-control guidelines

- Avoid unnecessary external API requests.
- Avoid storing duplicate media unnecessarily.
- Limit temporary media retention.
- Restrict guest upload abuse.
- Configure per-wedding storage quotas.
- Configure global service usage limits.
- Respect external provider quotas.
- Review actual usage periodically.
- Avoid adding infrastructure without a demonstrated need.

## 30.3. Provider pricing verification

Before enabling public production usage, the following shall be verified:

- Vercel plan eligibility and execution limits.
- MongoDB Atlas cluster limits and backup capabilities.
- Cloudflare R2 storage and operation pricing.
- Resend email quotas and batch limits.
- Google Places API pricing and free usage allowances.
- Applicable billing and service requirements.

Free operation is a target rather than a guaranteed outcome.

---

# 31. Data Lifecycle and Wedding Archiving

## 31.1. Wedding lifecycle

The application shall support:

- Planning.
- Ongoing.
- Completed.
- Archived.

## 31.2. Active wedding

While a wedding is active:

- Organisers may manage planning records.
- Guests may respond to invitations.
- Photograph uploads may be enabled.
- Guest portal information may be updated.

## 31.3. Archived wedding

When a wedding is archived:

- Planning records become read-only.
- New RSVPs are disabled.
- New photograph uploads are disabled.
- Existing records remain accessible.
- Authorised guests may continue viewing the gallery.
- Existing photographs remain stored.

An Admin may reopen the wedding.

## 31.4. Wedding deletion

Wedding deletion shall be restricted to Admins and require explicit confirmation.

The deletion workflow shall:

1. Prevent further ordinary wedding operations.
2. Revoke organiser and guest access.
3. Revoke upload credentials.
4. Identify associated database records.
5. Identify associated R2 objects.
6. Delete or otherwise appropriately handle wedding data.
7. Record and retry incomplete cleanup operations.
8. Remove associated media and database records according to the defined deletion policy.

Deletion across MongoDB and Cloudflare R2 cannot be performed as one database transaction. Therefore, the operation shall be designed to handle partial failures safely.

The exact deletion, account reuse and recovery rules shall be finalised during detailed design.

---

# 32. Testing Strategy

Automated testing framework selection is deferred at this stage.

However, every implementation phase shall include appropriate verification before being considered complete.

## 32.1. Initial testing approach

- Manual functional testing.
- REST API testing.
- Database operation verification.
- Authentication testing.
- Authorisation testing.
- Responsive interface testing.
- External service integration testing.
- End-to-end user journey testing.

## 32.2. Critical test scenarios

| Area | Scenario |
|---|---|
| Authentication | Invalid and expired tokens are rejected |
| Authentication | Refresh token rotation works correctly |
| Authentication | Revoked sessions cannot access protected resources |
| Team | A third Admin cannot be added |
| Team | The last Admin cannot be removed |
| Team | Removed organisers lose workspace access |
| Multi-tenancy | Wedding A cannot access Wedding B |
| Expenses | Totals remain accurate after updates |
| Guests | RSVP cannot exceed invited headcount |
| Invitations | Revoked links cannot grant access |
| Gallery | QR visitors cannot browse private photographs |
| Gallery | Unapproved photographs are not visible |
| Gallery | Unauthorised downloads are rejected |
| Gallery | Invalid images and excessive uploads are rejected |
| Email | Failed batches can be retried safely |
| Vendors | Google Places failure does not affect My Vendors |
| Lifecycle | Archived weddings reject ordinary modifications |
| Deletion | Database and media cleanup is handled correctly |

## 32.3. Automated testing

Vitest, Playwright or other testing frameworks may be selected later.

Automated tests for critical security and business rules should be introduced before public deployment where practical.

No dedicated automated testing framework is mandated at this stage.

---

# 33. Incremental Implementation Plan

The application shall be implemented according to the six phases defined in PRD v1.1.

## Phase 1 — Application Foundation

### Technical deliverables

- Next.js project setup.
- TypeScript configuration.
- Initial folder structure.
- Environment configuration.
- MongoDB Atlas connection.
- Mongoose setup.
- Shared API response handling.
- Zod validation foundation.
- Custom authentication.
- JWT access and refresh tokens.
- Email verification and password reset.
- Wedding creation.
- Team management.
- Role-based authorisation.
- Wedding-level data isolation.
- Initial application layout.

### Expected outcome

A secure application foundation where organisers can register, log in, create a wedding and invite family members.

---

## Phase 2 — Core Wedding Planning

### Technical deliverables

- Event models and APIs.
- Task models and APIs.
- Expense models and APIs.
- Expense calculations.
- Vendor models and APIs.
- Google Places integration.
- Vendor discovery usage controls.
- Dashboard queries and aggregations.
- Shared search and filtering.
- Cross-module entity relationships.

### Expected outcome

Organisers can collaboratively manage their wedding events, tasks, expenses and vendors.

---

## Phase 3 — Guest Management and Invitations

### Technical deliverables

- Guest group models.
- Event assignment relationships.
- RSVP models and APIs.
- CSV guest import.
- Guest invitation token generation.
- Guest access validation.
- Invitation themes.
- Resend integration.
- Batch email operations.
- Persistent email send statuses.
- Manual reminder emails.
- Guest statistics.

### Expected outcome

Organisers can invite guest groups and collect event-wise RSVP responses without requiring guest registration.

---

## Phase 4 — Wedding Website and Guest Portal

### Technical deliverables

- Guest-facing application routes.
- Restricted guest access sessions.
- Personalised wedding pages.
- Event schedules.
- Venue information.
- Invitation and RSVP integration.
- Guest portal visibility controls.
- English and Hindi guest interface.
- Responsive guest experience.

### Expected outcome

Guests can securely access their personalised wedding portal and relevant event information.

---

## Phase 5 — Gallery and Livestream

### Technical deliverables

- Cloudflare R2 integration.
- Private storage configuration.
- Presigned upload URLs.
- Photograph metadata models.
- QR upload token generation.
- Guest photograph upload.
- Image validation.
- Sharp image processing.
- GPS metadata removal.
- Optimised image generation.
- Full-resolution photograph retention.
- Gallery moderation.
- Authorised viewing and downloads.
- Storage quotas and cleanup.
- YouTube livestream embedding.

### Expected outcome

Guests can upload photographs, view approved memories and watch embedded wedding livestreams.

---

## Phase 6 — Product Completion and Deployment

### Technical deliverables

- Wedding archiving and reopening.
- Wedding deletion workflows.
- Complete localisation.
- Final responsive interface verification.
- Cross-module integration testing.
- Authentication and security verification.
- Performance testing.
- External service quota verification.
- Production environment configuration.
- Vercel production deployment.
- Project documentation.
- Defect resolution.

### Expected outcome

A complete, integrated and publicly deployed V1 application.

---

# 34. Architecture Decision Records

The following records summarise the approved architectural decisions and their reasoning.

| ID | Decision | Reason |
|---|---|---|
| ADR-001 | Modular Monolith | Simple development, deployment and maintenance |
| ADR-002 | Full-stack Next.js | Avoid a separate frontend and backend application |
| ADR-003 | Node.js Route Handlers | Provide backend APIs without Express |
| ADR-004 | TypeScript | Improve maintainability and type safety |
| ADR-005 | REST API | Simple and standard application communication |
| ADR-006 | /api/v1/ versioning | Support consistent API organisation |
| ADR-007 | MongoDB Atlas | Managed database infrastructure |
| ADR-008 | Mongoose | Structured schemas and convenient database access |
| ADR-009 | Shared database tenancy | Avoid separate databases for each wedding |
| ADR-010 | Custom authentication | Demonstrate backend engineering fundamentals |
| ADR-011 | JWT access and refresh tokens | Short-lived access and persistent session renewal |
| ADR-012 | Secure HTTP-only cookies | Protect tokens from direct browser-script access |
| ADR-013 | Refresh token rotation | Improve session security and revocation |
| ADR-014 | Zod validation | Validate incoming runtime data |
| ADR-015 | Cloudflare R2 | Dedicated object storage for wedding media |
| ADR-016 | Preserve full-resolution photos | Allow high-quality wedding photograph downloads |
| ADR-017 | Optimised viewing images | Reduce gallery bandwidth and loading times |
| ADR-018 | Remove sensitive GPS metadata | Protect photograph privacy |
| ADR-019 | Sharp image processing | Generate optimised image versions |
| ADR-020 | Retain archived photographs | Preserve access to post-wedding memories |
| ADR-021 | Resend | Simplify email communication |
| ADR-022 | Batch email sending | Efficiently distribute wedding invitations |
| ADR-023 | Persist email send status | Support reliable retries and duplicate prevention |
| ADR-024 | Google Places API | Provide simple vendor discovery |
| ADR-025 | YouTube Embed | Avoid native livestream infrastructure |
| ADR-026 | Refetch-based collaboration | Avoid unnecessary real-time complexity |
| ADR-027 | Vercel | Managed Next.js deployment |
| ADR-028 | Native GitHub integration | Simplify deployment without custom pipelines |
| ADR-029 | Application and Vercel logs | Avoid dedicated monitoring infrastructure |
| ADR-030 | No Redis or dedicated workers | Reduce infrastructure complexity |
| ADR-031 | Initial scale of 20–30 weddings | Align architecture with realistic portfolio usage |

These decisions shall remain the architectural baseline for V1 unless a concrete implementation constraint requires reconsideration.

---

# 35. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Excessive development complexity | Maintain modular monolith and strict V1 scope |
| Custom authentication vulnerabilities | Use established libraries and verify security-sensitive workflows |
| JWT misuse | Short-lived access tokens, rotating refresh tokens and secure cookies |
| Cross-wedding data exposure | Enforce wedding-level authorisation and scoped queries |
| Concurrent membership updates | Atomic operations and appropriate database transactions |
| Unauthorised guest access | Secure and revocable invitation tokens |
| QR upload misuse | Upload-only credentials, moderation and usage limits |
| Increasing media storage costs | Configurable per-wedding and global quotas |
| Vercel image processing limits | Bounded processing and representative workload validation |
| Abandoned image uploads | Temporary storage and cleanup operations |
| Duplicate emails | Persistent send records and idempotency |
| Email quota exhaustion | Batch limits and usage controls |
| Google Places API charges | On-demand searches and persistent request limits |
| External service outages | Graceful failure handling and independent core modules |
| MongoDB connection exhaustion | Connection reuse and appropriate pool configuration |
| Incomplete wedding deletion | Persistent cleanup state and retryable deletion |
| Long-term archived media growth | Storage monitoring and controlled onboarding |
| Solo development workload | Incremental implementation and module-level verification |

---

# 36. Technologies and Patterns Excluded from V1

The following technologies and architectural patterns shall not be introduced unless a specific requirement justifies them.

| Technology or pattern | Reason |
|---|---|
| Microservices | Unnecessary complexity |
| Express.js | Next.js Route Handlers are sufficient |
| GraphQL | REST satisfies application requirements |
| tRPC | Additional API complexity |
| Server Actions for business operations | Maintain consistent REST architecture |
| Third-party authentication frameworks | Custom authentication is an approved project objective |
| Kubernetes | No container orchestration requirement |
| Docker | Not required for managed Vercel deployment |
| GitHub Actions | Native deployment integration is sufficient |
| Redis | No demonstrated caching or queue requirement |
| Kafka | No distributed event streaming requirement |
| RabbitMQ | No dedicated message broker requirement |
| BullMQ workers | No dedicated background worker requirement |
| WebSockets | Refetch-based collaboration is sufficient |
| Socket.IO | Real-time collaboration is unnecessary |
| Elasticsearch | MongoDB queries satisfy initial search requirements |
| Database sharding | Initial application scale does not require it |
| Event sourcing | Excessive domain complexity |
| CQRS | No demonstrated need |
| Sentry | Dedicated monitoring deferred |
| Prometheus and Grafana | Unnecessary observability infrastructure |
| Native streaming infrastructure | YouTube handles livestream playback |
| AI services | Outside approved product scope |

---

# 37. Decisions Deferred to Detailed Design

The following decisions shall be resolved during subsequent design or implementation stages.

## 37.1. Database design

- Final collection structure.
- Detailed Mongoose schemas.
- Required and optional fields.
- Exact relationships.
- Unique constraints.
- Database indexes.
- Transaction boundaries.
- Deletion behaviour.
- Backup and recovery procedures.

## 37.2. API design

- Complete REST endpoint list.
- Request and response contracts.
- Pagination conventions.
- Filter and search parameters.
- Error codes.
- Idempotency behaviour.
- API documentation.

## 37.3. Authentication implementation

- JWT signing algorithm and key management.
- Final password hashing library.
- Exact cookie names and paths.
- Email verification expiry.
- Password reset expiry.
- Concurrent refresh handling.
- Guest session expiry.
- Organiser invitation expiry.
- QR upload token expiry.

## 37.4. Media configuration

- Wedding storage quota.
- Global application storage quota.
- Maximum image file size.
- Maximum image dimensions.
- Supported image formats.
- Optimised image dimensions and quality.
- Maximum upload batch size.
- Signed URL expiry.
- Image processing execution limits.
- Temporary image retention and cleanup schedule.

## 37.5. Email and external integrations

- Resend batch size.
- Email sending quotas.
- Email retry limits.
- Google Places endpoint selection.
- Google Places result limits.
- Google Places field selection.
- External API usage quotas.
- Provider pricing verification.
- External integration timeout configuration.

## 37.6. Frontend design

- Styling framework.
- UI component library.
- Design system.
- State management library.
- Form library.
- Charting library.
- Localisation library.
- Detailed page structure.
- Responsive layout patterns.

## 37.7. Testing and deployment

- Automated testing frameworks.
- Test coverage expectations.
- Load-testing approach.
- MongoDB Atlas cluster tier.
- Vercel hosting plan.
- Deployment region.
- Production domain configuration.

These deferred decisions do not prevent approval of the high-level architecture.

---

# 38. Software Development Life Cycle

The project shall continue through the following stages.

| Stage | Status |
|---|---|
| Product ideation | Completed |
| Product discovery | Completed |
| Feature scope finalisation | Approved |
| PRD v1.1 | Approved |
| Architecture discovery | Completed |
| Architecture decisions | Approved |
| System Design & Architecture Document v1.0 | Pending review |
| Database design | Upcoming |
| Low-Level Design | Upcoming |
| API specifications | Upcoming |
| Information architecture and user flows | Upcoming |
| UI/UX design | Upcoming |
| Development backlog | Upcoming |
| Incremental implementation | Upcoming |
| Testing and integration | Upcoming |
| Production deployment | Upcoming |
| Product validation | Upcoming |

---

# 39. Final Architecture Summary

| Component | Final selection |
|---|---|
| Architecture | Modular Monolith |
| Frontend | Next.js, React and TypeScript |
| Backend | Next.js Route Handlers |
| Runtime | Node.js |
| API | REST — /api/v1/ |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | Custom JWT authentication |
| Access token | 15 minutes |
| Refresh token | 7 days, rotating |
| Token storage | Secure HTTP-only cookies |
| Authorisation | RBAC and wedding membership |
| Multi-tenancy | Wedding-level logical isolation |
| Validation | Zod |
| Object storage | Cloudflare R2 |
| Image processing | Sharp |
| Gallery viewing | Optimised photographs |
| Photograph downloads | Full resolution with sensitive GPS metadata removed |
| Media retention | Until wedding or photograph deletion |
| Email | Resend |
| Bulk emails | Batches with persisted send status and retries |
| Vendor discovery | Google Places API |
| Livestream | YouTube Embed |
| Collaboration | Refetch-based |
| Hosting | Vercel |
| Version control | Git and GitHub |
| Deployment | Vercel native Git integration |
| Logging | Application and Vercel logs |
| Dedicated monitoring | Not required |
| Docker | Not required |
| GitHub Actions | Not required |
| Automated testing frameworks | Deferred |
| UI technology selection | Deferred to UI/UX design |
| Initial scale | 20–30 registered weddings |

---

# 40. Document Approval

**Document:** Plan My Marriage — System Design & Architecture Document

**Version:** 1.0

**Product release:** V1

**Status:** Pending review

This document defines the technical architecture required to implement the approved Plan My Marriage PRD v1.1.

The architecture is intended to remain simple, modular, secure, maintainable and economical.

Subsequent database design, low-level design, API specifications, development and deployment activities shall align with the decisions defined in this document.

Significant changes to the architecture shall be reviewed before being introduced.

---

**END OF DOCUMENT**

**Plan My Marriage — System Design & Architecture Document v1.0**
# DATABASE DESIGN DOCUMENT

# Plan My Marriage

**Document version:** 1.0  
**Product release:** V1  
**Document status:** Pending review  
**Product owner:** Aditya Nuwal  
**Database:** MongoDB Atlas  
**ODM:** Mongoose  
**Programming language:** TypeScript  
**Last updated:** 15 December 2026

---

# 1. Introduction

Plan My Marriage is a collaborative wedding management application that allows couples and their families to manage wedding events, tasks, expenses, vendors, guests, invitations and photographs through a shared workspace.

The database will serve as the central source of information for both the organiser application and the guest portal.

This document defines how application data will be structured, stored, related, validated, accessed and maintained throughout the wedding lifecycle.

## 1.1. Purpose

- Define the database architecture.
- Identify the required MongoDB collections.
- Define collection schemas and field types.
- Establish relationships between entities.
- Define validation rules and database constraints.
- Establish indexing strategies.
- Define authentication-related data storage.
- Ensure wedding-level data isolation.
- Establish data retention and deletion behaviour.
- Provide a foundation for API design and backend implementation.

## 1.2. Reference documents

| Document | Version | Status |
|---|---|---|
| Product Requirements Document | 1.1 | Approved |
| System Design & Architecture Document | 1.0 | Approved |
| Database Design Document | 1.0 | Pending review |
| Low-Level Design Document | — | Upcoming |
| API Specification Document | — | Upcoming |

---

# 2. Database Design Principles

## 2.1. Wedding-centric data model

The wedding will be the central business entity of the application.

Every wedding-specific record shall be associated with a wedding through a `weddingId`.

This includes:

- Organiser memberships.
- Events.
- Tasks.
- Expenses.
- Vendors.
- Guests.
- Invitations.
- RSVP records.
- Photographs.

## 2.2. Structured document modelling

Although MongoDB is a flexible document database, the application shall maintain well-defined schemas using Mongoose.

This will help ensure:

- Consistent data structures.
- Valid field types.
- Predictable relationships.
- Easier validation.
- Maintainable application code.
- Reliable business operations.

## 2.3. Simplicity

- Avoid unnecessary collections.
- Avoid unnecessary duplication.
- Avoid excessive nesting.
- Avoid storing derived statistics when they can be calculated efficiently.
- Use separate collections for independently managed entities.
- Embed small configuration objects within their parent documents.

## 2.4. Security

- Isolate data between different weddings.
- Store sensitive credentials securely.
- Never store plain-text passwords.
- Never store raw refresh tokens.
- Restrict access to private media.
- Validate relationships between wedding records.

## 2.5. Maintainability

- Follow consistent naming conventions.
- Maintain reusable schema definitions.
- Use meaningful field names.
- Maintain database indexes.
- Keep application validation and database validation aligned.

---

# 3. Database Architecture

## 3.1. Database technology

| Component | Technology |
|---|---|
| Database | MongoDB |
| Database hosting | MongoDB Atlas |
| ODM | Mongoose |
| Backend runtime | Node.js |
| Application language | TypeScript |
| Input validation | Zod |
| Media storage | Cloudflare R2 |

## 3.2. Database structure

The application will use a shared database with shared collections.

Different weddings will not have separate databases or collections.

```text
MongoDB Atlas Cluster
│
└── plan_my_marriage
    │
    ├── users
    ├── weddings
    ├── wedding_members
    ├── events
    ├── tasks
    ├── expenses
    ├── vendors
    ├── guest_groups
    ├── guest_event_responses
    ├── guest_invitations
    ├── photos
    └── Supporting collections
```

All wedding-specific collections will contain records belonging to different weddings, logically isolated through the `weddingId` field.

## 3.3. Environment separation

| Environment | Database |
|---|---|
| Local development | plan_my_marriage_dev |
| Preview and testing | plan_my_marriage_preview |
| Production | plan_my_marriage_prod |

Non-production environments must not have access to production wedding information.

Separate databases and restricted database credentials shall be maintained for each environment. Separate Atlas projects or clusters may be used if required by security or operational constraints.

---

# 4. Database Naming Conventions

## 4.1. Collection names

Collection names shall use plural snake_case.

Examples:

- users
- weddings
- wedding_members
- guest_groups
- guest_event_responses
- refresh_tokens

Explicit collection names shall be defined in Mongoose where necessary.

## 4.2. Field names

Database fields shall use camelCase.

Examples:

- weddingId
- userId
- guestGroupId
- createdAt
- updatedAt
- paymentDate

## 4.3. Mongoose model names

Mongoose models shall use singular PascalCase.

Examples:

- User
- Wedding
- WeddingMember
- Event
- Task
- Expense
- GuestGroup
- GuestEventResponse

## 4.4. Enumeration values

Stored enumeration values shall use consistent machine-readable strings.

Examples:

- admin
- manager
- pending
- in_progress
- completed
- not_attending

The frontend shall display user-friendly and localised labels instead of directly displaying database enumeration values.

---

# 5. Common Database Conventions

## 5.1. Primary identifiers

MongoDB ObjectId shall be used as the primary identifier for application documents.

Every collection will contain an `_id` field.

Relationships between collections shall generally use ObjectId references.

## 5.2. Common fields

Most business collections will contain the following fields.

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Unique document identifier |
| weddingId | ObjectId | Associated wedding, where applicable |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Last modification timestamp |

Where appropriate, records may also include:

| Field | Type | Purpose |
|---|---|---|
| createdBy | ObjectId | User who created the record |
| updatedBy | ObjectId | User who last modified the record |

These fields provide basic record attribution. They do not constitute a product activity history or audit log.

## 5.3. Timestamps

Mongoose timestamps shall be enabled for applicable collections.

All actual timestamps shall be stored in UTC.

Examples:

- Event start and end timestamps.
- Account creation.
- Token expiry.
- Photograph upload time.
- RSVP submission time.

Calendar-only dates shall be stored as validated YYYY-MM-DD strings where a time of day is unnecessary.

Examples:

- Primary wedding date.
- Expense payment date.
- Task due date.

The wedding timezone will determine the local interpretation of these dates.

## 5.4. Monetary values

Financial amounts shall be stored as integer paise rather than floating-point rupee values.

Example:

| Displayed amount | Stored value |
|---|---:|
| ₹100 | 10000 |
| ₹1,250.50 | 125050 |
| ₹25,000 | 2500000 |

V1 will support INR only.

Monetary amounts must be safe integers within supported application limits.

## 5.5. Optional fields

Optional fields may be omitted or stored as null according to the applicable schema.

The application shall use a consistent approach within each collection.

## 5.6. Schema validation

Validation shall occur at three levels.

| Level | Responsibility |
|---|---|
| Zod | Validate incoming API requests |
| Business services | Validate relationships, permissions and business rules |
| Mongoose and database indexes | Validate document structure and enforce supported constraints |

Mongoose validation alone shall not be considered sufficient for enforcing cross-collection relationships.

## 5.7. Sensitive fields

Password hashes, token hashes, encrypted access credentials and other sensitive fields shall be excluded from normal query results and API responses.

---

# 6. Collection Overview

The following 18 collections are proposed for V1.

## 6.1. Authentication and wedding management

| Collection | Purpose |
|---|---|
| users | Registered organiser accounts |
| weddings | Central wedding workspace |
| wedding_members | Organiser membership and roles |
| organiser_invitations | Invitations to join the wedding team |
| refresh_tokens | Authentication sessions and refresh token records |
| verification_tokens | Email verification and password reset tokens |

## 6.2. Core wedding planning

| Collection | Purpose |
|---|---|
| events | Wedding events |
| tasks | Assigned wedding responsibilities |
| expenses | Actual wedding expenses |
| expense_categories | Default and custom expense categories |
| vendors | Manual and discovered wedding vendors |

## 6.3. Guest management

| Collection | Purpose |
|---|---|
| guest_groups | Family-level and group-level guest records |
| guest_event_responses | Event invitations and RSVP responses |
| guest_invitations | Personalised guest access credentials |

## 6.4. Media management

| Collection | Purpose |
|---|---|
| photos | Photograph and image metadata |
| upload_links | QR-based guest upload credentials |

## 6.5. Supporting collections

| Collection | Purpose |
|---|---|
| email_sends | Email sending status and retry information |
| usage_counters | Persistent rate limits and external service usage |

No separate collections are required for:

- Dashboard statistics.
- Wedding website content.
- Livestreams.
- Notifications.
- Activity history.
- QR code image files.
- Individual guest profiles.
- Budgets or financial settlements.

---

# 7. Entity Relationships

## 7.1. High-level relationships

```text
User
  │
  └── Wedding Member ─────────── Wedding
                                   │
                                   ├── Events
                                   │     ├── Tasks
                                   │     ├── Expenses
                                   │     ├── Photographs
                                   │     └── Guest Event Responses
                                   │
                                   ├── Tasks
                                   ├── Expenses
                                   ├── Expense Categories
                                   ├── Vendors
                                   ├── Guest Groups
                                   │     ├── Guest Invitation
                                   │     └── Guest Event Responses
                                   │
                                   ├── Photographs
                                   ├── Upload Links
                                   ├── Organiser Invitations
                                   └── Email Sends
```

## 7.2. Relationship summary

| Parent entity | Related entity | Relationship |
|---|---|---|
| User | Wedding Member | Maximum one active membership |
| Wedding | Wedding Members | One-to-many |
| Wedding | Events | One-to-many |
| Wedding | Tasks | One-to-many |
| Wedding | Expenses | One-to-many |
| Wedding | Expense Categories | One-to-many |
| Wedding | Vendors | One-to-many |
| Wedding | Guest Groups | One-to-many |
| Wedding | Photos | One-to-many |
| Wedding | Upload Links | One-to-many over time |
| Event | Tasks | One-to-many |
| Event | Expenses | One-to-many |
| Event | Photos | One-to-many |
| Event | Guest Groups | Many-to-many |
| Event | Vendors | Many-to-many |
| Guest Group | Guest Invitation | Maximum one current invitation |
| Guest Group | Event Responses | One-to-many |
| Expense Category | Expenses | One-to-many |
| Vendor | Expenses | One-to-many |
| User | Assigned Tasks | One-to-many |
| User | Refresh Sessions | One-to-many |
| User | Verification Tokens | One-to-many |

An event association shall be optional for general wedding tasks, expenses and gallery photographs.

---

# 8. Users Collection

**Collection:** users  
**Mongoose model:** User

## 8.1. Purpose

Store registered organiser account information and authentication-related identity data.

Guests will not have records in this collection.

## 8.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | User identifier |
| name | String | Yes | Full name |
| email | String | Yes | Normalised email address |
| passwordHash | String | Yes | Secure password hash |
| phoneNumber | String | No | Optional contact number |
| emailVerifiedAt | Date | No | Email verification timestamp |
| preferredLanguage | String | Yes | en or hi |
| status | String | Yes | Account status |
| lastLoginAt | Date | No | Most recent successful login |
| createdAt | Date | Yes | Account creation |
| updatedAt | Date | Yes | Last modification |

## 8.3. Default values

| Field | Default |
|---|---|
| preferredLanguage | en |
| status | active |
| emailVerifiedAt | null |

## 8.4. Account statuses

- active
- disabled

Email verification shall be tracked separately through `emailVerifiedAt`.

## 8.5. Indexes

| Fields | Index type |
|---|---|
| email | Unique |

## 8.6. Business rules

- Email addresses shall be normalised before storage.
- Duplicate registered email addresses are not allowed.
- Passwords shall never be stored in plain text.
- Password hashes shall not be returned in API responses.
- Organiser roles shall not be stored directly in the user document.
- Wedding membership shall be determined through the wedding_members collection.
- A user may have only one active wedding membership.

## 8.7. Example document

```json
{
  "_id": "<userId>",
  "name": "Arjun Sharma",
  "email": "arjun@example.com",
  "passwordHash": "<secure-password-hash>",
  "preferredLanguage": "en",
  "status": "active",
  "emailVerifiedAt": "2026-12-15T08:00:00Z"
}
```

Example identifiers are simplified for readability. Actual MongoDB documents will use ObjectId values.

---

# 9. Weddings Collection

**Collection:** weddings  
**Mongoose model:** Wedding

## 9.1. Purpose

Store the central wedding profile, configuration, lifecycle and media usage information.

## 9.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Wedding identifier |
| brideName | String | Yes | Bride's name |
| groomName | String | Yes | Groom's name |
| weddingDate | String | Yes | Primary date in YYYY-MM-DD format |
| description | String | No | Wedding introduction |
| location | Object | Yes | Wedding location |
| timezone | String | Yes | Wedding timezone |
| coverPhotoId | ObjectId | No | Reference to photos |
| status | String | Yes | Wedding lifecycle status |
| websiteSettings | Object | Yes | Guest website configuration |
| invitationSettings | Object | Yes | Default invitation configuration |
| gallerySettings | Object | Yes | Gallery configuration |
| storageUsage | Object | Yes | Media usage counters |
| deletionState | Object | No | Wedding deletion progress |
| consistencyVersion | Number | Yes | Internal concurrency control |
| createdBy | ObjectId | Yes | Wedding creator |
| archivedAt | Date | No | Archive timestamp |
| archivedBy | ObjectId | No | Admin who archived wedding |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Last modification |

## 9.3. Location object

| Field | Type | Required |
|---|---|:---:|
| city | String | Yes |
| state | String | No |
| country | String | Yes |

The wedding location shall also act as the default location for vendor discovery.

## 9.4. Website settings

| Field | Type | Default |
|---|---|---|
| isEnabled | Boolean | true |
| themeKey | String | traditional_royal |
| welcomeMessage | String | null |
| contactMemberIds | ObjectId[] | [] |
| defaultLanguage | String | en |

Only explicitly selected organiser contact information shall be displayed on the guest website.

## 9.5. Invitation settings

| Field | Type | Default |
|---|---|---|
| themeKey | String | traditional_royal |
| defaultMessage | String | null |
| rsvpDeadline | Date | null |

## 9.6. Gallery settings

| Field | Type | Default |
|---|---|---|
| isEnabled | Boolean | true |
| guestUploadsEnabled | Boolean | false |
| guestDownloadsEnabled | Boolean | true |

Guest uploads shall be disabled until an organiser explicitly enables them.

## 9.7. Storage usage

| Field | Type | Default |
|---|---|---|
| usedBytes | Number | 0 |
| reservedBytes | Number | 0 |
| quotaBytes | Number | Application configuration |

The exact storage quota shall be decided during gallery implementation.

Both original-resolution and optimised photographs shall count towards storage usage.

## 9.8. Wedding statuses

- planning
- ongoing
- completed
- archived

A separate internal deletion state shall be maintained while a wedding is being deleted.

## 9.9. Indexes

| Fields | Index type |
|---|---|
| status | Standard, if needed for lifecycle queries |

## 9.10. Business rules

- Every wedding must have at least one Admin.
- The primary wedding date determines the countdown.
- The default timezone is Asia/Kolkata.
- Dates and times must use a valid wedding timezone.
- Website and gallery configuration shall be embedded within the wedding document.
- Archived weddings shall become read-only.
- Admins may reopen archived weddings.
- A wedding must not accept new ordinary operations while deletion is in progress.
- Dashboard statistics shall not be permanently stored in this collection.

## 9.11. Example document

```json
{
  "_id": "<weddingId>",
  "brideName": "Ananya",
  "groomName": "Arjun",
  "weddingDate": "2027-02-20",
  "location": {
    "city": "Jaipur",
    "state": "Rajasthan",
    "country": "India"
  },
  "timezone": "Asia/Kolkata",
  "status": "planning",
  "websiteSettings": {
    "isEnabled": true,
    "themeKey": "traditional_royal",
    "defaultLanguage": "en"
  },
  "gallerySettings": {
    "isEnabled": true,
    "guestUploadsEnabled": false,
    "guestDownloadsEnabled": true
  },
  "createdBy": "<userId>"
}
```

---

# 10. Wedding Members Collection

**Collection:** wedding_members  
**Mongoose model:** WeddingMember

## 10.1. Purpose

Establish the relationship between registered users and weddings.

This collection determines the user's current role, membership status and wedding access.

## 10.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Membership identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| userId | ObjectId | Yes | Associated user |
| role | String | Yes | admin or manager |
| adminSlot | Number | Conditional | Slot 1 or 2 for active Admins |
| relationship | String | No | Relationship to the couple |
| status | String | Yes | Membership status |
| invitedBy | ObjectId | No | Inviting Admin |
| joinedAt | Date | Yes | Membership start date |
| removedAt | Date | No | Membership removal date |
| removedBy | ObjectId | No | Admin who removed member |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 10.3. Supported roles

- admin
- manager

## 10.4. Relationship examples

- Bride
- Groom
- Father
- Mother
- Brother
- Sister
- Cousin
- Other

Relationship labels are informational and do not determine permissions.

## 10.5. Membership statuses

- active
- removed

## 10.6. Indexes

| Fields | Index type |
|---|---|
| weddingId + userId | Unique |
| userId | Partial unique for active memberships |
| weddingId + adminSlot | Partial unique for active Admins |
| weddingId + status + role | Compound |

## 10.7. Business rules

- A wedding may have multiple active organisers.
- A user may have only one active wedding membership.
- A wedding may have a maximum of two active Admins.
- Both Admins have equal authority.
- A wedding must always retain at least one Admin.
- A Manager shall not have an adminSlot.
- Removed organisers shall immediately lose wedding access.
- Historical records created by removed organisers shall be retained.
- Pending tasks belonging to removed organisers shall be unassigned and made available for reassignment.
- Archived wedding membership still counts as an active membership.

## 10.8. Admin limit enforcement

To enforce the maximum of two Admins reliably, each active Admin shall occupy one of two available database slots.

| Role | adminSlot |
|---|---|
| First Admin | 1 |
| Second Admin | 2 |
| Manager | Not applicable |

A partial unique index on weddingId and adminSlot shall prevent multiple active Admins from occupying the same slot.

This is an internal database mechanism and shall not be visible to users.

Admin promotion, demotion, removal and invitation acceptance shall use appropriate transactions and concurrency controls.

## 10.9. Example document

```json
{
  "_id": "<memberId>",
  "weddingId": "<weddingId>",
  "userId": "<userId>",
  "role": "admin",
  "adminSlot": 1,
  "relationship": "Groom",
  "status": "active",
  "joinedAt": "2026-12-15T08:30:00Z"
}
```

---

# 11. Organiser Invitations Collection

**Collection:** organiser_invitations  
**Mongoose model:** OrganiserInvitation

## 11.1. Purpose

Store invitations sent by Admins to family members who will join the wedding workspace.

These invitations are different from wedding guest invitations.

## 11.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Invitation identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| email | String | Yes | Invited email address |
| role | String | Yes | Proposed organiser role |
| relationship | String | No | Relationship to the couple |
| tokenHash | String | Yes | Hash of invitation token |
| status | String | Yes | Invitation status |
| invitedBy | ObjectId | Yes | Inviting Admin |
| expiresAt | Date | Yes | Invitation expiration |
| acceptedAt | Date | No | Acceptance timestamp |
| acceptedBy | ObjectId | No | Accepted user |
| revokedAt | Date | No | Revocation timestamp |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 11.3. Invitation statuses

- pending
- accepted
- declined
- revoked
- expired

## 11.4. Indexes

| Fields | Index type |
|---|---|
| tokenHash | Unique |
| weddingId + status | Compound |
| weddingId + email | Partial unique for pending invitations |

## 11.5. Business rules

- Only Admins may create organiser invitations.
- Invitation tokens shall be cryptographically random.
- Raw invitation tokens shall not be stored as plain text.
- Invitations shall have configurable expiration periods.
- An invitation may be accepted only by the verified account matching its invited email.
- An existing active wedding member cannot join another wedding.
- An Admin invitation does not bypass the two-Admin limit.
- Resending an invitation may generate a new token and invalidate the previous token.
- Expiration shall be checked during acceptance, not only through database cleanup.
- Expired invitations shall be marked appropriately before creating replacement invitations.

---

# 12. Events Collection

**Collection:** events  
**Mongoose model:** Event

## 12.1. Purpose

Store all events associated with a wedding, including Haldi, Mehendi, Sangeet, Wedding Ceremony, Reception and custom events.

## 12.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Event identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| name | String | Yes | Event name |
| templateKey | String | No | Predefined event template |
| description | String | No | Event description |
| startAt | Date | Yes | Event start timestamp |
| endAt | Date | No | Event end timestamp |
| venue | Object | No | Venue information |
| dressCode | String | No | Guest dress code |
| guestInstructions | String | No | Instructions for invited guests |
| coordinatorMemberId | ObjectId | No | Responsible organiser |
| coverPhotoId | ObjectId | No | Event cover image |
| status | String | Yes | Event status |
| livestream | Object | No | YouTube configuration |
| createdBy | ObjectId | Yes | Event creator |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 12.3. Venue object

| Field | Type | Required |
|---|---|:---:|
| name | String | No |
| address | String | No |
| mapsUrl | String | No |

## 12.4. Livestream object

| Field | Type | Required |
|---|---|:---:|
| youtubeVideoId | String | Yes, when configured |
| isEnabled | Boolean | Yes |

The YouTube video ID will be extracted from a validated URL.

A separate livestream collection is not required.

## 12.5. Event statuses

- upcoming
- ongoing
- completed
- cancelled

## 12.6. Indexes

| Fields | Index type |
|---|---|
| weddingId + startAt | Compound |
| weddingId + status + startAt | Compound |

## 12.7. Business rules

- Events must belong to an existing wedding.
- Multiple events may occur on the same date.
- Event names do not need to be unique.
- An event's end time cannot precede its start time.
- Events may occur before or after the primary wedding date.
- An event coordinator must be an active member of the same wedding.
- Cancelled events shall be excluded from active event attendance summaries.
- Event deletion must not delete historical expenses.
- Private event photographs must not become general gallery photographs accidentally.
- Associated records must be handled safely before an event is deleted.

## 12.8. Example document

```json
{
  "_id": "<eventId>",
  "weddingId": "<weddingId>",
  "name": "Sangeet",
  "templateKey": "sangeet",
  "startAt": "2027-02-19T13:30:00Z",
  "endAt": "2027-02-19T17:30:00Z",
  "venue": {
    "name": "Royal Gardens",
    "address": "Jaipur, Rajasthan"
  },
  "status": "upcoming",
  "coordinatorMemberId": "<memberId>",
  "livestream": {
    "youtubeVideoId": "<youtubeVideoId>",
    "isEnabled": false
  }
}
```

---

# 13. Tasks Collection

**Collection:** tasks  
**Mongoose model:** Task

## 13.1. Purpose

Store wedding-related responsibilities and track their completion.

## 13.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Task identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| eventId | ObjectId | No | Associated event |
| title | String | Yes | Task title |
| description | String | No | Task description |
| assignedToMemberId | ObjectId | No | Responsible organiser |
| priority | String | Yes | Task priority |
| status | String | Yes | Task status |
| dueDate | String | No | Deadline in YYYY-MM-DD format |
| notes | String | No | Additional notes |
| completedAt | Date | No | Completion timestamp |
| completedBy | ObjectId | No | User who completed task |
| createdBy | ObjectId | Yes | Task creator |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 13.3. Task priorities

- low
- medium
- high

Default: medium.

## 13.4. Task statuses

- pending
- in_progress
- completed

Default: pending.

## 13.5. Indexes

| Fields | Index type |
|---|---|
| weddingId + status + dueDate | Compound |
| weddingId + assignedToMemberId + status | Compound |
| weddingId + eventId | Compound |
| weddingId + createdAt | Compound |

## 13.6. Business rules

- A task may have a maximum of one assigned organiser.
- Tasks may remain unassigned.
- The assigned organiser must belong to the same wedding.
- Event association is optional.
- Completed tasks shall contain a completion timestamp.
- Reopening a completed task shall clear its completion information.
- Overdue status shall be calculated rather than stored.
- A task becomes overdue after its due date has passed in the wedding timezone, provided it is not completed.
- Removing an organiser shall unassign their incomplete tasks.
- Tasks cannot be modified after wedding archiving.

## 13.7. Example document

```json
{
  "_id": "<taskId>",
  "weddingId": "<weddingId>",
  "eventId": "<eventId>",
  "title": "Finalise photographer",
  "assignedToMemberId": "<memberId>",
  "priority": "high",
  "status": "in_progress",
  "dueDate": "2027-01-15",
  "notes": "Compare available photography packages."
}
```

---

# 14. Expense Categories Collection

**Collection:** expense_categories  
**Mongoose model:** ExpenseCategory

## 14.1. Purpose

Maintain predefined and organiser-created expense categories.

A separate collection allows category names to be managed consistently across wedding expenses.

## 14.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Category identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| name | String | Yes | Category display name |
| normalizedName | String | Yes | Normalised name for uniqueness |
| defaultKey | String | No | Identifier for predefined category |
| isDefault | Boolean | Yes | Indicates predefined category |
| isActive | Boolean | Yes | Available for new expenses |
| createdBy | ObjectId | No | Creator of custom category |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 14.3. Default categories

- Venue
- Catering
- Decoration
- Photography
- Videography
- Clothing
- Makeup
- Jewellery
- Entertainment
- Invitations
- Gifts
- Travel
- Other

Default categories shall be created during wedding setup.

## 14.4. Indexes

| Fields | Index type |
|---|---|
| weddingId + normalizedName | Unique |
| weddingId + isActive | Compound |

## 14.5. Business rules

- Category names must be unique within a wedding.
- Different weddings may use identical category names.
- Custom categories belong only to their associated wedding.
- Predefined category keys shall support localisation.
- Categories referenced by existing expenses should not be permanently deleted.
- An unused category may be removed where appropriate.
- An inactive category remains available for displaying historical expenses but cannot be selected for new expenses.

---

# 15. Expenses Collection

**Collection:** expenses  
**Mongoose model:** Expense

## 15.1. Purpose

Store actual wedding expenses and support accurate financial tracking.

## 15.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Expense identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| title | String | Yes | Expense title |
| amountPaise | Number | Yes | Amount in integer paise |
| categoryId | ObjectId | Yes | Expense category |
| eventId | ObjectId | No | Associated event |
| vendorId | ObjectId | No | Associated vendor |
| paymentDate | String | Yes | Payment date |
| paidByMemberId | ObjectId | No | Paying organiser, if applicable |
| paidByName | String | Yes | Name of person who paid |
| payeeName | String | No | Person or business receiving payment |
| paymentMethod | String | No | Payment method label |
| notes | String | No | Additional information |
| createdBy | ObjectId | Yes | User who recorded expense |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 15.3. Payment methods

- cash
- upi
- card
- bank_transfer
- other

These values are informational and do not represent actual platform transactions.

## 15.4. Indexes

| Fields | Index type |
|---|---|
| weddingId + paymentDate | Compound |
| weddingId + categoryId + paymentDate | Compound |
| weddingId + eventId + paymentDate | Compound |
| weddingId + vendorId | Compound |

## 15.5. Business rules

- Only actual paid expenses shall be stored.
- Expense amounts must be positive integer paise values.
- All financial amounts are in INR.
- Category, event and vendor references must belong to the same wedding.
- Event and vendor associations are optional.
- Multiple payments to the same vendor shall be separate expense records.
- The payer does not necessarily need to be a registered organiser.
- The person who paid and the person who recorded the expense may be different.
- Payer and payee names provide historical context even if an organiser or vendor is removed.
- Deleting an event or vendor shall not delete historical expenses.
- Budget amounts, unpaid commitments and settlements shall not be stored.

## 15.6. Example document

```json
{
  "_id": "<expenseId>",
  "weddingId": "<weddingId>",
  "title": "Photographer booking advance",
  "amountPaise": 2500000,
  "categoryId": "<categoryId>",
  "eventId": "<eventId>",
  "vendorId": "<vendorId>",
  "paymentDate": "2026-12-15",
  "paidByMemberId": "<memberId>",
  "paidByName": "Arjun Sharma",
  "payeeName": "Royal Wedding Photography",
  "paymentMethod": "upi",
  "createdBy": "<userId>"
}
```

The stored amount represents ₹25,000.

## 15.7. Financial calculations

Total wedding expenditure shall be calculated using a MongoDB aggregation.

```javascript
[
  {
    $match: {
      weddingId: authorisedWeddingId
    }
  },
  {
    $group: {
      _id: null,
      totalPaise: {
        $sum: "$amountPaise"
      }
    }
  }
]
```

Category-wise, vendor-wise and event-wise expenditure shall be calculated using equivalent aggregation queries.

---

# 16. Vendors Collection

**Collection:** vendors  
**Mongoose model:** Vendor

## 16.1. Purpose

Store manually added vendors and vendors discovered through Google Places.

## 16.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Vendor identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| name | String | Yes | Organiser-maintained vendor name |
| category | String | Yes | Vendor category |
| contactPerson | String | No | Contact person's name |
| phoneNumber | String | No | Contact number |
| email | String | No | Contact email |
| address | String | No | Vendor address |
| websiteUrl | String | No | Vendor website |
| eventIds | ObjectId[] | Yes | Associated events |
| bookingStatus | String | Yes | Vendor booking status |
| source | String | Yes | manual or google_places |
| googlePlaceId | String | Conditional | Google Places identifier |
| notes | String | No | Organiser notes |
| createdBy | ObjectId | Yes | User who added vendor |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 16.3. Booking statuses

- shortlisted
- contacted
- booked
- cancelled

Default: shortlisted.

## 16.4. Vendor sources

- manual
- google_places

Default: manual.

## 16.5. Vendor categories

- Wedding venue
- Photographer
- Videographer
- Caterer
- Decorator
- Makeup artist
- Mehendi artist
- Florist
- Entertainment
- Wedding clothing
- Jewellery
- Other

## 16.6. Indexes

| Fields | Index type |
|---|---|
| weddingId + bookingStatus | Compound |
| weddingId + category | Compound |
| weddingId + eventIds | Multikey compound |
| weddingId + googlePlaceId | Partial unique when Place ID exists |

## 16.7. Google Places data strategy

When an organiser discovers a vendor:

- Google Places results are retrieved on demand.
- The Google Place ID may be retained where permitted.
- Organiser-generated notes and booking information are stored independently.
- Other Google-provided information shall only be stored or refreshed according to applicable Google Maps Platform policies.
- Google ratings and review counts shall not be permanently stored by default.
- Organisers may provide their own vendor name and contact information so the saved vendor remains useful when Google Places is unavailable.

The application shall distinguish between organiser-maintained information and externally retrieved information.

## 16.8. Business rules

- A vendor may be associated with multiple events.
- All referenced events must belong to the same wedding.
- Duplicate event references shall be prevented.
- Discovered vendors must be explicitly saved.
- Vendor expenditure shall be derived from the expenses collection.
- Booking status does not represent a transaction through the platform.
- Deleting a vendor shall not delete existing expense records.
- Manual vendor management shall remain available independently of Google Places.

## 16.9. Example document

```json
{
  "_id": "<vendorId>",
  "weddingId": "<weddingId>",
  "name": "Royal Wedding Photography",
  "category": "photographer",
  "phoneNumber": "<phoneNumber>",
  "eventIds": [
    "<sangeetEventId>",
    "<weddingEventId>"
  ],
  "bookingStatus": "booked",
  "source": "google_places",
  "googlePlaceId": "<googlePlaceId>",
  "notes": "Contacted and booking confirmed."
}
```

---

# 17. Guest Groups Collection

**Collection:** guest_groups  
**Mongoose model:** GuestGroup

## 17.1. Purpose

Store family-level or group-level guest information.

Individual members of invited families will not be stored as separate guest records.

## 17.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Guest group identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| name | String | Yes | Invitation group name |
| contactName | String | No | Primary contact |
| email | String | No | Invitation email address |
| phoneNumber | String | No | Contact number |
| invitedCount | Number | Yes | Maximum invited headcount |
| side | String | Yes | Bride, groom or both |
| preferredLanguage | String | No | Preferred invitation language |
| notes | String | No | Private organiser notes |
| createdBy | ObjectId | Yes | User who added group |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 17.3. Family sides

- bride
- groom
- both

## 17.4. Indexes

| Fields | Index type |
|---|---|
| weddingId + name | Compound |
| weddingId + side | Compound |
| weddingId + email | Non-unique compound |
| weddingId + createdAt | Compound |

## 17.5. Business rules

- Every guest group must contain at least one invited person.
- Invited headcounts must be positive integers.
- Guest groups may represent individuals, couples or families.
- Guest accounts are not required.
- Email is optional unless an email invitation must be sent.
- Guest names and email addresses are not globally unique.
- Two different guest groups may share a contact email.
- Organiser notes must never be exposed to guests.
- Reducing a group's invited headcount must not invalidate existing confirmed RSVP counts silently.
- Deleting a guest group shall revoke its guest access and remove its event invitation records.

## 17.6. Example document

```json
{
  "_id": "<guestGroupId>",
  "weddingId": "<weddingId>",
  "name": "Sharma Family",
  "contactName": "Rajesh Sharma",
  "email": "family@example.com",
  "invitedCount": 4,
  "side": "bride",
  "preferredLanguage": "hi",
  "notes": "Family friends"
}
```

---

# 18. Guest Event Responses Collection

**Collection:** guest_event_responses  
**Mongoose model:** GuestEventResponse

## 18.1. Purpose

Maintain the relationship between guest groups and wedding events.

This collection shall also store RSVP responses.

There is no need to maintain separate collections for guest-event assignments and RSVP responses.

## 18.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Response identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| guestGroupId | ObjectId | Yes | Invited group |
| eventId | ObjectId | Yes | Invited event |
| status | String | Yes | RSVP status |
| confirmedCount | Number | Yes | Confirmed attendance |
| responseSource | String | No | Guest or organiser |
| respondedAt | Date | No | Latest response timestamp |
| respondedByUserId | ObjectId | No | Organiser recording response |
| createdAt | Date | Yes | Invitation assignment creation |
| updatedAt | Date | Yes | Last modification |

## 18.3. RSVP statuses

| Status | Description |
|---|---|
| pending | Guest has not responded |
| attending | Guest group has confirmed attendance |
| not_attending | Guest group has declined |

## 18.4. Default values

| Field | Default |
|---|---|
| status | pending |
| confirmedCount | 0 |

## 18.5. Response sources

- guest
- organiser

## 18.6. Indexes

| Fields | Index type |
|---|---|
| weddingId + guestGroupId + eventId | Unique compound |
| weddingId + eventId + status | Compound |

## 18.7. Business rules

- The existence of a guest event response record represents an event invitation.
- A guest group can have only one response record per event.
- A guest group may be invited to multiple events.
- Each event shall have an independent RSVP.
- Confirmed attendance cannot exceed the guest group's invitedCount.
- An attending response must have a confirmedCount of at least one.
- Pending and not_attending responses must have a confirmedCount of zero.
- A guest cannot RSVP for an event without a corresponding invitation record.
- Organisers may manually record RSVP responses.
- Guests may update responses before the configured deadline.
- Removing a guest from an event shall remove their access to the event.
- RSVP modifications are prohibited after wedding archiving.

## 18.8. Example documents

```json
[
  {
    "weddingId": "<weddingId>",
    "guestGroupId": "<sharmaFamilyId>",
    "eventId": "<haldiEventId>",
    "status": "attending",
    "confirmedCount": 2,
    "responseSource": "guest"
  },
  {
    "weddingId": "<weddingId>",
    "guestGroupId": "<sharmaFamilyId>",
    "eventId": "<sangeetEventId>",
    "status": "attending",
    "confirmedCount": 4,
    "responseSource": "guest"
  },
  {
    "weddingId": "<weddingId>",
    "guestGroupId": "<sharmaFamilyId>",
    "eventId": "<weddingEventId>",
    "status": "pending",
    "confirmedCount": 0
  }
]
```

## 18.9. Event attendance calculation

For any event:

- Invited attendance is the sum of invitedCount from associated guest groups.
- Confirmed attendance is the sum of confirmedCount from attending responses.
- Pending attendance represents invited groups that have not responded.
- Declined attendance represents invited groups that have declined.

Confirmed headcounts across multiple events shall not be added together and presented as unique wedding guests.

---

# 19. Guest Invitations Collection

**Collection:** guest_invitations  
**Mongoose model:** GuestInvitation

## 19.1. Purpose

Store personalised invitation access credentials and optional group-specific invitation configuration.

## 19.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Guest invitation identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| guestGroupId | ObjectId | Yes | Associated invitation group |
| tokenHash | String | Yes | Hash used for token verification |
| encryptedToken | String | Yes | Encrypted token for secure link regeneration and sharing |
| tokenVersion | Number | Yes | Credential version |
| status | String | Yes | Active or revoked |
| customMessage | String | No | Group-specific invitation message |
| themeKey | String | No | Group-specific theme override |
| expiresAt | Date | No | Optional link expiration |
| revokedAt | Date | No | Access revocation timestamp |
| createdBy | ObjectId | Yes | Invitation creator |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 19.3. Invitation statuses

- active
- revoked

Expiration shall be checked using expiresAt when configured.

## 19.4. Indexes

| Fields | Index type |
|---|---|
| weddingId + guestGroupId | Unique compound |
| tokenHash | Unique |
| weddingId + status | Compound |

## 19.5. Why store an encrypted token?

Guest invitation links must support repeated actions such as:

- Copying an invitation link.
- Sharing it through WhatsApp.
- Sending reminder emails.
- Retrying invitation emails.

A one-way token hash cannot be converted back into the original link.

Therefore, the design proposes storing:

- A token hash for verification.
- An encrypted copy of the token for authorised link retrieval.

The encryption key shall be stored separately from MongoDB.

## 19.6. Business rules

- Each guest group shall have a maximum of one current invitation record.
- Invitation credentials must be cryptographically random.
- Plain-text tokens shall not be stored.
- Regenerating a link creates a new token and increments tokenVersion.
- Revoking a link invalidates access.
- Existing guest sessions must respect token revocation and version changes.
- The invitation record shall not duplicate RSVP or event assignment information.
- Invited events shall be determined from guest_event_responses.
- Wedding website visibility must also be checked before guest access is granted.
- Archived weddings may retain active guest invitations for read-only access.

## 19.7. Guest session approach

A guest invitation token may be exchanged for a restricted, signed guest cookie containing the invitation identifier and token version.

Each protected guest request shall verify the current invitation record.

A separate guest user or guest session collection is not required initially.

---

# 20. Photos Collection

**Collection:** photos  
**Mongoose model:** Photo

## 20.1. Purpose

Maintain image metadata for wedding cover images, event cover images and gallery photographs.

Actual image files shall be stored in Cloudflare R2.

## 20.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Photograph identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| eventId | ObjectId | Conditional | Associated event, when applicable |
| kind | String | Yes | Image purpose |
| original | Object | Conditional | Full-resolution processed image |
| preview | Object | Conditional | Optimised viewing image |
| temporaryUpload | Object | No | Pending upload information |
| uploadSource | String | Yes | Organiser, guest or QR |
| uploadedByUserId | ObjectId | No | Uploading organiser |
| uploadedByGuestGroupId | ObjectId | No | Uploading guest group |
| uploadLinkId | ObjectId | No | Associated QR upload link |
| processingStatus | String | Yes | Image processing state |
| processingAttempts | Number | Yes | Number of attempts |
| processingLeaseUntil | Date | No | Prevents competing processing operations |
| moderationStatus | String | Yes | Photograph moderation state |
| moderatedBy | ObjectId | No | Reviewing organiser |
| moderatedAt | Date | No | Moderation timestamp |
| rejectionReason | String | No | Optional internal rejection reason |
| deletionStatus | String | No | Media cleanup state |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 20.3. Image kinds

- wedding_cover
- event_cover
- gallery

A single collection shall be used for all supported wedding image types.

## 20.4. Original image object

| Field | Type | Description |
|---|---|---|
| storageKey | String | Private R2 object key |
| mimeType | String | Validated image type |
| sizeBytes | Number | Stored file size |
| width | Number | Image width |
| height | Number | Image height |
| checksum | String | Optional content checksum |

The original object refers to the sanitised full-resolution version, with sensitive GPS metadata removed.

## 20.5. Preview image object

| Field | Type | Description |
|---|---|---|
| storageKey | String | Optimised R2 object key |
| mimeType | String | Optimised image type |
| sizeBytes | Number | Stored file size |
| width | Number | Image width |
| height | Number | Image height |

## 20.6. Temporary upload object

| Field | Type | Description |
|---|---|---|
| storageKey | String | Temporary R2 object key |
| expectedSizeBytes | Number | Declared upload size |
| reservedBytes | Number | Reserved storage quota |
| expiresAt | Date | Upload authorisation expiry |

## 20.7. Upload sources

- organiser
- guest
- qr

## 20.8. Processing statuses

- upload_pending
- processing
- ready
- failed

## 20.9. Moderation statuses

- pending_review
- approved
- rejected

Processing and moderation are separate states.

A guest photograph must be both ready and approved before it is displayed in the guest gallery.

## 20.10. Indexes

| Fields | Index type |
|---|---|
| weddingId + kind + moderationStatus + createdAt | Compound |
| weddingId + eventId + kind + moderationStatus + createdAt | Compound |
| processingStatus + temporaryUpload.expiresAt | Compound |
| deletionStatus + updatedAt | Compound, if required for cleanup |

## 20.11. Business rules

- Every photograph belongs to one wedding.
- An event cover must have an associated event.
- Gallery photographs may have an optional event association.
- Images associated with private events shall retain event-level access restrictions.
- Organiser-uploaded images may be approved automatically after successful processing.
- Guest and QR uploads require moderation.
- Raw uploaded images shall not become publicly accessible.
- Only validated and processed photographs may be displayed.
- Full-resolution photographs shall retain their pixel resolution while removing sensitive GPS metadata.
- Cloudflare R2 object keys shall be stored instead of permanent public URLs.
- Signed URLs shall be generated only after authorisation.
- Images cannot be uploaded after wedding archiving.
- Deleting an image must remove its associated R2 objects.
- Photo records shall not be removed before required media cleanup information has been preserved.

## 20.12. Example document

```json
{
  "_id": "<photoId>",
  "weddingId": "<weddingId>",
  "eventId": "<eventId>",
  "kind": "gallery",
  "uploadSource": "qr",
  "original": {
    "storageKey": "weddings/wedding-id/gallery/photo-id/original.jpg",
    "mimeType": "image/jpeg",
    "sizeBytes": 4200000,
    "width": 4000,
    "height": 3000
  },
  "preview": {
    "storageKey": "weddings/wedding-id/gallery/photo-id/preview.webp",
    "mimeType": "image/webp",
    "sizeBytes": 150000,
    "width": 1200,
    "height": 900
  },
  "processingStatus": "ready",
  "moderationStatus": "approved"
}
```

---

# 21. Upload Links Collection

**Collection:** upload_links  
**Mongoose model:** UploadLink

## 21.1. Purpose

Store revocable guest photograph upload credentials used in QR codes and shareable upload links.

## 21.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Upload link identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| tokenHash | String | Yes | Upload token hash |
| encryptedToken | String | Yes | Encrypted token for retrieving QR link |
| tokenVersion | Number | Yes | Current credential version |
| allowedEventIds | ObjectId[] | Yes | Events available for upload selection |
| status | String | Yes | Link status |
| expiresAt | Date | No | Optional expiration |
| createdBy | ObjectId | Yes | Organiser who generated link |
| revokedAt | Date | No | Revocation timestamp |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 21.3. Link statuses

- active
- revoked

## 21.4. Indexes

| Fields | Index type |
|---|---|
| tokenHash | Unique |
| weddingId | Partial unique for active links |

## 21.5. Business rules

- V1 shall support one current active wedding-wide QR upload link.
- QR upload links shall grant upload-only access.
- QR visitors cannot view or download gallery photographs.
- Organisers can revoke or regenerate upload links.
- Regenerating a link invalidates the previous QR credential.
- Guest uploads must also be enabled in wedding gallery settings.
- Archived weddings shall reject upload operations.
- QR visitors may select only events explicitly made available through the upload link.
- Upload permissions do not grant access to event schedules, venue information or private guest details.
- Temporary upload authorisations shall have short validity periods.

The QR code itself may be generated dynamically from the upload URL. It does not need to be stored as a separate image record.

---

# 22. Refresh Tokens Collection

**Collection:** refresh_tokens  
**Mongoose model:** RefreshToken

## 22.1. Purpose

Maintain organiser authentication sessions and support refresh token rotation and revocation.

Access JWTs shall not be permanently stored in MongoDB.

## 22.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Session identifier |
| userId | ObjectId | Yes | Associated user |
| tokenHash | String | Yes | Current refresh token hash |
| previousTokenHash | String | No | Previous token for reuse handling |
| rotationCounter | Number | Yes | Refresh rotation count |
| expiresAt | Date | Yes | Session expiration |
| lastUsedAt | Date | No | Most recent successful refresh |
| revokedAt | Date | No | Session revocation timestamp |
| revocationReason | String | No | Internal revocation reason |
| createdAt | Date | Yes | Session creation |
| updatedAt | Date | Yes | Modification timestamp |

## 22.3. Authentication token lifetimes

| Token | Validity |
|---|---|
| Access JWT | 15 minutes |
| Refresh session | 7 days |

The proposed default is an absolute seven-day refresh session lifetime from login. Rotation does not extend that absolute expiry.

The user can log in again when the session expires.

## 22.4. Indexes

| Fields | Index type |
|---|---|
| tokenHash | Unique |
| userId + revokedAt | Compound |
| expiresAt | TTL index |

## 22.5. Business rules

- Access JWTs shall contain the minimum required identity and session information.
- Each authentication session shall have its own refresh token record.
- Raw refresh tokens shall never be stored.
- Refresh token rotation shall use atomic conditional updates.
- Expired or revoked sessions shall be rejected.
- Logout shall revoke the associated session.
- Password reset shall revoke existing sessions.
- Disabled accounts shall not receive new tokens.
- Protected operations shall validate current membership and session validity.
- Concurrent refresh requests shall be handled carefully to avoid unnecessary session revocation.
- Suspicious refresh token reuse shall be handled by the authentication service.

MongoDB TTL deletion is a cleanup mechanism. Token expiration must still be verified explicitly during authentication.

---

# 23. Verification Tokens Collection

**Collection:** verification_tokens  
**Mongoose model:** VerificationToken

## 23.1. Purpose

Store temporary single-use credentials for email verification and password recovery.

## 23.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Token identifier |
| userId | ObjectId | Yes | Associated user |
| tokenHash | String | Yes | Secure token hash |
| purpose | String | Yes | Verification token purpose |
| expiresAt | Date | Yes | Token expiration |
| usedAt | Date | No | Consumption timestamp |
| revokedAt | Date | No | Revocation timestamp |
| createdAt | Date | Yes | Token creation timestamp |

## 23.3. Token purposes

- email_verification
- password_reset

## 23.4. Indexes

| Fields | Index type |
|---|---|
| tokenHash | Unique |
| userId + purpose | Compound |
| expiresAt | TTL index |

## 23.5. Business rules

- Tokens shall be generated using cryptographically secure random values.
- Raw token values shall not be stored.
- Tokens must be purpose-specific.
- Tokens must be time-limited.
- Tokens shall be single-use.
- Password reset tokens cannot be used for email verification.
- Creating a replacement token may revoke existing unused tokens of the same purpose.
- Token consumption and the associated account update shall be handled consistently.
- Expired tokens shall be rejected even if MongoDB has not yet removed them.

Exact verification and password reset expiration periods shall be finalised during authentication implementation.

---

# 24. Email Sends Collection

**Collection:** email_sends  
**Mongoose model:** EmailSend

## 24.1. Purpose

Maintain email sending status, batch information and retry state.

This collection shall primarily support wedding invitations and manually initiated RSVP reminders.

## 24.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Email send identifier |
| weddingId | ObjectId | Yes | Associated wedding |
| guestGroupId | ObjectId | No | Email recipient group |
| guestInvitationId | ObjectId | No | Associated invitation |
| organiserInvitationId | ObjectId | No | Associated organiser invitation |
| batchId | String | No | Logical email batch identifier |
| operationId | String | Yes | Logical sending operation identifier |
| type | String | Yes | Email purpose |
| recipientEmail | String | Yes | Recipient address at sending time |
| status | String | Yes | Email submission status |
| providerMessageId | String | No | Resend message identifier |
| idempotencyKey | String | Yes | Duplicate submission protection |
| attemptCount | Number | Yes | Number of attempts |
| lastAttemptAt | Date | No | Latest submission attempt |
| processingLeaseUntil | Date | No | Prevents competing attempts |
| nextRetryAt | Date | No | Earliest recommended retry |
| acceptedAt | Date | No | Provider acceptance timestamp |
| lastErrorCode | String | No | Sanitised provider error code |
| createdBy | ObjectId | Yes | Organiser initiating send |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 24.3. Email types

- organiser_invitation
- wedding_invitation
- rsvp_reminder

Individual email verification and password reset emails may be handled directly through the authentication email service without creating wedding-specific email send records.

## 24.4. Email statuses

- pending
- sending
- accepted
- failed
- retry_pending
- submission_unknown
- cancelled

The submission_unknown status handles situations where the provider may have accepted an email but the application did not receive a reliable response.

## 24.5. Indexes

| Fields | Index type |
|---|---|
| idempotencyKey | Unique |
| weddingId + batchId + status | Compound |
| weddingId + guestGroupId + createdAt | Compound |
| status + nextRetryAt | Compound |
| weddingId + createdAt | Compound |

## 24.6. Business rules

- Each individual recipient email shall have its own send record.
- Multiple send records may belong to the same batch.
- Emails shall be sent in bounded batches through Resend.
- Send records shall exist before provider submission.
- Failed attempts shall be recorded.
- Retry operations shall respect configured provider limits.
- Retries must not unintentionally duplicate successful email submissions.
- Uncertain provider outcomes must be handled before retrying.
- An accepted status indicates provider acceptance, not guaranteed recipient delivery.
- Complete email contents and raw access tokens shall not be stored unnecessarily.
- Retries shall verify current wedding and guest access state before sending.

No separate email batch collection or dedicated email queue is required for V1.

---

# 25. Usage Counters Collection

**Collection:** usage_counters  
**Mongoose model:** UsageCounter

## 25.1. Purpose

Maintain persistent usage limits for sensitive or potentially expensive application operations.

This avoids requiring Redis or relying exclusively on in-memory counters.

## 25.2. Schema

| Field | Type | Required | Description |
|---|---|:---:|---|
| _id | ObjectId | Yes | Counter identifier |
| key | String | Yes | Unique scope and operation key |
| operation | String | Yes | Limited operation |
| weddingId | ObjectId | No | Associated wedding |
| subjectType | String | Yes | Counter scope |
| subjectKey | String | No | Identifier or privacy-preserving hash |
| count | Number | Yes | Current usage |
| windowStart | Date | Yes | Usage window start |
| windowEnd | Date | Yes | Usage window end |
| expiresAt | Date | Yes | Cleanup timestamp |
| createdAt | Date | Yes | Creation timestamp |
| updatedAt | Date | Yes | Modification timestamp |

## 25.3. Counter scopes

- application
- wedding
- user
- guest_group
- upload_link
- ip

IP-based counters should use a suitable privacy-preserving identifier where practical.

## 25.4. Example limited operations

- login_attempt
- registration
- password_reset
- verification_email
- organiser_invitation
- guest_invitation_email
- rsvp_reminder_email
- vendor_search
- vendor_details
- photo_upload

## 25.5. Indexes

| Fields | Index type |
|---|---|
| key + windowStart | Unique compound |
| expiresAt | TTL index |

## 25.6. Business rules

- Counter updates shall be atomic.
- Limits shall be checked before costly external operations.
- Multiple relevant limits may apply to one operation.
- Both per-wedding and application-wide limits may be enforced.
- Expired counters shall be cleaned up using TTL indexes.
- Rate-limit correctness must not depend on immediate TTL deletion.
- Exact limits and window durations shall be configurable.
- This collection shall not be used as a user-facing activity log.

---

# 26. Embedded Documents vs References

MongoDB supports both embedded documents and referenced documents.

The application shall use each approach according to the size and lifecycle of the data.

## 26.1. Embedded documents

Embedded documents shall be used for small, bounded objects that belong directly to a parent document.

| Parent | Embedded information |
|---|---|
| Wedding | Location |
| Wedding | Website settings |
| Wedding | Invitation settings |
| Wedding | Gallery settings |
| Wedding | Storage usage |
| Event | Venue information |
| Event | YouTube livestream configuration |
| Photo | Original image metadata |
| Photo | Preview image metadata |
| Photo | Temporary upload metadata |

## 26.2. Referenced documents

Separate collections shall be used for independently managed or growing datasets.

| Data | Reason |
|---|---|
| Wedding members | Independent membership lifecycle |
| Events | Independent event management |
| Tasks | Filtering and assignments |
| Expenses | Financial aggregations |
| Vendors | Independent management |
| Guest groups | Guest search and import |
| RSVP responses | Many-to-many relationships |
| Photographs | Large and growing media records |
| Authentication sessions | Independent expiry and revocation |

## 26.3. Bounded references

Small arrays of references may be embedded when their size is naturally limited.

Examples:

- Vendor eventIds.
- Wedding website contactMemberIds.
- QR upload allowedEventIds.

## 26.4. Design rule

The wedding document shall not contain growing arrays of all its tasks, expenses, guests, photographs or vendors.

Each child document shall store its weddingId instead.

This prevents excessive document growth and simplifies independent updates.

---

# 27. Data Relationship Validation

MongoDB does not automatically enforce relational foreign-key constraints in the same way as a traditional relational database.

The application shall enforce relationships through business services, validation and transactions where required.

## 27.1. Required validation

| Operation | Required validation |
|---|---|
| Create task | Wedding and assigned member are valid |
| Create event task | Event belongs to same wedding |
| Record expense | Category belongs to same wedding |
| Associate expense with vendor | Vendor belongs to same wedding |
| Add vendor to event | Event belongs to same wedding |
| Assign guest to event | Guest group and event belong to same wedding |
| Submit RSVP | Guest group is invited to event |
| Upload photograph | Wedding and event access are valid |
| Set event coordinator | Organiser is an active wedding member |
| Set cover photograph | Photograph belongs to correct wedding and image kind |
| Accept organiser invitation | Email, role and membership restrictions are valid |

## 27.2. Cross-wedding references

A document must never reference a business record belonging to another wedding.

For example, a task belonging to Wedding A cannot be assigned to an organiser belonging to Wedding B.

These restrictions shall be enforced during both record creation and modification.

---

# 28. Multi-Tenancy and Database Security

## 28.1. Tenant identification

Each wedding represents one tenant.

Every wedding-specific collection shall include a weddingId.

Global authentication collections such as users and refresh_tokens shall be scoped through user identity and current membership instead.

## 28.2. Scoped queries

Protected database operations shall include the verified wedding identifier.

Unsafe query:

```typescript
Expense.findById(expenseId);
```

Safe wedding-scoped query:

```typescript
Expense.findOne({
  _id: expenseId,
  weddingId: authorisedWeddingId
});
```

## 28.3. Scoped update

```typescript
Task.findOneAndUpdate(
  {
    _id: taskId,
    weddingId: authorisedWeddingId
  },
  {
    $set: {
      status: "completed",
      completedAt: new Date()
    }
  },
  {
    new: true,
    runValidators: true
  }
);
```

The example assumes that the service has already verified the user's permissions, validated the input and checked the wedding lifecycle state.

## 28.4. Guest-scoped access

Guest operations shall be restricted by:

- Verified wedding ID.
- Verified guest group ID.
- Current invitation validity.
- Event assignments.
- Relevant visibility settings.

Guests must not be able to access arbitrary records by supplying a different guestGroupId or eventId.

## 28.5. Database access guidelines

- Database queries shall execute only on the backend.
- The authorised wedding ID must be derived from verified credentials.
- User-provided MongoDB query operators must not be passed directly to the database.
- Relationship population shall also enforce tenant isolation.
- Sensitive fields shall be excluded from response projections.
- Database credentials shall follow least-privilege access where practical.
- All database communication shall use secure connections.

---

# 29. Indexing Strategy

Indexes shall support the application's actual query patterns.

The application shall not create unnecessary indexes on every field.

## 29.1. Major query patterns

| Query | Supporting index |
|---|---|
| Find account by email | users.email |
| Find active wedding membership | wedding_members.userId |
| Retrieve wedding team | wedding_members.weddingId + status |
| Retrieve upcoming events | events.weddingId + startAt |
| Retrieve pending tasks | tasks.weddingId + status + dueDate |
| Retrieve assigned tasks | tasks.weddingId + assignedToMemberId + status |
| Retrieve expenses by date | expenses.weddingId + paymentDate |
| Retrieve category expenses | expenses.weddingId + categoryId + paymentDate |
| Retrieve event expenses | expenses.weddingId + eventId + paymentDate |
| Retrieve vendors by category | vendors.weddingId + category |
| Retrieve guest groups by side | guest_groups.weddingId + side |
| Retrieve event RSVPs | guest_event_responses.weddingId + eventId + status |
| Verify guest invitation | guest_invitations.tokenHash |
| Verify refresh token | refresh_tokens.tokenHash |
| Retrieve approved photos | photos.weddingId + kind + moderationStatus + createdAt |
| Retrieve pending emails | email_sends.status + nextRetryAt |

## 29.2. Unique indexes

Unique indexes shall enforce important constraints.

Examples:

- Unique registered email.
- Unique user and wedding membership combination.
- Maximum one active wedding membership per user.
- Unique active Admin slot.
- Unique expense category name within a wedding.
- Unique event response per guest group.
- Unique guest invitation per group.
- Unique authentication token hashes.
- Unique email idempotency key.
- Unique saved Google Place ID within a wedding.

## 29.3. Partial unique indexes

Partial unique indexes shall be used for rules that apply only to records meeting specific conditions.

Examples:

- Active wedding memberships.
- Active Admin slots.
- Pending organiser invitations.
- Active QR upload links.
- Vendors containing Google Place IDs.

## 29.4. TTL indexes

TTL indexes shall clean up expired temporary records in:

- refresh_tokens.
- verification_tokens.
- usage_counters.

Photo records, upload reservations and other records requiring external R2 cleanup shall not be automatically removed through TTL before their associated media is handled.

## 29.5. Search strategy

V1 shall use straightforward MongoDB queries for search and filtering.

Search input shall be:

- Validated.
- Length-limited.
- Safely escaped where regular expressions are used.
- Restricted to the authorised wedding.

MongoDB Atlas Search and Elasticsearch are not required initially.

Final indexes shall be reviewed against actual query performance during implementation.

---

# 30. Transactions and Concurrency

Multiple organisers may modify the same wedding concurrently.

The database design shall protect important business rules from race conditions.

## 30.1. Operations requiring particular care

| Operation | Reason |
|---|---|
| Wedding creation | Create wedding, initial Admin and default categories consistently |
| Organiser invitation acceptance | Prevent duplicate or multiple active memberships |
| Admin promotion | Prevent creation of a third Admin |
| Admin removal | Prevent removal of the final Admin |
| RSVP submission | Enforce invited headcount |
| Guest headcount reduction | Preserve valid RSVP responses |
| Refresh token rotation | Prevent competing token updates |
| Storage reservation | Prevent concurrent quota violations |
| Wedding archiving | Prevent conflicting ordinary write operations |
| Guest group deletion | Remove associated invitation and response records |

## 30.2. Atomic operations

Single-document updates shall use atomic MongoDB operations where appropriate.

Examples:

- Incrementing rate-limit counters.
- Updating task status.
- Rotating refresh tokens using conditional filters.
- Updating storage reservation counters.
- Claiming a pending email or media processing operation.

## 30.3. Multi-document transactions

MongoDB transactions shall be used for operations requiring multiple related changes to succeed together.

Examples:

- Wedding creation and initial membership.
- Organiser invitation acceptance.
- Admin promotion and demotion.
- Guest headcount changes affecting RSVP validation.
- Photo reservation and metadata creation.

The selected MongoDB Atlas configuration must support the required transaction capabilities.

## 30.4. Preventing concurrent business rule violations

For operations involving shared wedding-level constraints, transactions must coordinate through a common document or conditional update.

For example:

- Membership changes update the wedding's consistencyVersion.
- Archiving and protected write operations coordinate through the wedding lifecycle state.
- RSVP submissions and invited headcount changes coordinate through the guest group record.

This prevents two independent transactions from passing the same validation check and subsequently violating a shared constraint.

## 30.5. Optimistic concurrency

Important editable records may use Mongoose versioning or an equivalent version field.

If two organisers modify the same record, the backend may reject an outdated modification with a conflict response instead of silently overwriting newer information.

Detailed concurrency handling shall be finalised during low-level design.

---

# 31. Dashboard Data Strategy

The dashboard shall calculate statistics from existing business collections.

A separate dashboard collection is not required.

## 31.1. Dashboard data sources

| Metric | Source |
|---|---|
| Wedding countdown | weddings |
| Upcoming events | events |
| Total events | events |
| Pending tasks | tasks |
| Completed tasks | tasks |
| Overdue tasks | tasks |
| My tasks | tasks |
| Total expenses | expenses |
| Category-wise expenses | expenses + expense_categories |
| Total guest groups | guest_groups |
| Total invited guests | guest_groups |
| Event-wise confirmed attendance | guest_event_responses |
| Vendor-related expenses | expenses |

## 31.2. Task completion calculation

Task completion percentage:

Completed tasks ÷ Total tasks × 100

If there are no tasks, the dashboard shall display an appropriate empty state.

## 31.3. Wedding expense calculation

Total wedding expense:

Sum of amountPaise across all expense records belonging to the wedding.

## 31.4. Guest count calculation

Total invited guests:

Sum of invitedCount across the wedding's guest groups.

## 31.5. Event attendance calculation

Confirmed event attendance:

Sum of confirmedCount for attending responses associated with the selected event.

## 31.6. Derived information guidelines

The following shall not be maintained as ordinary stored dashboard counters:

- Total wedding expenditure.
- Task completion percentage.
- Total invited guests.
- Confirmed event attendance.
- Vendor expenditure.

These values shall be calculated from their respective source records.

Persistent storage and usage counters are exceptions because they support quota enforcement rather than dashboard reporting.

---

# 32. Media Storage Data Consistency

MongoDB and Cloudflare R2 are separate storage systems.

An operation involving both services cannot be completed within a single MongoDB transaction.

The application must therefore handle partial failures safely.

## 32.1. Upload workflow

1. Validate guest or organiser access.
2. Validate declared file information.
3. Create a pending photo record.
4. Reserve storage capacity.
5. Generate a short-lived R2 upload URL.
6. Browser uploads the image to a temporary private object.
7. Backend verifies the uploaded object's actual size and content.
8. Sharp processes the image.
9. Backend stores sanitised full-resolution and optimised files using new private object keys.
10. Photo record is updated with final image metadata.
11. Reserved storage is converted into actual storage usage.
12. Temporary upload is removed when safe.
13. Photograph becomes available for moderation or authorised viewing.

## 32.2. Storage reservation

Before issuing an upload authorisation, the application shall reserve an appropriate amount of storage.

Reserved capacity shall account for the expected original image and optimised image.

Available quota shall consider:

Used storage + Reserved storage + Requested additional storage

If the requested operation exceeds the configured quota, upload authorisation shall be denied.

## 32.3. Processing failures

If image processing fails:

- Mark the photo record as failed.
- Preserve enough information to retry or remove the upload.
- Do not expose the photograph to guests.
- Release reservations only when appropriate.
- Clean up unused temporary and partial image objects.

## 32.4. Upload expiration

Expired pending uploads shall be identified through their database metadata.

The application shall:

- Reconcile the associated temporary object.
- Remove abandoned uploads.
- Release unused storage reservations.
- Remove or mark the pending record after cleanup.

A TTL index shall not remove pending photo records before cleanup.

## 32.5. Photograph deletion

1. Mark the photograph as unavailable for viewing.
2. Record that deletion is pending.
3. Delete the original-resolution object.
4. Delete the optimised object.
5. Delete associated temporary objects where applicable.
6. Update storage usage.
7. Remove the database record after successful cleanup.

If R2 deletion fails, the database shall retain the information required for retry.

Previously issued signed URLs may remain valid until their expiration. Short expiration periods and object cleanup shall limit this exposure.

---

# 33. Email Data Consistency

Email submission shall be treated as an external operation that may succeed or fail independently of MongoDB.

## 33.1. Email submission strategy

- Create email send records before provider submission.
- Assign stable idempotency identifiers.
- Submit bounded batches.
- Record the provider response.
- Track individual recipient status.
- Preserve unsuccessful or uncertain records for retry.

## 33.2. Retry strategy

When retrying:

- Confirm the recipient and invitation are still valid.
- Confirm the wedding permits the operation.
- Reuse the correct logical send identifier.
- Verify previous submission status where possible.
- Respect provider idempotency limitations.
- Respect configured retry and rate limits.

An intentional resend initiated by an organiser shall be treated as a new logical sending operation.

## 33.3. Batch tracking

A batchId may associate multiple email send records.

Batch progress can be calculated by counting the associated records in each status.

A separate batch summary collection is not necessary initially.

---

# 34. Data Lifecycle and Archiving

## 34.1. Active wedding

While a wedding is active:

- Organisers may create and modify permitted records.
- Guest invitations may be sent.
- Guests may submit RSVP responses.
- Photograph uploads may be enabled.
- Gallery photographs may be moderated.

## 34.2. Archived wedding

When a wedding is archived:

- Existing database records remain available.
- Ordinary planning changes are disabled.
- New RSVPs are disabled.
- New photograph uploads are disabled.
- Existing photographs remain stored.
- Authorised guests may retain read-only access.
- Admins may reopen the wedding.

Access revocation and essential privacy operations remain available.

## 34.3. Archive data strategy

Archived weddings shall remain in the same database and collections.

Separate archive collections shall not be created.

The wedding status determines whether ordinary operations are permitted.

This keeps archived records accessible without introducing data migration complexity.

## 34.4. Photo retention

Full-resolution and optimised photographs shall remain stored after wedding archiving.

They shall be retained until authorised photograph deletion or wedding deletion, subject to applicable privacy requirements and configured storage limits.

No automatic annual deletion policy shall be introduced in V1.

---

# 35. Deletion and Relationship Handling

The application shall not implement a universal cascading deletion policy.

Deletion behaviour must reflect the purpose of each entity.

## 35.1. Deletion rules

| Entity | Proposed behaviour |
|---|---|
| Task | Delete individual task record |
| Expense | Delete individual expense and recalculate totals |
| Vendor | Remove vendor association while preserving expenses |
| Expense category | Prevent deletion when referenced; allow deactivation |
| Guest group | Revoke invitation and remove associated event responses |
| Guest event assignment | Remove corresponding RSVP record |
| Guest invitation | Revoke access or regenerate credentials |
| Organiser membership | Mark as removed and revoke wedding access |
| Photograph | Remove visibility, clean up R2 objects and remove metadata |
| Event | Safely handle associated records before deletion |
| Wedding | Perform controlled database and media cleanup |
| Authentication session | Revoke or remove session |
| Verification token | Consume, revoke or allow expiration |

## 35.2. Event deletion

Events may have associated tasks, expenses, vendors, guests and photographs.

The proposed V1 behaviour is:

- Display a warning when an event has associated records.
- Preserve associated tasks and expenses by removing their event reference when appropriate.
- Remove the event from vendor eventIds.
- Require guest event assignments to be removed before final event deletion.
- Prevent final deletion while associated private photographs or cover images remain unresolved.
- Prefer cancelling an event when its historical information should be retained.

This avoids accidental deletion of financial records or exposure of private photographs.

## 35.3. Organiser removal

When an organiser is removed:

- Mark their membership as removed.
- Remove their administrative slot if applicable.
- Revoke wedding access.
- Unassign incomplete tasks assigned to them.
- Remove event coordinator assignments where applicable.
- Remove their selected guest-facing contact references.
- Preserve historical expenses and record attribution.

## 35.4. Guest group deletion

When a guest group is deleted:

- Revoke its invitation.
- Invalidate active guest access.
- Remove associated event RSVP records.
- Cancel pending invitation email sends.
- Remove associated contact information from operational records according to the deletion policy.
- Preserve approved wedding photographs unless separate removal is requested or required.

## 35.5. Wedding deletion

Wedding deletion shall require Admin authorisation and explicit confirmation.

Proposed workflow:

1. Mark the wedding as being deleted.
2. Block ordinary access and write operations.
3. Revoke guest invitations and QR upload links.
4. Cancel pending email sends.
5. Identify all associated photographs and R2 objects.
6. Remove associated media objects.
7. Verify cleanup of temporary uploads.
8. Remove wedding-specific business records.
9. Remove or deactivate wedding membership records.
10. Remove the wedding document after successful cleanup.

Pending deletion information shall be retained until all required cleanup is completed.

Registered user accounts shall not automatically be deleted merely because a wedding is deleted.

Whether a user can immediately create or join another wedding after leaving or deleting their previous wedding remains a product decision to be finalised.

---

# 36. Database Connection Management

The application will run on Vercel using Next.js Route Handlers.

The database connection strategy shall account for the managed execution environment.

## 36.1. Connection guidelines

- Reuse MongoDB connections within available runtime instances.
- Avoid creating unnecessary connections for every request.
- Configure connection pooling appropriately.
- Handle database connection errors consistently.
- Use environment-specific connection strings.
- Avoid accessing MongoDB directly from frontend components.
- Restrict production credentials.

## 36.2. Mongoose connection module

A shared database connection module shall be maintained within:

```text
src/
└── infrastructure/
    └── database/
        ├── connection.ts
        └── config.ts
```

All database-dependent services shall use the shared connection mechanism.

## 36.3. Atlas configuration

The selected Atlas configuration shall be reviewed for:

- Available storage.
- Connection limits.
- Transaction support.
- Backup capabilities.
- Supported deployment regions.
- Network access configuration.
- Database user permissions.

The exact Atlas cluster tier shall be selected before deployment.

---

# 37. Mongoose Model Structure

Database models shall be organised within their corresponding business modules.

## 37.1. Proposed model locations

```text
src/modules/
│
├── auth/
│   ├── user.model.ts
│   ├── refresh-token.model.ts
│   └── verification-token.model.ts
│
├── wedding/
│   └── wedding.model.ts
│
├── team/
│   ├── wedding-member.model.ts
│   └── organiser-invitation.model.ts
│
├── events/
│   └── event.model.ts
│
├── tasks/
│   └── task.model.ts
│
├── expenses/
│   ├── expense.model.ts
│   └── expense-category.model.ts
│
├── vendors/
│   └── vendor.model.ts
│
├── guests/
│   ├── guest-group.model.ts
│   └── guest-event-response.model.ts
│
├── invitations/
│   └── guest-invitation.model.ts
│
└── gallery/
    ├── photo.model.ts
    └── upload-link.model.ts
```

Supporting email and usage counter models may reside in their appropriate shared or infrastructure modules.

## 37.2. Example Mongoose schema

The following is an illustrative schema for the expense collection.

```typescript
import mongoose, { Schema, model, models } from "mongoose";

const expenseSchema = new Schema(
  {
    weddingId: {
      type: Schema.Types.ObjectId,
      ref: "Wedding",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    amountPaise: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isSafeInteger,
        message: "Amount must be a valid integer."
      }
    },

    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "ExpenseCategory",
      required: true
    },

    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      default: null
    },

    vendorId: {
      type: Schema.Types.ObjectId,
      ref: "Vendor",
      default: null
    },

    paymentDate: {
      type: String,
      required: true
    },

    paidByMemberId: {
      type: Schema.Types.ObjectId,
      ref: "WeddingMember",
      default: null
    },

    paidByName: {
      type: String,
      required: true,
      trim: true
    },

    payeeName: {
      type: String,
      trim: true
    },

    paymentMethod: {
      type: String,
      enum: [
        "cash",
        "upi",
        "card",
        "bank_transfer",
        "other"
      ]
    },

    notes: {
      type: String,
      trim: true
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true,
    collection: "expenses"
  }
);

expenseSchema.index({
  weddingId: 1,
  paymentDate: -1
});

expenseSchema.index({
  weddingId: 1,
  categoryId: 1,
  paymentDate: -1
});

expenseSchema.index({
  weddingId: 1,
  eventId: 1,
  paymentDate: -1
});

expenseSchema.index({
  weddingId: 1,
  vendorId: 1
});

export const Expense =
  models.Expense ||
  model("Expense", expenseSchema);
```

This is a conceptual implementation example. Final TypeScript types, length limits, date validation and production index configuration will be established during implementation.

Cross-collection permission and relationship validation shall remain in the service layer.

---

# 38. Database Initialisation and Seed Data

## 38.1. Application-level initialisation

When setting up a new environment, the application shall establish:

- Required database collections.
- Required indexes.
- Application configuration.
- Development-only sample data where applicable.

## 38.2. Wedding-level initialisation

When a new wedding is created:

- Create the wedding document.
- Create the initial Admin membership.
- Assign the first Admin slot.
- Create default website settings.
- Create default invitation settings.
- Create default gallery settings.
- Initialise storage usage.
- Create predefined expense categories.

These related operations shall be handled consistently.

## 38.3. Development seed data

Development environments may contain fictional data representing:

- One or more sample weddings.
- Admin and Manager accounts.
- Wedding events.
- Tasks.
- Expenses.
- Vendors.
- Guest groups.
- RSVP responses.
- Sample gallery metadata.

Production wedding data shall not be copied into development environments.

## 38.4. Static configuration data

The following may be maintained as application constants rather than database collections:

- Event templates.
- Invitation theme definitions.
- Website theme definitions.
- Supported languages.
- Payment methods.
- Default vendor categories.
- Relationship labels.
- Enumeration values.

---

# 39. Database Migration and Schema Evolution

MongoDB permits documents with flexible structures, but schema changes must still be managed carefully.

## 39.1. Schema change guidelines

- Prefer backward-compatible schema changes where practical.
- Provide safe defaults for newly introduced fields.
- Avoid removing important fields without reviewing existing data.
- Use version-controlled migration scripts when data transformations are required.
- Test migrations against non-production data.
- Review existing indexes before modifying them.
- Back up important data before destructive migrations.

## 39.2. Migration examples

- Introducing a new wedding setting.
- Adding an optional expense field.
- Renaming an existing enumeration value.
- Updating media metadata structure.
- Backfilling a new required field.
- Creating a new unique index.

## 39.3. Index deployment

Production indexes shall be created and maintained deliberately.

The application shall avoid relying solely on automatic index creation during ordinary production requests.

No dedicated database migration framework is required initially.

---

# 40. Backup and Recovery

## 40.1. Database backup

MongoDB Atlas backup capabilities depend on the selected cluster configuration.

Before public deployment:

- Confirm available backup features.
- Establish an appropriate backup procedure.
- Define how frequently important data is backed up.
- Restrict access to backup data.
- Verify that data can be restored.

## 40.2. Media recovery

Database backups contain photograph metadata, not the actual R2 image files.

Cloudflare R2 media protection and recovery must therefore be considered separately.

A database restoration must account for:

- Existing R2 objects.
- Deleted media objects.
- Missing media objects.
- Orphaned files.
- Storage usage reconciliation.

## 40.3. Recovery principles

- Do not restore production data into unrestricted environments.
- Restore only through authorised administrative processes.
- Verify data consistency after restoration.
- Prevent restored revoked credentials from unintentionally granting access.
- Document practical recovery procedures before real wedding usage.

A dedicated disaster recovery system is not required for V1.

---

# 41. Expected Database Volume

The database shall initially support approximately 20–30 registered weddings.

## 41.1. Estimated planning volume

The following figures assume 30 registered weddings and the upper end of the proposed per-wedding workload.

| Collection | Per wedding | Estimated total |
|---|---:|---:|
| weddings | 1 | 30 |
| users | 10 | 300 |
| wedding_members | 10 | 300 |
| events | 15 | 450 |
| tasks | 300 | 9,000 |
| expenses | 500 | 15,000 |
| expense_categories | 25 | 750 |
| vendors | 50 | 1,500 |
| guest_groups | 500 | 15,000 |
| guest_invitations | 500 | 15,000 |
| photos | 500 | 15,000 |

Guest event responses may represent one of the larger business collections because every guest group can be invited to multiple events.

For example:

- 30 weddings.
- 200 guest groups per wedding.
- Average of five invited events per group.

Estimated guest event response records:

30 × 200 × 5 = 30,000 records.

The actual number will depend on guest invitation patterns.

Supporting authentication, email and rate-limit collections will have additional records.

## 41.2. Database performance considerations

The expected volume is appropriate for a straightforward indexed MongoDB design.

The application does not initially require:

- Database sharding.
- Separate databases per wedding.
- Dedicated read replicas managed by the application.
- Distributed caching.
- Separate analytics databases.
- Complex data warehousing.

Actual performance must still be verified using representative application workloads and the selected Atlas tier.

---

# 42. Database Security and Privacy

## 42.1. Sensitive information

The database may contain:

- User account details.
- Password hashes.
- Guest contact information.
- Wedding expenses.
- Private organiser notes.
- Authentication session records.
- Guest access credentials.
- Photograph metadata.

These fields shall be protected through appropriate authentication, authorisation and data projection.

## 42.2. Security requirements

| Area | Requirement |
|---|---|
| Passwords | Store secure password hashes only |
| Refresh tokens | Store token hashes only |
| Guest tokens | Store hashes and separately encrypted retrievable values |
| Database credentials | Store outside source control |
| Connection security | Use encrypted database connections |
| Tenant isolation | Restrict all wedding-specific queries |
| Guest privacy | Restrict guest-facing response fields |
| Media privacy | Use private R2 objects |
| Sensitive fields | Exclude from ordinary API responses |
| Deletion | Remove personal data and associated media appropriately |

## 42.3. Guest link encryption

The encryption key used to protect retrievable guest and QR tokens shall be stored in secure application configuration.

It shall not be stored in the same database records as the encrypted tokens.

The implementation shall use established authenticated encryption mechanisms and support appropriate key management.

## 42.4. Application logging

Database operations shall not unnecessarily expose:

- Password hashes.
- Raw tokens.
- Encrypted credential contents.
- Complete guest contact records.
- Financial details.
- Private photograph information.

User-facing activity history remains outside V1.

---

# 43. Database Implementation Phases

The database shall be developed incrementally according to the approved application implementation roadmap.

## Phase 1 — Application Foundation

Collections:

- users
- weddings
- wedding_members
- organiser_invitations
- refresh_tokens
- verification_tokens
- usage_counters

Database deliverables:

- MongoDB Atlas connection.
- Mongoose setup.
- Account schema.
- Authentication sessions.
- Wedding creation.
- Membership and role management.
- Initial database indexes.
- Wedding-level access isolation.
- Initial storage and website configuration.

---

## Phase 2 — Core Wedding Planning

Collections:

- events
- tasks
- expenses
- expense_categories
- vendors

Database deliverables:

- Event relationships.
- Task assignments.
- Expense recording.
- Expense categorisation.
- Vendor management.
- Google Place references.
- Dashboard aggregation queries.
- Core search and filtering.

Default expense category initialisation shall be integrated with the wedding creation process.

---

## Phase 3 — Guest Management and Invitations

Collections:

- guest_groups
- guest_event_responses
- guest_invitations
- email_sends

Database deliverables:

- Family-level guest records.
- Event invitation relationships.
- RSVP validation.
- Personalised invitation credentials.
- CSV guest import support.
- Email batch persistence.
- Email retry state.
- Event attendance calculations.

---

## Phase 4 — Wedding Website

Existing collections:

- weddings
- events
- guest_groups
- guest_invitations
- guest_event_responses

Database deliverables:

- Guest-facing data projections.
- Website configuration.
- Guest access validation.
- Event-specific information retrieval.
- Guest visibility restrictions.

No additional major business collection is required.

---

## Phase 5 — Gallery and Livestream

Collections:

- photos
- upload_links

Database deliverables:

- Media metadata.
- Upload reservations.
- QR access credentials.
- Processing states.
- Moderation states.
- Storage usage tracking.
- Full-resolution and optimised image references.
- Event-level photograph permissions.
- YouTube configuration within events.

---

## Phase 6 — Product Completion and Deployment

Database deliverables:

- Wedding archiving.
- Wedding deletion.
- Media cleanup.
- Index review.
- Data integrity verification.
- Database migration procedures.
- Backup and recovery procedures.
- Production database configuration.
- Security verification.
- Performance verification.

---

# 44. Database Validation and Testing

The automated testing framework remains undecided.

However, database-related business rules must be verified before production deployment.

## 44.1. Critical validation scenarios

| Area | Test scenario |
|---|---|
| Users | Duplicate registered email is rejected |
| Membership | User cannot join two weddings |
| Membership | Third Admin cannot be created |
| Membership | Last Admin cannot be removed |
| Membership | Concurrent Admin invitations cannot bypass limits |
| Tenant isolation | Wedding A cannot access Wedding B |
| Events | Invalid event date ranges are rejected |
| Tasks | Cross-wedding organiser assignment is rejected |
| Expenses | Invalid monetary amounts are rejected |
| Expenses | Deleting a vendor preserves historical expenses |
| Categories | Duplicate category name is rejected |
| Vendors | Duplicate Google Place reference is rejected |
| Guests | Invited headcount must be valid |
| RSVP | Duplicate group-event response is rejected |
| RSVP | Confirmed headcount cannot exceed invited count |
| RSVP | Concurrent headcount modifications remain valid |
| Invitations | Revoked guest links stop granting access |
| Authentication | Expired refresh tokens are rejected |
| Authentication | Token rotation cannot be bypassed |
| Authentication | Verification tokens cannot be consumed twice |
| Gallery | Unapproved photographs remain inaccessible |
| Gallery | Concurrent uploads cannot bypass storage limits |
| Gallery | Failed R2 cleanup remains retryable |
| Email | Retrying failed batches does not duplicate accepted emails |
| Archive | Archived wedding modifications are rejected |
| Deletion | Associated wedding data and media are cleaned up |

---

# 45. Database Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Cross-wedding data exposure | Mandatory wedding-scoped queries |
| Invalid references | Service-level relationship validation |
| Duplicate records | Unique and partial unique indexes |
| More than two Admins | Unique Admin slots and transactional updates |
| Loss of last Admin | Transactional membership validation |
| Incorrect expense totals | Integer paise and database aggregations |
| Incorrect attendance counts | Unique event response records and count validation |
| Concurrent updates | Atomic operations and targeted concurrency checks |
| Oversized wedding documents | Separate independently managed collections |
| Slow database queries | Appropriate indexes and pagination |
| Database connection exhaustion | Shared connection management |
| Expired token accumulation | TTL indexes and explicit expiration checks |
| Token credential exposure | Hashing, encryption and restricted projections |
| Media and database inconsistencies | Persistent processing and deletion states |
| Storage quota violations | Atomic storage reservations |
| Duplicate email submissions | Persistent status and idempotency |
| Accidental historical data deletion | Entity-specific deletion rules |
| Growing archived media storage | Configurable quotas and controlled onboarding |
| Schema changes affecting existing data | Version-controlled migration scripts |

---

# 46. Database Design Decisions

| ID | Decision | Reason |
|---|---|---|
| DB-001 | MongoDB Atlas | Managed database infrastructure |
| DB-002 | Mongoose | Consistent document modelling |
| DB-003 | Shared collections | Simple multi-tenant architecture |
| DB-004 | weddingId on business records | Wedding-level isolation |
| DB-005 | Separate membership collection | Independent user and role lifecycle |
| DB-006 | Maximum two Admin slots | Database-enforced Admin limit |
| DB-007 | Separate event, task and expense collections | Independent management and filtering |
| DB-008 | Integer paise | Accurate financial calculations |
| DB-009 | Guest groups instead of individuals | Simplify family-level guest management |
| DB-010 | Combined event assignment and RSVP collection | Avoid redundant collections |
| DB-011 | Separate guest invitation collection | Secure revocable access |
| DB-012 | Vendor eventIds array | Simple bounded event associations |
| DB-013 | Embedded livestream configuration | No independent streaming entity required |
| DB-014 | Embedded wedding settings | Avoid unnecessary configuration collections |
| DB-015 | Shared photos collection | Consistent wedding image management |
| DB-016 | External R2 image storage | Avoid storing image binaries in MongoDB |
| DB-017 | Full-resolution and preview metadata | Support viewing and original-resolution downloads |
| DB-018 | Separate upload and invitation credentials | Preserve guest access boundaries |
| DB-019 | Refresh token hashes | Secure session persistence |
| DB-020 | TTL indexes for temporary records | Automatic expired record cleanup |
| DB-021 | Persistent email send records | Reliable batch sending and retries |
| DB-022 | Database-backed usage counters | Avoid Redis dependency |
| DB-023 | Calculated dashboard statistics | Reduce duplicated and inconsistent data |
| DB-024 | Archive in existing collections | Simple read-only wedding lifecycle |
| DB-025 | Entity-specific deletion rules | Protect important historical records |
| DB-026 | Encrypted retrievable guest and QR tokens | Secure repeated link sharing |
| DB-027 | Storage reservations | Prevent concurrent upload quota violations |
| DB-028 | Persistent media cleanup state | Handle external storage failures safely |

---

# 47. Features Not Requiring Additional Collections

The following features shall use existing collections or application configuration.

| Feature | Data approach |
|---|---|
| Wedding countdown | Calculate from weddings.weddingDate |
| Dashboard | Aggregations across existing records |
| My Tasks | Filter tasks by assigned member |
| Expense charts | Aggregate expenses |
| Wedding website | Embedded wedding configuration |
| Invitation themes | Application constants |
| Event templates | Application constants |
| Livestream | Embedded event configuration |
| QR code generation | Generate from secure upload link |
| English and Hindi | Translation resources and preferences |
| Archive | Wedding lifecycle status |
| Role permissions | Application-defined rules |
| Google Places search | On-demand external retrieval |

---

# 48. V2 Database Scope

The following collections or additional data structures may be introduced in V2 if their corresponding features are implemented.

| Future feature | Potential collection or schema change |
|---|---|
| Notifications | notifications |
| Automated reminders | reminder_jobs |
| Activity history | activity_logs |
| Task comments | task_comments |
| Task subtasks | Embedded subtasks or separate collection |
| Task attachments | Extended media metadata |
| Expense receipts | Extended media metadata |
| Vendor contracts | Extended media metadata |
| Advanced reports | Aggregations or report records if needed |

These collections shall not be created in V1 merely to anticipate future features.

---

# 49. Decisions Deferred to Implementation

The following database-related configurations remain open.

## 49.1. Database configuration

- Exact MongoDB Atlas cluster tier.
- Connection pool limits.
- Backup configuration.
- Production network access strategy.
- Final query performance targets.
- Final index optimisation.

## 49.2. Authentication configuration

- Exact password hashing library.
- JWT signing algorithm.
- Email verification expiration.
- Password reset expiration.
- Organiser invitation expiration.
- Guest session expiration.
- QR link expiration.
- Concurrent refresh handling details.
- Encryption key rotation strategy.

## 49.3. Media configuration

- Per-wedding storage quota.
- Global storage quota.
- Maximum photograph file size.
- Maximum image dimensions.
- Supported image formats.
- Optimised preview size and quality.
- Maximum upload batch size.
- Presigned URL expiration.
- Temporary media cleanup schedule.
- Rejected photograph retention.

## 49.4. External service limits

- Resend batch size.
- Email retry limits.
- Daily email quotas.
- Google Places search quotas.
- Vendor detail request limits.
- Rate-limit window durations.

## 49.5. Product rules

- Account reuse after leaving a wedding.
- Final account deletion behaviour.
- Final handling of expense refunds or reversals.
- Recovery policy for accidentally deleted records.

These decisions shall be finalised before the relevant modules are deployed.

---

# 50. Final Database Summary

## 50.1. Database components

| Component | Selection |
|---|---|
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Data validation | Zod + Mongoose + business rules |
| Primary identifier | ObjectId |
| Tenant identifier | weddingId |
| Database architecture | Shared database and collections |
| Monetary representation | Integer paise |
| Timestamp storage | UTC |
| Calendar dates | YYYY-MM-DD |
| Media storage | Cloudflare R2 |
| Media database records | Metadata only |
| Dashboard strategy | Calculated statistics |
| Authentication persistence | Refresh session records |
| Guest access | Revocable invitation credentials |
| QR access | Restricted upload credentials |
| Rate limiting | Database-backed counters |
| Initial scale | 20–30 registered weddings |

## 50.2. Final proposed V1 collections

| No. | Collection | Module |
|---:|---|---|
| 1 | users | Authentication |
| 2 | weddings | Wedding |
| 3 | wedding_members | Team |
| 4 | organiser_invitations | Team |
| 5 | refresh_tokens | Authentication |
| 6 | verification_tokens | Authentication |
| 7 | events | Events |
| 8 | tasks | Tasks |
| 9 | expenses | Expenses |
| 10 | expense_categories | Expenses |
| 11 | vendors | Vendors |
| 12 | guest_groups | Guests |
| 13 | guest_event_responses | Guests and RSVP |
| 14 | guest_invitations | Invitations |
| 15 | photos | Gallery |
| 16 | upload_links | Gallery |
| 17 | email_sends | Email infrastructure |
| 18 | usage_counters | Application infrastructure |

Total proposed collections: 18.

---

# 51. Document Approval

**Document:** Plan My Marriage — Database Design Document

**Version:** 1.0

**Product release:** V1

**Status:** Pending review

This document establishes the proposed data model for Plan My Marriage.

It follows the approved Product Requirements Document v1.1 and System Design & Architecture Document v1.0.

Subsequent low-level design, API design and application implementation shall follow the collection structures, relationships, validation rules and database security principles defined in this document.

Significant schema changes shall be reviewed before implementation.

---

**END OF DOCUMENT**

**Plan My Marriage — Database Design Document v1.0**
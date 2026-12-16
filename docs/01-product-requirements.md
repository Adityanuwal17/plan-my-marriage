# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Plan My Marriage

**Document version:** 1.1  
**Product release:** V1  
**Document status:** Approved — Product Baseline  
**Product owner:** Aditya Nuwal  
**Project type:** Portfolio project with real-world usability  
**Platform:** Responsive web application  
**Primary market:** India  
**Development team:** Solo developer  
**Last updated:** 14 December 2026

---

## Document Revision History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 14 December 2026 | Initial PRD covering approved product scope and functional requirements | Superseded |
| 1.1 | 14 December 2026 | Added Google Places vendor discovery to V1 and updated associated requirements and implementation phases | Approved |

---

# 1. Executive Summary

Plan My Marriage is a collaborative wedding planning web application designed primarily for Indian weddings. It enables couples and their families to plan, organise, manage and coordinate an entire wedding through a single shared digital workspace.

The application brings wedding events, responsibilities, expenses, guests, vendors and invitations together in one place, reducing the need for fragmented spreadsheets, WhatsApp conversations, notebooks and manual coordination.

The platform also enables organisers to discover nearby wedding service providers through Google Places, simplifying vendor discovery without introducing marketplace or booking functionality.

An invitation-based guest portal allows guests to view wedding information, confirm attendance, watch embedded YouTube wedding livestreams and contribute photographs to a secure wedding gallery.

The product is intended to be a publicly deployed, production-quality portfolio project rather than a commercial SaaS business.

Development will prioritise:

- Simplicity
- Collaboration
- Usability
- Security and privacy
- Maintainability
- Low operational costs
- Incremental development

---

# 2. Problem Statement

Planning a wedding, particularly an Indian wedding, involves coordinating multiple events, family members, vendors, expenses and hundreds of guests.

Wedding planning is often managed through disconnected tools and communication channels, resulting in unnecessary complexity and coordination difficulties.

## 2.1. Identified problems

- Wedding information is scattered across multiple platforms.
- Responsibilities are not clearly assigned.
- Pending and completed work is difficult to track.
- Families lack a consolidated view of wedding expenses.
- Discovering and managing wedding vendors requires manual effort.
- Event-wise guest attendance is difficult to estimate accurately.
- Wedding schedules and venue information must be communicated repeatedly.
- Guest confirmations are inconsistently recorded.
- Photographs taken by different guests are difficult to collect.
- Guests unable to attend physically have limited access to wedding celebrations.

## 2.2. Proposed solution

A unified, collaborative wedding management platform that allows couples and families to organise their entire wedding journey through one application without introducing the complexity of enterprise project management software.

---

# 3. Product Vision

To provide couples and their families with a simple, collaborative and centralised platform for managing their entire wedding journey, from initial planning to post-wedding memories.

**Product positioning:** A lightweight wedding operating system for couples and families.

**Tagline:** Plan together. Celebrate together.

## 3.1. Product objectives

- Centralise wedding-related information.
- Improve collaboration between family members.
- Establish clear ownership of wedding responsibilities.
- Provide transparency regarding wedding expenses.
- Simplify multi-event wedding planning.
- Simplify vendor discovery and management.
- Streamline guest invitations and RSVP collection.
- Improve the guest experience.
- Preserve wedding memories securely.
- Minimise manual coordination and duplicate work.

## 3.2. Project objectives

- Demonstrate a complete Software Development Life Cycle (SDLC).
- Build a functional, publicly deployed web application.
- Demonstrate production-quality software engineering.
- Maintain a manageable scope for a solo developer.
- Provide a polished and responsive user experience.
- Keep development and operational costs low.
- Develop the product incrementally through clearly defined implementation phases.

## 3.3. Non-goals

The application is not intended to become:

- A professional wedding planner management system.
- A wedding vendor marketplace.
- A financial accounting or budgeting application.
- A social networking platform.
- A payment processing platform.
- A commercial subscription-based SaaS product.
- A native livestream broadcasting platform.

---

# 4. Target Audience

## 4.1. Primary audience

Couples and their families planning weddings, primarily in India.

The application should support typical Indian weddings involving approximately 100–500 guests and multiple wedding events.

It should also remain suitable for smaller weddings and weddings following other cultural traditions.

## 4.2. User personas

| Persona | Role | Primary requirements |
|---|---|---|
| Bride | Admin | Wedding planning, guest management and overall visibility |
| Groom | Admin | Wedding planning, expense tracking and coordination |
| Parents | Manager | Guest lists, vendors, expenses and responsibilities |
| Siblings | Manager | Assigned tasks, invitations and event coordination |
| Close relatives | Manager | Collaborative planning and execution |
| Wedding guests | Guest | Invitations, RSVP, schedules, livestreams and photographs |

Professional wedding planners and vendors will not have dedicated accounts.

---

# 5. Product Principles

1. **Wedding-centric:** A wedding is the central entity of the application rather than an individual user.
2. **Collaborative:** All organisers work within one shared workspace.
3. **Simple:** Avoid unnecessary workflows, permissions and complex functionality.
4. **Transparent:** Organisers have equal access to planning information.
5. **Secure:** Wedding information is accessible only to authorised users.
6. **Flexible:** Events are customisable and are not restricted to a specific culture.
7. **Accessible:** The application should be usable by non-technical family members.
8. **Low friction:** Guests should not need to register or install an application.
9. **Interconnected:** Changes in individual modules should automatically reflect across related modules.
10. **Cost-efficient:** Avoid unnecessary infrastructure and expensive external services.
11. **Incremental:** Build, test and integrate the application module by module.
12. **Production-oriented:** Maintain appropriate quality standards despite the project's portfolio nature.

---

# 6. Product Structure

The product consists of two primary experiences within the same web application.

## 6.1. Organiser Application

A secure, authenticated workspace providing access to:

- Wedding dashboard
- Wedding events
- Task planner
- Expense tracker
- Guest management
- Vendor management
- Vendor discovery
- Digital invitations
- Wedding website management
- Photo gallery management
- Livestream management
- Team management
- Wedding settings

## 6.2. Guest Application

An invitation-based, account-free portal providing access to:

- Personalised wedding invitations
- Invited wedding events
- Event schedules and venues
- RSVP functionality
- Embedded YouTube livestreams
- Approved wedding photographs
- Photo upload functionality
- Selected organiser contact information

Guests must not have access to the internal organiser workspace.

## 6.3. Shared Application Capabilities

- Authentication and authorisation
- Email communication
- Media storage
- Localisation
- Secure invitation links
- Data validation
- Responsive interface
- External service integrations
- Privacy and security controls

---

# 7. User Roles and Permissions

The application will support two authenticated roles:

- Admin
- Manager

Guests are unauthenticated visitors with restricted access through secure links.

## 7.1. Admin

Typically the bride and groom.

An Admin shall have:

- Full access to wedding planning functionality.
- Permission to invite and remove wedding organisers.
- Permission to assign and modify organiser roles.
- Permission to manage core wedding settings.
- Permission to archive and reopen the wedding workspace.
- Permission to delete the wedding workspace.

A wedding can have a maximum of two Admins. Both Admins have equal administrative authority.

## 7.2. Manager

Typically parents, siblings, cousins and close family members.

A Manager shall have:

- Full access to wedding planning functionality.
- Permission to create and modify planning information.
- Permission to manage tasks, expenses, guests, vendors and events.
- Permission to discover nearby vendors.
- Permission to manage invitations, photographs and livestreams.
- No permission to manage organiser membership or roles.
- No permission to modify restricted core wedding settings.
- No permission to archive, reopen or delete the wedding.

## 7.3. Guest

A guest:

- Does not require an account.
- Accesses the wedding portal through an invitation link.
- Can view relevant wedding information.
- Can submit and update RSVP responses.
- Can access authorised livestreams and photographs.
- Can upload photographs when guest uploads are enabled.

## 7.4. Permission Matrix

| Functionality | Admin | Manager | Guest |
|---|---|---|---|
| View organiser dashboard | Yes | Yes | No |
| Manage events | Yes | Yes | No |
| Manage tasks | Yes | Yes | No |
| Manage expenses | Yes | Yes | No |
| Manage vendors | Yes | Yes | No |
| Discover vendors | Yes | Yes | No |
| Manage guest groups | Yes | Yes | No |
| Manage invitations | Yes | Yes | No |
| Manage wedding website | Yes | Yes | No |
| Manage livestreams | Yes | Yes | No |
| Moderate photographs | Yes | Yes | No |
| View authorised guest portal | Yes | Yes | Yes |
| Submit own RSVP | No* | No* | Yes |
| Upload photographs | Yes | Yes | Restricted |
| View authorised photographs | Yes | Yes | Yes |
| Download photographs | Yes | Yes | If enabled |
| Manage organiser membership | Yes | No | No |
| Change organiser roles | Yes | No | No |
| Manage core wedding settings | Yes | No | No |
| Archive or reopen wedding | Yes | No | No |
| Delete wedding | Yes | No | No |

*Organisers can manually record or modify RSVP responses on behalf of guest groups.

---

# 8. Functional Requirements

All requirements in this section form part of Product Release V1.

---

## 8.1. Authentication and Onboarding

**Module ID:** AUTH

**Objective:** Enable organisers to securely access and establish their wedding workspace.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-AUTH-01 | Users shall be able to register using their name, email and password. |
| FR-AUTH-02 | Users shall be able to verify their email address. |
| FR-AUTH-03 | Users shall be able to log in and log out. |
| FR-AUTH-04 | Users shall be able to reset forgotten passwords through email. |
| FR-AUTH-05 | A registered user without a wedding shall be able to create a wedding. |
| FR-AUTH-06 | Users shall be able to join a wedding through an organiser invitation. |
| FR-AUTH-07 | Users shall be able to update their personal profile. |
| FR-AUTH-08 | The system shall prevent users from belonging to multiple weddings simultaneously. |
| FR-AUTH-09 | Authenticated users shall be directed to their associated wedding workspace. |

### Business rules

- The creator of a wedding automatically becomes an Admin.
- Each user can be associated with only one wedding.
- A wedding may contain multiple organisers.
- Guests are not required to register.
- Wedding workspace access requires verified authentication and valid membership.
- An existing user cannot bypass the single-wedding restriction through another invitation.

### Acceptance criteria

- A new user can register, verify their email and create a wedding.
- An invited organiser can successfully join an existing wedding.
- A user already associated with a wedding cannot create or join another wedding.
- A user can recover access through password reset.
- Unauthenticated users cannot access organiser pages.

---

## 8.2. Wedding Setup and Settings

**Module ID:** WED

**Objective:** Establish the wedding's identity, configuration and lifecycle.

### Wedding information

| Field | Requirement |
|---|---|
| Bride name | Required |
| Groom name | Required |
| Primary wedding date | Required |
| Wedding city or location | Required |
| Cover photograph | Optional |
| Wedding description | Optional |
| Wedding timezone | Required, defaulting to Indian Standard Time |
| Wedding status | System-managed or Admin-controlled |
| Guest portal visibility | Configurable |
| Invitation theme | Configurable |

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-WED-01 | Admins shall be able to create and configure wedding information. |
| FR-WED-02 | Admins shall be able to modify core wedding information. |
| FR-WED-03 | Organisers shall be able to configure guest-facing website content. |
| FR-WED-04 | The system shall maintain the wedding's lifecycle status. |
| FR-WED-05 | Admins shall be able to archive a completed wedding. |
| FR-WED-06 | Archived weddings shall become read-only. |
| FR-WED-07 | Admins shall be able to reopen archived weddings. |
| FR-WED-08 | Admins shall be able to disable guest portal access. |
| FR-WED-09 | Admins shall be able to delete the wedding through a confirmed destructive action. |

### Wedding lifecycle

| Status | Description |
|---|---|
| Planning | Wedding information is actively managed. |
| Ongoing | Scheduled wedding celebrations are taking place. |
| Completed | Wedding events have concluded, but final updates remain possible. |
| Archived | Planning records become read-only. |

### Business rules

- The primary wedding date determines the wedding countdown.
- Individual events may have different dates.
- Archiving must be initiated manually by an Admin.
- The wedding shall not automatically become read-only immediately after its primary wedding date.
- An Admin may reopen an archived wedding.
- Guest portal access may remain available after archiving.
- Essential privacy and deletion operations remain available to authorised users.

### Acceptance criteria

- Wedding information is reflected consistently across the organiser and guest experiences.
- Updating the primary wedding date updates the countdown.
- Archived weddings cannot receive ordinary planning changes, RSVPs or photo uploads.
- An Admin can reopen an archived wedding.
- Guests retain read-only portal access unless it is explicitly disabled.

---

## 8.3. Wedding Team Management

**Module ID:** TEAM

**Objective:** Allow family members to collaborate within a shared wedding workspace.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-TEAM-01 | Organisers shall be able to view the wedding team. |
| FR-TEAM-02 | Admins shall be able to invite organisers through email. |
| FR-TEAM-03 | Admins shall be able to assign Admin or Manager roles. |
| FR-TEAM-04 | Invited users shall be able to accept or decline invitations. |
| FR-TEAM-05 | Admins shall be able to view pending invitations. |
| FR-TEAM-06 | Admins shall be able to resend or revoke pending invitations. |
| FR-TEAM-07 | Admins shall be able to modify organiser roles. |
| FR-TEAM-08 | Admins shall be able to remove organisers. |
| FR-TEAM-09 | Organisers shall be able to have informational relationship labels. |
| FR-TEAM-10 | The system shall prevent the removal or demotion of the last remaining Admin. |

### Business rules

- There may be a maximum of two Admins.
- Both Admins have equal privileges.
- Relationship labels do not determine permissions.
- All organisers share the same planning information.
- Removing an organiser immediately revokes their workspace access.
- Removing an organiser must not remove expenses or other records previously created by them.
- Incomplete tasks assigned to removed organisers must be made available for reassignment.
- Separate family workspaces and private planning records are not supported.

### Acceptance criteria

- An Admin can successfully invite a Manager.
- A Manager receives full planning access after joining.
- A Manager cannot manage team permissions.
- The system prevents the creation of a third Admin.
- The system prevents the removal of the last remaining Admin.
- Removed organisers cannot access the wedding workspace.

---

## 8.4. Wedding Dashboard

**Module ID:** DASH

**Objective:** Provide a consolidated overview of the wedding's current planning status.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-DASH-01 | Display wedding identity and primary wedding date. |
| FR-DASH-02 | Display the wedding countdown. |
| FR-DASH-03 | Display the number of wedding events and upcoming events. |
| FR-DASH-04 | Display total recorded wedding expenses. |
| FR-DASH-05 | Display expense distribution by category. |
| FR-DASH-06 | Display invitation-group and invited-person counts. |
| FR-DASH-07 | Display RSVP summaries and event-wise attendance information. |
| FR-DASH-08 | Display pending, in-progress, completed and overdue task counts. |
| FR-DASH-09 | Display overall task completion percentage. |
| FR-DASH-10 | Display tasks assigned to the logged-in organiser. |
| FR-DASH-11 | Display upcoming task deadlines. |
| FR-DASH-12 | Provide shortcuts for creating common wedding records. |
| FR-DASH-13 | Provide a meaningful empty state for newly created weddings. |

### Dashboard components

- Wedding identity and countdown
- Total recorded expenses
- Expense distribution chart
- Total invited guests
- RSVP summary
- Upcoming events
- Task completion progress
- My pending tasks
- Overdue tasks
- Upcoming deadlines
- Quick-create actions

### Business rules

- Dashboard information shall be derived from existing wedding records.
- Dashboard information shall not require separate manual maintenance.
- Task completion percentage represents completed tasks divided by total tasks, not overall wedding readiness.
- Newly created weddings without tasks shall display an appropriate empty state.
- Guest counts across multiple events must not be incorrectly presented as unique wedding guests.
- Admins and Managers shall have access to the same shared wedding statistics.

### Acceptance criteria

- Adding an expense updates the displayed expense total.
- Completing a task updates task completion statistics.
- Updating an RSVP updates the corresponding guest statistics.
- Creating an event updates the upcoming event list.
- The dashboard displays meaningful information for both new and established weddings.

Activity feeds and notification widgets are excluded from V1.

---

## 8.5. Event Management

**Module ID:** EVT

**Objective:** Organise and manage all events associated with a wedding.

### Event information

| Field | Requirement |
|---|---|
| Event name | Required |
| Event date | Required |
| Start time | Required |
| End date and time | Optional |
| Description | Optional |
| Venue name | Optional |
| Venue address | Optional |
| Maps link | Optional |
| Dress code | Optional |
| Guest instructions | Optional |
| Event cover photograph | Optional |
| Event coordinator | Optional |
| Event status | Required |
| YouTube livestream link | Optional |

### Supported event templates

- Engagement
- Roka
- Mehendi
- Haldi
- Sangeet
- Baraat
- Wedding Ceremony
- Reception
- Custom Event

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-EVT-01 | Organisers shall be able to create custom wedding events. |
| FR-EVT-02 | Organisers shall be able to create events using predefined templates. |
| FR-EVT-03 | Organisers shall be able to view, edit and delete events. |
| FR-EVT-04 | Organisers shall be able to configure event schedules. |
| FR-EVT-05 | Organisers shall be able to manage venue information. |
| FR-EVT-06 | Organisers shall be able to assign an event coordinator. |
| FR-EVT-07 | Organisers shall be able to associate tasks, expenses and vendors with events. |
| FR-EVT-08 | Organisers shall be able to view event-specific guest lists. |
| FR-EVT-09 | Organisers shall be able to view event-specific summaries. |
| FR-EVT-10 | Organisers shall be able to manage event statuses. |
| FR-EVT-11 | Events shall be displayed chronologically. |

### Event statuses

- Upcoming
- Ongoing
- Completed
- Cancelled

### Business rules

- A wedding can contain multiple events.
- Events may occur before or after the primary wedding date.
- Multiple events may occur on the same day.
- Event schedules may extend past midnight.
- An event coordinator does not receive additional system permissions.
- Event templates are optional and do not restrict custom events.
- Event deletion must not silently delete associated expenses or other important records.
- Organisers must be warned when deleting an event with associated records.

### Acceptance criteria

- Organisers can create multiple events with independent schedules.
- Custom events are supported without cultural restrictions.
- Each event displays its associated tasks, expenses, vendors and guest statistics.
- Event updates are reflected in the relevant guest portal.
- Cancelled events are clearly distinguished from active events.

---

## 8.6. Task Planner

**Module ID:** TASK

**Objective:** Assign responsibilities and track wedding preparation progress.

### Task information

| Field | Requirement |
|---|---|
| Task title | Required |
| Description | Optional |
| Assigned organiser | Optional until assigned |
| Created by | Automatically recorded |
| Due date | Optional |
| Priority | Low, Medium or High |
| Associated event | Optional |
| Status | Required |
| Notes | Optional |

### Task statuses

- Pending
- In Progress
- Completed

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-TASK-01 | Organisers shall be able to create tasks. |
| FR-TASK-02 | Organisers shall be able to edit and delete tasks. |
| FR-TASK-03 | Organisers shall be able to assign and reassign tasks. |
| FR-TASK-04 | Organisers shall be able to set priorities and deadlines. |
| FR-TASK-05 | Organisers shall be able to update task statuses. |
| FR-TASK-06 | Organisers shall be able to associate tasks with events. |
| FR-TASK-07 | Organisers shall be able to view all wedding tasks. |
| FR-TASK-08 | Organisers shall be able to view their assigned tasks separately. |
| FR-TASK-09 | Organisers shall be able to search and filter tasks. |
| FR-TASK-10 | The system shall identify overdue tasks. |
| FR-TASK-11 | Tasks shall be displayed in a structured list view. |

### Business rules

- A task may have only one responsible organiser.
- Tasks may remain unassigned.
- All organisers can view and manage all tasks.
- Private tasks are not supported.
- Completed tasks shall not be classified as overdue.
- An event association is optional.
- General wedding tasks are supported.
- Task assignments do not trigger automated notifications in V1.

### Acceptance criteria

- An organiser can create and assign a task to another team member.
- The task appears in the assigned organiser's My Tasks section.
- Task status updates are reflected in the dashboard.
- Past-due incomplete tasks are identified as overdue.
- Tasks can be filtered by status, priority, event and assignee.

---

## 8.7. Expense Tracker

**Module ID:** EXP

**Objective:** Provide transparent tracking of actual wedding expenses.

### Expense information

| Field | Requirement |
|---|---|
| Expense title | Required |
| Amount | Required |
| Expense category | Required |
| Payment date | Required |
| Paid by | Required |
| Recorded by | Automatically recorded |
| Associated event | Optional |
| Associated vendor | Optional |
| Payment method | Optional |
| Notes | Optional |

### Default expense categories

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

### Supported payment method labels

- Cash
- UPI
- Card
- Bank transfer
- Other

These labels are informational only. The application does not process payments.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-EXP-01 | Organisers shall be able to record actual expenses. |
| FR-EXP-02 | Organisers shall be able to edit and delete expenses. |
| FR-EXP-03 | Organisers shall be able to view all wedding expenses. |
| FR-EXP-04 | Organisers shall be able to use predefined expense categories. |
| FR-EXP-05 | Organisers shall be able to create custom categories. |
| FR-EXP-06 | Organisers shall be able to record who paid an expense. |
| FR-EXP-07 | Organisers shall be able to associate expenses with events. |
| FR-EXP-08 | Organisers shall be able to associate expenses with vendors. |
| FR-EXP-09 | The system shall calculate total wedding expenditure. |
| FR-EXP-10 | The system shall calculate category-wise expenditure. |
| FR-EXP-11 | The system shall calculate event-wise expenditure. |
| FR-EXP-12 | Organisers shall be able to search and filter expenses. |
| FR-EXP-13 | The application shall display basic expense visualisations. |

### Business rules

- Only actual paid expenses are recorded.
- Expense amounts must be positive and valid monetary values.
- Multiple payments to the same vendor are recorded as separate expenses.
- Expenses may be recorded by someone other than the person who paid.
- All organisers have access to all expenses.
- General wedding expenses do not require an associated event.
- INR shall be the supported currency in V1.
- No financial transactions are processed through the platform.
- Separate family budgets and expense settlements are not supported.

### Acceptance criteria

- An organiser can record an expense of ₹25,000.
- The expense appears in the wedding expense list.
- The total wedding expenditure increases by ₹25,000.
- Event and vendor summaries update when associations exist.
- Editing or deleting the expense recalculates relevant totals.
- Expense filters and category-wise calculations return accurate results.

### Excluded functionality

- Budget planning
- Unpaid commitments
- Expense approvals
- Family contributions
- Financial settlements
- Payment gateways
- Instalment management
- Separate family accounts

---

## 8.8. Guest Management

**Module ID:** GST

**Objective:** Maintain a wedding guest list without introducing individual-level guest management.

The application shall manage guests using invitation groups.

An invitation group may represent:

- A single person
- A couple
- A family
- Another group invited together

### Invitation group information

| Field | Requirement |
|---|---|
| Group name | Required |
| Primary contact name | Optional |
| Email address | Optional; required for email invitations |
| Phone number | Optional |
| Invited headcount | Required |
| Family side | Bride, Groom or Both |
| Invited events | Configurable |
| RSVP responses | Event-specific |
| Notes | Optional |
| Added by | Automatically recorded |

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-GST-01 | Organisers shall be able to create invitation groups. |
| FR-GST-02 | Organisers shall be able to edit and delete groups. |
| FR-GST-03 | Organisers shall be able to view all invitation groups. |
| FR-GST-04 | Organisers shall be able to set invited headcounts. |
| FR-GST-05 | Organisers shall be able to categorise groups by family side. |
| FR-GST-06 | Organisers shall be able to invite groups to selected events. |
| FR-GST-07 | Organisers shall be able to view event-specific guest lists. |
| FR-GST-08 | The system shall calculate invited and confirmed attendance counts. |
| FR-GST-09 | Organisers shall be able to track RSVP responses. |
| FR-GST-10 | Organisers shall be able to record RSVP responses manually. |
| FR-GST-11 | Organisers shall be able to search and filter guest groups. |
| FR-GST-12 | Organisers shall be able to import guest groups using CSV files. |
| FR-GST-13 | The system shall validate imported guest records before adding them. |

### Business rules

- No individual family-member profiles shall be created.
- Every invitation group must have an invited headcount of at least one.
- A group may attend multiple wedding events.
- RSVP counts are maintained independently for each invited event.
- The confirmed headcount cannot exceed the group's invited headcount.
- Guests may decline an event without declining the entire wedding.
- Unanswered RSVPs shall remain pending.
- Duplicate or invalid CSV records shall be identified for organiser review.
- Removing a guest group shall invalidate its associated invitation access.

### Example

| Invitation group | Invited people | Haldi | Sangeet | Wedding |
|---|---:|---:|---:|---:|
| Sharma Family | 4 | 2 | 4 | 4 |
| Gupta Family | 5 | Not invited | 3 | 5 |
| Rahul and Priya | 2 | Not invited | 2 | 2 |
| Riya Mehta | 1 | 1 | 1 | 1 |
| Total | 12 | 3 | 10 | 12 |

The application records attendance counts rather than the identities of individual family members.

### Acceptance criteria

- An organiser can add a family of four.
- The family can be associated with selected events.
- Different RSVP counts can be maintained for different events.
- The system rejects an RSVP exceeding four attendees.
- Event headcounts reflect the combined confirmed attendance.
- Valid CSV guest records can be imported successfully.
- Invalid imported records are identified without silently corrupting existing guest information.

---

## 8.9. Digital Invitations and RSVP

**Module ID:** INV

**Objective:** Enable organisers to digitally invite guests and collect attendance confirmations.

### Invitation themes

The initial application shall provide three predefined themes:

- Traditional Royal
- Floral Elegance
- Modern Minimal

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-INV-01 | Organisers shall be able to generate personalised invitations. |
| FR-INV-02 | The application shall provide two or three predefined invitation themes. |
| FR-INV-03 | Organisers shall be able to customise invitation messages. |
| FR-INV-04 | Organisers shall be able to preview invitations. |
| FR-INV-05 | The system shall generate a unique invitation link for each group. |
| FR-INV-06 | Organisers shall be able to send invitations through email. |
| FR-INV-07 | Organisers shall be able to copy invitation links. |
| FR-INV-08 | Organisers shall be able to manually share invitations through WhatsApp. |
| FR-INV-09 | The system shall maintain basic invitation send status. |
| FR-INV-10 | Guests shall be able to access invitations without registering. |
| FR-INV-11 | Guests shall be able to RSVP independently for invited events. |
| FR-INV-12 | Guests shall be able to specify attendance headcounts. |
| FR-INV-13 | Guests shall be able to modify responses before the RSVP deadline. |
| FR-INV-14 | Organisers shall be able to configure an RSVP deadline. |
| FR-INV-15 | Organisers shall be able to manually send reminder emails. |
| FR-INV-16 | Organisers shall be able to revoke or regenerate invitation links. |

### RSVP statuses

- Pending
- Attending
- Not Attending

### Invitation workflow

1. Organiser creates an invitation group.
2. Organiser selects the invited events.
3. Organiser configures invitation content and theme.
4. Application generates a personalised invitation link.
5. Organiser previews the invitation.
6. Organiser sends the invitation via email or manually shares the link.
7. Guest opens the invitation without registering.
8. Guest submits event-specific RSVP responses.
9. Guest and event statistics update automatically.

### Business rules

- Each invitation link is associated with exactly one guest group.
- Guests can view only the events they are invited to.
- RSVP headcounts must respect the invited maximum.
- Declining an event sets its confirmed attendance to zero.
- Guests cannot modify another group's RSVP.
- Organisers can manually modify responses after the guest RSVP deadline.
- Revoked links must immediately stop granting access.
- WhatsApp sharing is manual; the application does not automatically send WhatsApp messages.
- Email send status does not guarantee delivery or that an invitation was opened.
- Automated reminder scheduling is excluded from V1.
- Guests cannot submit or modify RSVPs after the wedding is archived.

### Acceptance criteria

- An organiser can create and email a personalised invitation.
- The recipient can open it without registering.
- The recipient can RSVP independently for multiple events.
- Submitted responses are reflected in the organiser workspace.
- Regenerating an invitation link invalidates the previous link.
- An organiser can manually send an RSVP reminder.
- Invitation links cannot expose unrelated guest groups or wedding records.

---

## 8.10. Wedding Website and Guest Portal

**Module ID:** WEB

**Objective:** Provide guests with a personalised location for wedding information and experiences.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-WEB-01 | Each wedding shall have a dedicated guest-facing website. |
| FR-WEB-02 | The website shall display the couple's names and wedding information. |
| FR-WEB-03 | The website shall display a wedding cover photograph when available. |
| FR-WEB-04 | The website shall display a wedding countdown before the wedding. |
| FR-WEB-05 | The website shall provide a personalised guest-group welcome. |
| FR-WEB-06 | The website shall display invited events only. |
| FR-WEB-07 | Guests shall be able to view schedules and venue information. |
| FR-WEB-08 | Guests shall be able to open venue directions through external map links. |
| FR-WEB-09 | Guests shall be able to access their invitations and RSVP functionality. |
| FR-WEB-10 | The website shall display selected organiser contact details. |
| FR-WEB-11 | Organisers shall be able to select an available website theme. |
| FR-WEB-12 | Organisers shall be able to preview the website. |
| FR-WEB-13 | The website shall provide access to authorised wedding livestreams. |
| FR-WEB-14 | The website shall provide access to approved wedding photographs. |
| FR-WEB-15 | The guest website shall support English and Hindi interface content. |

### Website sections

- Wedding introduction
- Couple's names and cover photograph
- Wedding countdown
- Personalised guest welcome
- Digital invitation
- Invited events
- Venue information and directions
- RSVP
- YouTube livestream
- Wedding gallery
- Selected organiser contact details

### Business rules

- The guest website shall be invitation-only by default.
- Guests must not see internal planning information.
- The website shall not expose the complete wedding guest list.
- Information from associated events shall update automatically.
- The website must remain usable on mobile devices.
- The wedding website and digital invitation shall share existing wedding information rather than requiring duplicate data entry.
- Guests cannot access private events to which they have not been invited.
- Guest portal access can be revoked by an authorised Admin.

### Acceptance criteria

- An invited guest can access the website without creating an account.
- The guest can see only their authorised events and features.
- Event venue changes are reflected on the website.
- Internal expenses, tasks and vendor information remain inaccessible.
- An Admin can disable guest portal access.
- The website functions on desktop and mobile devices.

---

## 8.11. Vendor Management and Discovery

**Module ID:** VEN

**Objective:** Enable organisers to discover nearby wedding service providers and maintain a simple directory of vendors associated with their wedding.

The vendor module shall consist of two sections:

1. My Vendors
2. Discover Vendors

### 8.11.1. My Vendors

A private vendor directory for managing wedding-related service providers.

### Vendor information

| Field | Requirement |
|---|---|
| Vendor name | Required |
| Category | Required |
| Contact person | Optional |
| Phone number | Optional |
| Email address | Optional |
| Address | Optional |
| Website | Optional |
| Associated events | Optional |
| Booking status | Required |
| Notes | Optional |
| Google Places reference | Optional, for discovered vendors |
| Vendor source | Manual or Google Places |
| Associated expenses | Derived from expense tracker |

### Vendor categories

- Wedding venues
- Photographers
- Videographers
- Caterers
- Decorators
- Makeup artists
- Mehendi artists
- Florists
- DJs and entertainment
- Wedding clothing
- Jewellery
- Other service providers

### Booking statuses

- Shortlisted
- Contacted
- Booked
- Cancelled

### Vendor management functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-VEN-01 | Organisers shall be able to add vendors manually. |
| FR-VEN-02 | Organisers shall be able to edit and delete vendors. |
| FR-VEN-03 | Organisers shall be able to view the vendor directory. |
| FR-VEN-04 | Organisers shall be able to categorise vendors. |
| FR-VEN-05 | Organisers shall be able to manage vendor contact information. |
| FR-VEN-06 | Organisers shall be able to update booking statuses. |
| FR-VEN-07 | Organisers shall be able to associate vendors with multiple events. |
| FR-VEN-08 | Organisers shall be able to view associated expenses. |
| FR-VEN-09 | Organisers shall be able to search and filter vendors. |

### 8.11.2. Discover Vendors

The application shall integrate Google Places API to enable organisers to discover nearby wedding service providers.

This feature shall remain lightweight and shall not introduce marketplace functionality.

### Search parameters

| Parameter | Description |
|---|---|
| Location | City, locality or selected wedding location |
| Vendor category | Selected type of wedding service provider |
| Search term | Optional custom search query |

The wedding city or location shall be used as the default search location. Organisers may change it when searching.

### Search results

Depending on data availability and the selected Google Places API fields, each result may contain:

- Business name
- Business category
- Address
- Google rating
- Number of reviews, when available
- Phone number, when available
- Website, when available
- Google Maps link
- Add to My Vendors action

### Vendor discovery functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-VEN-10 | Organisers shall be able to discover vendors using Google Places API. |
| FR-VEN-11 | Organisers shall be able to search vendors by location and category. |
| FR-VEN-12 | The application shall use the wedding location as the default search location. |
| FR-VEN-13 | Organisers shall be able to view available vendor names, addresses, ratings and contact information. |
| FR-VEN-14 | Organisers shall be able to add discovered vendors to their wedding vendor directory. |
| FR-VEN-15 | Organisers shall be able to open vendor locations in Google Maps. |
| FR-VEN-16 | The application shall handle unavailable results, API failures and usage limits gracefully. |

### Vendor discovery workflow

1. Organiser opens Vendor Management.
2. Organiser selects Discover Vendors.
3. Application displays the default wedding location.
4. Organiser selects a vendor category or enters a search term.
5. Organiser initiates the search.
6. Application retrieves relevant Google Places results.
7. Organiser browses available vendor information.
8. Organiser optionally opens the business in Google Maps.
9. Organiser selects Add to My Vendors.
10. Application creates an associated vendor record using permitted data.
11. Organiser adds notes, booking status and event associations as required.

### Business rules

- Both Admins and Managers can manage and discover vendors.
- A vendor may be associated with multiple wedding events.
- Vendors do not have application accounts.
- Booking status is manually maintained.
- Vendor expenditure is derived from the expense tracker.
- Deleting a vendor must not delete historical expenses.
- Vendor discovery does not require access to the organiser's current location.
- Discovered vendors are not automatically added to the wedding.
- Organisers must explicitly choose which vendors to save.
- Duplicate Google Places vendors should not be added unintentionally.
- Saved vendor records may contain organiser-generated notes, booking statuses and event associations.
- Google Places data display, attribution, caching and storage must comply with applicable Google Maps Platform terms.
- Google-provided business information shall only be retained or refreshed as permitted by the relevant terms.
- The manually maintained vendor directory shall remain functional if Google Places becomes unavailable.
- The application does not guarantee the quality, availability or suitability of discovered vendors.
- The platform does not process vendor bookings or payments.

### API usage and operational cost requirements

- Vendor searches shall be performed on demand.
- Unnecessary background API requests shall be avoided.
- Search result counts shall be limited.
- Additional vendor details shall be retrieved only when necessary.
- API usage shall be monitored.
- Appropriate API key restrictions shall be applied.
- Request throttling and application-level usage limits shall be implemented.
- Available provider quotas and billing alerts shall be configured.
- The application shall gracefully handle quota exhaustion and API errors.
- The integration shall aim to remain within available free usage allowances where practical.

Google Places pricing, billing requirements, free usage allowances and API-specific policies shall be verified during technical planning. Zero operational cost or a fixed free-access period is not guaranteed.

### Acceptance criteria

- An organiser can manually add and categorise a photographer.
- The photographer can be associated with multiple wedding events.
- The booking status can be changed to Booked.
- Expenses associated with the photographer appear in vendor details.
- An organiser can search for photographers near the wedding location.
- Relevant Google Places results are displayed when available.
- An organiser can change the search location and vendor category.
- An organiser can save a discovered vendor to My Vendors.
- A saved vendor can be associated with events and expenses.
- An organiser can open a discovered vendor in Google Maps.
- API failures produce a meaningful error state.
- Manual vendor management remains available when the discovery service is unavailable.

### Excluded functionality

- Vendor marketplace
- Vendor registration and login
- Direct vendor bookings
- Vendor availability management
- Vendor payment processing
- Commissions
- Sponsored vendor listings
- Internal vendor reviews
- Vendor messaging
- Advanced vendor recommendation algorithms

---

## 8.12. Wedding Photo Gallery

**Module ID:** GAL

**Objective:** Securely collect, organise and share photographs from the wedding.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-GAL-01 | Each wedding shall have a dedicated photo gallery. |
| FR-GAL-02 | Photographs shall support event-specific categorisation. |
| FR-GAL-03 | Organisers shall be able to upload photographs. |
| FR-GAL-04 | Organisers shall be able to generate a downloadable QR code for guest uploads. |
| FR-GAL-05 | Guests shall be able to open the upload page by scanning the QR code. |
| FR-GAL-06 | Guests shall be able to upload photographs without registration. |
| FR-GAL-07 | Guests shall be able to upload multiple photographs. |
| FR-GAL-08 | Guests shall be able to select an associated event where applicable. |
| FR-GAL-09 | Guest uploads shall require organiser moderation. |
| FR-GAL-10 | Organisers shall be able to approve or reject uploaded photographs. |
| FR-GAL-11 | Authorised guests shall be able to view approved photographs. |
| FR-GAL-12 | Authorised guests shall be able to download individual photographs when enabled. |
| FR-GAL-13 | Organisers shall be able to delete photographs. |
| FR-GAL-14 | Organisers shall be able to enable or disable guest uploads. |
| FR-GAL-15 | Organisers shall be able to configure guest download permissions. |
| FR-GAL-16 | The system shall enforce upload and storage limits. |
| FR-GAL-17 | Organisers shall be able to revoke or regenerate upload links and QR codes. |

### Photograph statuses

- Pending Review
- Approved
- Rejected

### Guest upload workflow

1. An organiser enables guest photo uploads.
2. The application generates an upload link and associated QR code.
3. The QR code is displayed or printed at the wedding venue.
4. A guest scans the QR code using a mobile device.
5. The guest selects and uploads photographs.
6. Photographs enter the moderation queue.
7. An organiser approves or rejects the photographs.
8. Approved photographs become visible in the authorised gallery.

### Gallery permission matrix

| Access type | Upload | View gallery | Moderate | Download |
|---|---|---|---|---|
| Admin | Yes | Yes | Yes | Yes |
| Manager | Yes | Yes | Yes | Yes |
| Invitation-link guest | If enabled | Authorised photos | No | If enabled |
| QR-only visitor | If enabled | No | No | No |
| General public | No | No | No | No |

### Business rules

- QR links grant upload access, not gallery-viewing access.
- Guest photographs must be approved before becoming visible.
- Organiser-uploaded photographs may be published directly.
- Photographs associated with private events are visible only to guests invited to those events.
- The application supports photographs only, not uploaded videos.
- Invalid or unsupported files shall be rejected.
- The application shall enforce file-size, upload-frequency and storage limits.
- Images should be optimised where appropriate to reduce storage and bandwidth consumption.
- Disabling downloads restricts the application's download functionality but cannot prevent screenshots or all forms of copying.
- Archiving a wedding disables new uploads.
- Revoking an upload link invalidates the associated QR code.

### Acceptance criteria

- A guest can scan a generated QR code and upload a valid photograph from a mobile device.
- The uploaded photograph does not appear immediately in the guest gallery.
- An organiser can approve the photograph.
- An authorised guest can view the approved photograph.
- An organiser can reject or delete an inappropriate photograph.
- QR-only visitors cannot browse the wedding gallery.
- Disabling uploads prevents further guest submissions.
- Storage-limit violations produce meaningful error messages.
- Gallery download restrictions are applied correctly.

---

## 8.13. Wedding Livestream

**Module ID:** LIVE

**Objective:** Allow invited guests to watch wedding events through a simple embedded YouTube livestream.

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-LIVE-01 | Organisers shall be able to associate a YouTube livestream URL with an event. |
| FR-LIVE-02 | Organisers shall be able to edit or remove the URL. |
| FR-LIVE-03 | The application shall embed the YouTube player within the guest portal. |
| FR-LIVE-04 | The livestream shall be displayed with its associated event information. |
| FR-LIVE-05 | Organisers shall be able to enable or disable guest visibility. |
| FR-LIVE-06 | Only guests authorised for the associated event shall access its embedded player. |
| FR-LIVE-07 | Guests shall be able to open the video directly on YouTube when embedding is unavailable. |

### Business rules

- The organiser is responsible for creating and managing the actual YouTube livestream.
- Plan My Marriage does not broadcast or store livestream video.
- Only valid supported YouTube URLs shall be accepted.
- No YouTube account integration is required.
- No separate streaming dashboard is required.
- No real-time stream-status detection is required.
- The application shall not claim that a stream is currently live without verification.
- Access restrictions apply to the Plan My Marriage guest portal.
- External YouTube links may still be shared independently.
- YouTube videos must permit embedding for the embedded player to function.

### Acceptance criteria

- An organiser can add a valid YouTube livestream URL to an event.
- An authorised guest can watch an embeddable stream inside the wedding website.
- A guest not invited to the event cannot access its embedded player through the platform.
- Removing or disabling the URL removes the player from the guest experience.
- Unavailable or non-embeddable streams provide an appropriate fallback.

### Excluded functionality

- Native livestream broadcasting
- Video processing
- Video storage
- YouTube account authentication
- Streaming analytics
- Livestream chat integration
- Automated stream-status detection

---

## 8.14. Language and Localisation

**Module ID:** LANG

**Objective:** Support English-speaking and Hindi-speaking organisers and guests.

### Supported languages

- English
- Hindi

### Functional requirements

| Requirement ID | Requirement |
|---|---|
| FR-LANG-01 | The application shall provide an English interface. |
| FR-LANG-02 | The application shall provide a Hindi interface. |
| FR-LANG-03 | Users shall be able to switch between supported languages. |
| FR-LANG-04 | The application shall remember language preferences. |
| FR-LANG-05 | Guest-facing pages shall support both languages. |
| FR-LANG-06 | Predefined invitation content shall support both languages. |
| FR-LANG-07 | Currency shall use Indian formatting. |
| FR-LANG-08 | Dates and times shall use appropriate localised formatting. |

### Business rules

- User-generated content remains in its original language.
- Automatic translation is not supported.
- Names, descriptions and notes shall support Unicode characters.
- External vendor information may remain in the language provided by Google Places.
- Additional regional languages are outside V1.

### Acceptance criteria

- Organisers can switch between English and Hindi.
- Guest-facing pages support both languages.
- Language switching does not modify saved wedding information.
- Hindi text is displayed without rendering or layout issues.
- Supported currency and date formatting is consistent across the application.

---

# 9. Cross-Module Requirements

The application's modules shall work together as a unified system.

| ID | Trigger | Expected result |
|---|---|---|
| INT-01 | Expense created or updated | Dashboard expense totals recalculate |
| INT-02 | Expense associated with vendor | Vendor expense summary updates |
| INT-03 | Expense associated with event | Event expense summary updates |
| INT-04 | Task status modified | Dashboard task statistics update |
| INT-05 | Task assigned | Task appears in assignee's My Tasks |
| INT-06 | Guest RSVP submitted | Event attendance statistics update |
| INT-07 | Event information modified | Relevant guest portal content updates |
| INT-08 | Guest removed from event | Access to that event is revoked |
| INT-09 | Organiser removed | Workspace access is revoked |
| INT-10 | Photograph approved | Photograph becomes visible to authorised guests |
| INT-11 | Livestream URL added | Player becomes available when visibility is enabled |
| INT-12 | Wedding archived | Ordinary write operations are disabled |
| INT-13 | Wedding reopened | Permitted write operations become available |
| INT-14 | Invitation link revoked | Associated guest access is invalidated |
| INT-15 | Discovered vendor saved | Vendor becomes available in My Vendors |
| INT-16 | Vendor associated with event | Vendor appears in the corresponding event details |
| INT-17 | Wedding location updated | Default vendor discovery location reflects the updated wedding location |

Updates shall be reflected when the relevant data is retrieved.

Real-time WebSocket-based synchronisation is not a V1 requirement.

---

# 10. Core Business Rules

| ID | Business rule |
|---|---|
| BR-01 | One wedding can have multiple organisers. |
| BR-02 | One organiser can belong to only one wedding. |
| BR-03 | A wedding can have a maximum of two Admins. |
| BR-04 | A wedding must always retain at least one Admin. |
| BR-05 | Admins and Managers share access to planning information. |
| BR-06 | Guests do not require accounts. |
| BR-07 | Guest management operates at invitation-group level. |
| BR-08 | RSVP attendance cannot exceed the invited headcount. |
| BR-09 | Tasks can have a maximum of one assigned organiser. |
| BR-10 | Expenses represent actual paid transactions only. |
| BR-11 | Event associations are optional for tasks and expenses. |
| BR-12 | Guest-uploaded photographs require moderation. |
| BR-13 | QR upload links do not grant gallery access. |
| BR-14 | Livestreams use externally hosted YouTube videos. |
| BR-15 | Wedding archiving is performed manually by an Admin. |
| BR-16 | Archived wedding records are read-only. |
| BR-17 | Admins can reopen archived weddings. |
| BR-18 | Guest access may remain available after archiving. |
| BR-19 | Wedding data must remain isolated from other weddings. |
| BR-20 | Removing relationships must not silently destroy important historical records. |
| BR-21 | Vendor discovery is restricted to authenticated wedding organisers. |
| BR-22 | Discovered vendors must be explicitly saved by an organiser. |
| BR-23 | Manual vendor management must not depend on Google Places availability. |
| BR-24 | External vendor data must be handled according to applicable provider terms. |
| BR-25 | The application shall not facilitate actual vendor bookings or payments. |

Archiving does not prevent essential privacy operations such as revoking guest access, removing exposed content or deleting a wedding.

---

# 11. Non-Functional Requirements

## 11.1. Security

| ID | Requirement |
|---|---|
| NFR-SEC-01 | All authenticated and sensitive communication shall use HTTPS. |
| NFR-SEC-02 | User credentials shall be securely handled and stored. |
| NFR-SEC-03 | Role-based authorisation shall be enforced for protected operations. |
| NFR-SEC-04 | Wedding data shall be completely isolated between workspaces. |
| NFR-SEC-05 | Guest and upload links shall be securely generated and revocable. |
| NFR-SEC-06 | Protected resources shall enforce server-side access checks. |
| NFR-SEC-07 | Inputs and uploaded files shall be validated. |
| NFR-SEC-08 | Authentication, email and upload endpoints shall have abuse-prevention controls. |
| NFR-SEC-09 | Wedding media shall not be publicly accessible by default. |
| NFR-SEC-10 | Sensitive credentials shall not be exposed to client applications. |
| NFR-SEC-11 | External API credentials shall be appropriately protected and restricted. |
| NFR-SEC-12 | Vendor discovery requests shall be subject to access controls and usage limits. |

## 11.2. Performance

Initial performance targets:

- Common pages should become usable within three seconds under typical broadband conditions.
- Ordinary non-media operations should respond within approximately one second under normal expected load.
- Guest lists should support weddings with at least 500 invited people.
- Large lists and galleries should use pagination or incremental loading.
- Images should be optimised to reduce unnecessary bandwidth.
- Photo uploads should display progress and meaningful completion states.
- Vendor discovery should provide appropriate loading states while retrieving external results.
- External API delays should not prevent unrelated application modules from functioning.

These are proposed measurable targets and shall be refined during technical planning and performance testing.

## 11.3. Usability

- Simple and consistent navigation.
- Minimal steps for frequently performed operations.
- Clear labels understandable by non-technical users.
- Meaningful success, error, loading and empty states.
- Confirmation for destructive operations.
- Consistent form validation.
- Accessible typography and adequate colour contrast.
- Keyboard-accessible essential controls.
- No mandatory guest account creation.
- Simple location and category-based vendor discovery.

## 11.4. Responsiveness

The organiser application shall be desktop-first and responsive across desktop, tablet and mobile screen sizes.

The guest website and QR upload experience shall prioritise mobile usability because guests are expected to primarily access these features through smartphones.

Proposed test viewport widths:

- 360px
- 768px
- 1024px
- 1440px

## 11.5. Reliability and Data Integrity

- Failed operations must not silently corrupt existing records.
- Wedding totals must accurately reflect underlying records.
- Concurrent organiser updates must be handled consistently.
- Invalid relationships between wedding records must be prevented.
- Upload failures must not create publicly visible incomplete photographs.
- Email failures must be communicated without falsely reporting successful delivery.
- Destructive operations must preserve data integrity.
- External service failures must not prevent access to unrelated application functionality.
- Vendor discovery failures must not corrupt previously saved vendor records.

## 11.6. Maintainability

- The product shall be organised into maintainable functional modules.
- Shared functionality shall be reusable.
- Development documentation shall be maintained.
- Critical workflows shall have automated tests.
- Development and production environments shall be separated.
- Configuration shall be manageable without exposing sensitive information.
- External integrations shall be sufficiently isolated to simplify maintenance.

## 11.7. Privacy

- Guests shall see only information authorised for their invitation.
- Personal contact information shall not be publicly exposed by default.
- Wedding photographs shall require appropriate access controls.
- Upload pages shall communicate the purpose and visibility of submitted photographs.
- Organisers shall be able to remove photographs and revoke access.
- Users shall be informed that guest links can be forwarded.
- Appropriate privacy and data-deletion information shall be available before public deployment.
- Vendor discovery shall not require access to the user's precise device location.

## 11.8. Operational Cost

- External services shall be limited to essential functionality.
- Media storage and upload usage shall have configurable limits.
- Livestreams shall be hosted externally on YouTube.
- Email operations shall have abuse-prevention limits.
- Google Places searches shall be initiated on demand.
- Google Places usage shall be monitored and restricted according to configured limits.
- Available free usage allowances should be utilised where practical.
- No paid AI services shall be required.
- Costly integrations shall be deferred unless necessary.
- Unexpected external service charges shall be minimised through monitoring and application-level controls.

## 11.9. External Service Compliance

- Google Places data shall be displayed and handled in accordance with applicable Google Maps Platform terms.
- Required Google attribution shall be displayed.
- External service data shall not be retained beyond permitted conditions.
- YouTube embedding shall comply with applicable platform requirements.
- Email communication shall respect the applicable provider's usage policies.

---

# 12. Primary User Journeys

## 12.1. Create a Wedding

1. Register.
2. Verify email.
3. Create wedding.
4. Enter wedding details.
5. Access dashboard.
6. Create wedding events.
7. Invite organisers.

## 12.2. Join an Existing Wedding

1. Receive organiser invitation.
2. Open invitation link.
3. Register or sign in.
4. Accept invitation.
5. Access shared wedding workspace.

## 12.3. Plan a Wedding Event

1. Create event.
2. Enter schedule and venue.
3. Assign event coordinator.
4. Create associated tasks.
5. Add vendors.
6. Associate guest groups.
7. Track event progress.

## 12.4. Manage a Task

1. Open task planner.
2. Create task.
3. Set priority and deadline.
4. Assign responsible organiser.
5. Associate event if applicable.
6. Update task status.
7. View updated dashboard statistics.

## 12.5. Record an Expense

1. Open expense tracker.
2. Add expense.
3. Enter amount and payer.
4. Select category.
5. Associate event or vendor if applicable.
6. Save expense.
7. View updated expense summaries.

## 12.6. Discover and Manage a Vendor

1. Open Vendor Management.
2. Select Discover Vendors.
3. Select location and category.
4. Initiate Google Places search.
5. Review available results.
6. Select a suitable vendor.
7. Add vendor to My Vendors.
8. Configure booking status.
9. Associate wedding events.
10. Record related expenses when payments are made.

## 12.7. Invite Guests

1. Create invitation group.
2. Enter invited headcount.
3. Select invited events.
4. Generate invitation.
5. Preview invitation.
6. Send email or manually share link.

## 12.8. Guest RSVP

1. Open invitation link.
2. View invited events.
3. Select attendance response.
4. Enter confirmed headcounts.
5. Submit RSVP.
6. Receive confirmation.

## 12.9. Guest Photo Upload

1. Scan wedding QR code.
2. Open upload page.
3. Select photographs.
4. Select event where applicable.
5. Upload photographs.
6. Receive submission confirmation.
7. Await organiser moderation.

## 12.10. Watch Wedding Livestream

1. Open personalised wedding website.
2. Select authorised event.
3. Open livestream section.
4. Watch embedded YouTube player.

## 12.11. Archive Wedding

1. Complete wedding celebrations.
2. Record final expenses.
3. Complete remaining tasks.
4. Moderate remaining photographs.
5. Admin archives wedding.
6. Workspace becomes read-only.
7. Authorised guests retain read-only access unless disabled.

---

# 13. External Integrations

## 13.1. Email Service

**Purpose**

Support essential transactional and manually initiated email communication.

**Supported use cases**

- Email verification
- Password reset
- Organiser invitations
- Wedding invitations
- Manually initiated RSVP reminders

Automated notifications and reminder schedules are deferred to V2.

The email service provider will be selected during technical planning.

## 13.2. Google Places API

**Purpose**

Enable simple location-based vendor discovery.

**Supported use cases**

- Search wedding service providers by location and category.
- Retrieve permitted business information.
- Provide access to Google Maps.
- Save discovered vendors to the wedding vendor directory.

**Constraints**

- On-demand searches only.
- Limited result counts.
- No continuous location tracking.
- No vendor marketplace functionality.
- No automated vendor bookings.
- No guarantee of free or unlimited API usage.
- Compliance with applicable data retention and attribution requirements.

The exact API endpoints, fields, request costs, quotas and integration design shall be determined during technical planning.

## 13.3. YouTube

**Purpose**

Display externally hosted wedding livestreams within the guest portal.

**Supported use cases**

- Embed a YouTube livestream.
- Provide a direct YouTube fallback.

**Constraints**

- No native broadcasting infrastructure.
- No YouTube account integration.
- No streaming analytics.
- No real-time stream-status detection.
- External video visibility depends on the organiser's YouTube configuration.

## 13.4. Media Storage Service

**Purpose**

Securely store wedding photographs and other supported image assets.

**Supported use cases**

- Wedding cover photographs
- Event cover photographs
- Organiser-uploaded wedding photographs
- Guest-uploaded wedding photographs

The storage provider, compression approach, upload limits and retention policy shall be determined during technical planning.

---

# 14. V1 Implementation Plan

V1 shall be implemented incrementally through six development phases.

These phases represent implementation milestones, not separate product releases.

Each phase must include implementation, testing, integration and review before being considered complete.

## Phase 1 — Application Foundation

### Objective

Establish the secure foundation of the application and its wedding-centric workspace structure.

### Modules

- Authentication and onboarding
- Wedding setup
- Wedding team management
- Role-based access
- Application navigation
- Localisation foundation
- Initial security controls

### Deliverables

- User registration and authentication
- Wedding creation
- Organiser invitations
- Admin and Manager permissions
- Shared wedding workspace
- Initial responsive application layout

### Exit criteria

A couple can create a wedding, invite family members and securely access a shared workspace with correct role restrictions.

---

## Phase 2 — Core Wedding Planning

### Objective

Build the central collaborative wedding planning experience.

### Modules

- Event management
- Task planner
- Expense tracker
- Vendor management
- Vendor discovery using Google Places
- Dashboard

### Deliverables

- Custom wedding events
- Task creation and assignment
- Expense recording and categorisation
- Vendor directory
- Vendor booking status management
- Location and category-based Google Places vendor search
- Add discovered vendors to My Vendors
- Google Maps links
- Vendor discovery usage controls
- Cross-module associations
- Automatically calculated dashboard statistics

### Exit criteria

Organisers can create events, assign responsibilities, record expenses, discover nearby vendors, manage wedding service providers and view automatically calculated wedding statistics.

Manual vendor management must remain functional during external API failures.

Dashboard elements dependent on guest data shall be completed during Phase 3.

---

## Phase 3 — Guest Management and Invitations

### Objective

Connect the organiser workspace with invited guests.

### Modules

- Invitation-group management
- Event-level guest assignment
- CSV guest import
- Digital invitation themes
- Email invitations
- Manual WhatsApp sharing
- RSVP collection
- Manual reminder emails

### Deliverables

- Family-level guest management
- Event-specific guest lists
- Personalised invitation links
- Invitation previews
- Email sending functionality
- Manual sharing functionality
- RSVP headcount validation
- Guest and event attendance statistics
- Initial account-free invitation and RSVP pages

### Exit criteria

Organisers can invite families to selected events and collect accurate event-level attendance responses without requiring guest accounts.

---

## Phase 4 — Wedding Website and Guest Experience

### Objective

Build the complete personalised guest-facing wedding website.

### Modules

- Wedding website
- Guest access controls
- Event schedules
- Venue information
- Invitation and RSVP integration
- English and Hindi guest interface

### Deliverables

- Responsive guest website
- Personalised guest welcome
- Wedding countdown
- Invited event information
- Venue directions
- Invitation and RSVP integration
- Guest portal access restrictions
- Website previews

### Exit criteria

Guests can securely access a mobile-friendly personalised wedding website containing relevant events and RSVP functionality.

---

## Phase 5 — Wedding Gallery and Livestream

### Objective

Extend the product into the wedding celebration and memories experience.

### Modules

- Photograph storage
- Event-specific galleries
- QR code generation
- Account-free photo uploads
- Photo moderation
- Gallery viewing and downloads
- YouTube livestream embedding
- Media security and limits

### Deliverables

- Wedding photo gallery
- Organiser photo uploads
- Downloadable QR upload code
- Guest upload page
- Moderation queue
- Approved photograph gallery
- Configurable download permissions
- Upload and storage restrictions
- Embedded YouTube event livestreams

### Exit criteria

Guests can upload photographs through QR codes, view authorised approved photographs and watch embedded YouTube streams.

---

## Phase 6 — Product Completion and Deployment

### Objective

Integrate, test, secure and publicly deploy the complete V1 application.

### Activities

- Wedding archiving and reopening
- Complete English and Hindi localisation
- Responsive design verification
- End-to-end integration testing
- Security testing
- Performance testing
- Accessibility review
- External integration testing
- API usage and cost-limit verification
- Production deployment
- Project documentation
- User feedback and defect resolution

### Exit criteria

The entire V1 product is integrated, tested, publicly deployed and suitable for real-world wedding planning.

---

# 15. V2 and Future Scope

The following features are explicitly excluded from V1 but may be implemented in future releases.

| Module | Future functionality |
|---|---|
| Notifications | In-app notification centre |
| Notifications | Automated task assignment notifications |
| Notifications | Automated task deadline reminders |
| Notifications | Automated RSVP reminders |
| Notifications | Event change announcements |
| Notifications | Notification preferences |
| Activity history | Record important organiser actions |
| Activity history | Wedding activity feed |
| Activity history | Dedicated activity history page |
| Activity history | Filterable activity logs |
| Vendors | Contract and quotation attachments |
| Tasks | Kanban board |
| Tasks | Wedding checklist templates |
| Tasks | Subtasks and comments |
| Tasks | Task attachments |
| Events | Calendar view |
| Events | Event duplication |
| Events | Detailed wedding-day itinerary |
| Expenses | Receipt uploads |
| Expenses | CSV exports |
| Guests | CSV exports |
| Guests | Advanced bulk editing and event assignment |
| Invitations | Downloadable image or PDF invitations |
| Invitations | Direct WhatsApp messaging integration |
| Authentication | Google sign-in |
| Website | Additional themes and wedding story section |
| Localisation | Additional regional languages |

Basic record attribution, such as the creator of an expense or task, remains part of V1.

A dedicated activity log, change history or user-facing notification system does not form part of V1.

Essential transactional emails and manually initiated reminder emails remain part of V1.

---

# 16. Explicitly Out of Scope

The following features are not currently part of the product vision.

| Area | Excluded functionality |
|---|---|
| Professional users | Professional wedding planner accounts |
| Vendors | Vendor accounts and marketplace functionality |
| Vendor transactions | Direct bookings, payments and commissions |
| Workspaces | Multiple simultaneous wedding workspaces per user |
| Family collaboration | Separate family workspaces |
| Permissions | Custom roles and granular permissions |
| Privacy within organisers | Private tasks and expenses |
| Finance | Budgeting and financial planning |
| Finance | Actual payments and financial settlements |
| Finance | Expense approvals and contribution splitting |
| Guests | Individual guest profiles |
| Hospitality | Accommodation management |
| Hospitality | Transportation management |
| Venues | Seating arrangements |
| Catering | Meal preference management |
| Communication | Internal chat and social networking |
| AI | AI-powered recommendations and assistants |
| Platforms | Native Android and iOS applications |
| Website | Full drag-and-drop website builder |
| Invitations | Full drag-and-drop invitation designer |
| Livestream | Native livestream broadcasting |
| Media | Guest video uploads |
| Media | Facial recognition and automatic photo tagging |
| Business | Premium plans, subscriptions and advertisements |
| Project management | Gantt charts, task dependencies and approval workflows |

---

# 17. Product Success Criteria

V1 shall be considered functionally successful when the following criteria are satisfied.

| Area | Success criterion |
|---|---|
| Collaboration | Multiple family members can successfully manage one wedding |
| Permissions | Admin and Manager restrictions are correctly enforced |
| Events | Multiple custom events can be created and managed |
| Tasks | Responsibilities can be assigned and tracked |
| Expenses | Actual expenditure is accurately recorded and calculated |
| Vendor management | Organisers can maintain a shared vendor directory |
| Vendor discovery | Organisers can discover and save nearby vendors using Google Places |
| Guests | Family-level guest lists and event headcounts work correctly |
| Invitations | Personalised digital invitations can be shared |
| RSVP | Guests can respond without creating accounts |
| Website | Guests can access relevant wedding information |
| Gallery | Guests can securely upload and view approved photographs |
| Livestream | YouTube streams can be embedded within authorised event pages |
| Localisation | English and Hindi interfaces function correctly |
| Privacy | Unauthorised users cannot access protected wedding information |
| Lifecycle | Weddings can be archived and reopened |
| Reliability | External service failures are handled gracefully |
| Cost management | External services operate within configured application-level limits |
| Deployment | The complete application is publicly accessible and operational |

For portfolio validation, the product should demonstrate at least one complete realistic wedding scenario covering the journey from wedding creation to post-wedding archiving.

The demonstration should include:

- Multiple wedding organisers
- Multiple wedding events
- Assigned and completed tasks
- Recorded wedding expenses
- Manual and discovered vendors
- Family-level guest invitations
- Event-specific RSVP responses
- Guest photo uploads and moderation
- Embedded YouTube livestream
- Wedding archiving

---

# 18. Release Acceptance Requirements

Before V1 is publicly released:

- All mandatory V1 functional requirements must be implemented.
- All critical user journeys must pass end-to-end testing.
- No unresolved critical security vulnerabilities shall remain.
- Cross-wedding access isolation must be verified.
- Role and permission tests must pass.
- Expense calculations must be verified.
- Google Places vendor discovery must be tested.
- External API credentials and usage controls must be verified.
- Vendor discovery failure handling must be tested.
- Google Places data usage and attribution requirements must be verified.
- RSVP attendance limits must be verified.
- Guest link revocation must work correctly.
- Photo moderation and upload restrictions must work correctly.
- The application must function on supported desktop and mobile screen sizes.
- English and Hindi interface content must be reviewed.
- Production configuration must be secure.
- Privacy information must be available.
- Data deletion and archiving workflows must be tested.
- External service configuration must be documented.
- Project documentation must be completed.

---

# 19. Risks and Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Excessive feature scope | Delayed completion | Strict V1 scope and phased implementation |
| Solo development workload | Increased development effort | Modular implementation and clear acceptance criteria |
| Media storage costs | Increased operational expenses | Compression, quotas and photograph-only uploads |
| QR upload misuse | Unwanted or excessive uploads | Moderation, rate limits and revocable links |
| Guest link forwarding | Unintended access | Restricted access and link regeneration |
| Email delivery issues | Invitations may not reach guests | Manual sharing alternatives and accurate send status |
| Google Places API charges | Unexpected operational expenses | On-demand searches, request limits, quotas and billing monitoring |
| Google Places API failure | Vendor discovery unavailable | Graceful error handling and independent manual vendor directory |
| API credential misuse | Security issues and unexpected costs | Credential protection and API restrictions |
| External data usage restrictions | Compliance issues | Verify and follow applicable provider policies |
| Outdated vendor information | Incorrect contact or location details | Display external source and retrieve current details when appropriate |
| YouTube embedding restrictions | Livestream unavailable in portal | Direct YouTube fallback |
| Incorrect permission handling | Wedding data exposure | Server-side access enforcement and security testing |
| Concurrent organiser updates | Conflicting changes | Consistent update handling and validation |
| Translation inconsistencies | Reduced usability | Shared translation resources and manual review |
| Long-term archived data costs | Growing storage requirements | Define a sustainable storage and retention policy |

---

# 20. Decisions Deferred to Later SDLC Stages

The following decisions do not prevent approval of this PRD but shall be resolved before implementation of their respective modules.

## 20.1. Technical decisions

- Final technology stack and architecture.
- Database design and entity relationships.
- API design and endpoint contracts.
- Authentication implementation approach.
- Email service provider.
- Media storage provider.
- Hosting and deployment strategy.
- Development and production environment configuration.
- Concurrent usage and load-testing targets.

The preferred technology stack is MERN, but the technical architecture is not yet finalised.

## 20.2. Google Places integration decisions

- Google Places API endpoint selection.
- Search request structure.
- Required business information fields.
- Search result limits.
- External API pricing and billing requirements.
- Available free usage allowances.
- API usage quotas and application-level cost controls.
- API key protection and restrictions.
- Permitted data storage and caching strategy.
- Required Google attribution.
- Vendor information refresh behaviour.

## 20.3. Product configuration decisions

- Maximum photograph size.
- Supported image file formats.
- Maximum wedding storage quota.
- Guest upload frequency limits.
- Long-term wedding data retention policy.
- Invitation link expiry policies.
- Organiser invitation expiry policies.
- QR upload link expiry policies.
- Treatment of account reuse after leaving or deleting a wedding.
- Detailed deletion and recovery policies.
- Whether refunds or reversals require a dedicated expense-tracking operation.

## 20.4. Design decisions

- Final application navigation.
- Detailed page and screen structure.
- Complete user flows.
- Final invitation themes.
- Wedding website visual design.
- Design system.
- Typography and colour palette.
- Responsive layout patterns.
- Empty, error and loading state designs.

---

# 21. Software Development Life Cycle

The project shall follow a structured Software Development Life Cycle.

| Stage | Status |
|---|---|
| Product ideation | Completed |
| Product discovery | Completed |
| Feature scope finalisation | Approved |
| Product Requirements Document v1.1 | Approved |
| Information architecture | Upcoming |
| Application sitemap | Upcoming |
| Screen inventory | Upcoming |
| User journeys and detailed user flows | Upcoming |
| UI/UX design and wireframes | Upcoming |
| Technical Requirements Document (TRD) | Upcoming |
| System architecture | Upcoming |
| Database schema and entity relationships | Upcoming |
| API specifications | Upcoming |
| Development planning and backlog | Upcoming |
| Incremental implementation | Upcoming |
| Testing and quality assurance | Upcoming |
| Production deployment | Upcoming |
| Product validation and maintenance | Upcoming |

Each stage shall build upon the outputs of the preceding stages.

---

# 22. Final V1 Feature Summary

| Module | V1 Status |
|---|---|
| Authentication and onboarding | Included |
| Wedding setup and settings | Included |
| Wedding team management | Included |
| Admin and Manager roles | Included |
| Wedding dashboard | Included |
| Event management | Included |
| Task planner | Included |
| Expense tracker | Included |
| Guest management | Included |
| CSV guest import | Included |
| Digital invitations | Included |
| Email invitations | Included |
| Manual WhatsApp sharing | Included |
| Manual RSVP reminders | Included |
| Event-level RSVP | Included |
| Wedding website | Included |
| Vendor management | Included |
| Google Places vendor discovery | Included |
| Wedding photo gallery | Included |
| QR-based guest photo uploads | Included |
| Photo moderation | Included |
| YouTube livestream embedding | Included |
| English and Hindi localisation | Included |
| Wedding archiving | Included |
| Responsive web interface | Included |
| Security and privacy controls | Included |
| Notification centre | Deferred to V2 |
| Automated notifications | Deferred to V2 |
| Activity history and logs | Deferred to V2 |

---

# 23. Document Approval and Change Management

**Document:** Plan My Marriage — Product Requirements Document

**Version:** 1.1

**Status:** Approved

**Release:** V1

This document establishes the approved product requirements baseline for Plan My Marriage.

It supersedes PRD v1.0 and incorporates the subsequent amendment introducing Google Places vendor discovery into V1.

All subsequent information architecture, UI/UX design, technical planning, development and testing activities shall align with the requirements defined in this document.

Any additional features or significant changes to the approved requirements should be explicitly reviewed before being incorporated into V1 to prevent uncontrolled scope expansion.

The project shall remain focused on delivering a simple, collaborative, secure and production-quality wedding management application through incremental development.

---

**END OF DOCUMENT**

**Plan My Marriage — Product Requirements Document v1.1**
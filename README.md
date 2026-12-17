# Plan My Marriage

**One wedding. One plan.**

A planned workspace for couples and their families to coordinate wedding events, responsibilities, expenses and guest participation.

## Status

The foundation includes shared UI components, Indian currency and date formatting, and automated tests. V1 is English-only. The public landing page at `/` uses illustrative wedding data. Sign-in, registration, legal and contact actions show availability notices until their destinations are ready. Organiser and guest workflows are pending.

## Local development

Use Node.js 22.x and npm. With nvm installed, run `nvm use` from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The landing page, production build and unit tests work without database credentials. Next.js downloads Geist during initial compilation, so allow network access. Future local secrets belong in ignored `.env.local`. Document variable names in `.env.example` without values.

## Local MongoDB Atlas setup

Use a development cluster or database with a database-specific user and allow your current IP address in Atlas. Keep credentials out of Git, chat and logs.

1. If `.env.local` does not exist, copy `.env.example` to `.env.local` at the project root.
2. In Atlas, open **Connect → Drivers → Node.js**. Set `MONGODB_URI` to the driver URI with your database user's credentials. Percent-encode special characters in the username and password. Leave the database path empty and preserve the Atlas query options.
3. Set `MONGODB_DB_NAME` to the development database name, for example `plan_my_marriage_dev`. Use 1–63 ASCII letters, digits, underscores or hyphens.
4. Restart the development server after changing either setting.

Example format (placeholders only)

```dotenv
MONGODB_URI=mongodb+srv://<user>:<encoded-password>@<cluster-host>/?retryWrites=true&w=majority
MONGODB_DB_NAME=plan_my_marriage_dev
```

Server-side database operations should await `connectDatabase()` from `@/infrastructure/database/connection`. The first call validates the environment and opens a connection. Concurrent calls share that attempt. The default pool allows up to five connections per server per runtime instance. Do not disconnect after each request.

The landing page does not call MongoDB. The connection unit tests mock Mongoose. Run the separate integration suite to verify live Atlas access.

## Database integration tests

1. Create a dedicated [Atlas database user](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/) such as `pmm_test_app` with a unique password. Assign only the `readWrite` role on `plan_my_marriage_test`. Use a non-production cluster and allow your current IP address.
2. Set `MONGODB_TEST_URI` in the ignored root file `.env.test.local`. Use the Atlas `mongodb+srv://` driver URI with percent-encoded credentials and an empty database path ending in `/` before any query options. The suite selects the database itself.
3. Run `npm run test:integration`. This command requires the test URI and never falls back to `MONGODB_URI`. Ordinary unit, coverage and browser tests do not run this suite.

Before writing, the suite verifies connection reuse, the selected database and the authenticated user's roles. It exercises CRUD, transaction commit and rollback with synthetic records in a unique `integration_<uuid>` collection. Teardown drops only that collection and verifies removal. If the process is killed, check for a leftover test collection before rerunning.

## API conventions

Follow [API design](docs/04-api-design.md) sections 7–11, 41–42 and 49. The shared helpers do not register routes or connect to MongoDB.

- Wrap each Route Handler in `handleApiRequest`. Use `parseJsonBody`, `parseParams`, `parseResourceId` and `parseQuery` from `src/shared/api/request.ts`. Pass explicit Zod object schemas, omit server-controlled fields and use strict objects for nested input. Apply permissions and cross-record rules in services.
- JSON requests default to a 1 MiB limit, configurable per endpoint. Malformed JSON returns `INVALID_JSON` (400), oversized bodies return `PAYLOAD_TOO_LARGE` (413) and other content types return `UNSUPPORTED_MEDIA_TYPE` (415). Schema failures return 422.
- For lists, use `paginationSchema().safeExtend(...)` to add permitted filters and the shape of `sortingSchema([...])`. Page and limit default to 1 and 25, with a maximum limit of 100. Repeated keys are rejected. The shared search schema accepts 1–100 characters after trimming. Build queries from validated fields, escape literal searches and add an ID tie-breaker for stable ordering.
- Use `successResponse`, `paginatedResponse` or `messageResponse` with explicitly selected public fields. Never pass raw database documents. Responses default to private, no-store.
- Throw `AppError` with a catalogue code for known failures. Use only public text for Zod messages and field details. Never interpolate submitted values or upstream exceptions. A positive integer `retryAfterSeconds` on a 429 response sets both the JSON field and Retry-After header.

## Commands

| npm run      | Purpose                                      |
| ------------ | -------------------------------------------- |
| dev          | Start development                            |
| build        | Build for production                         |
| start        | Serve a completed build                      |
| lint         | Check ESLint rules                           |
| lint:fix     | Apply available ESLint fixes                 |
| typecheck    | Generate route types and check TypeScript    |
| format       | Format project files excluding approved docs |
| format:check | Check formatting                             |

## Shared UI

- Import individual controls from `@/components/ui` and the Stitch wordmark or compact mark from `@/components/brand/logo`. Use the theme in `src/app/globals.css` and `cn` from `@/shared/styles/cn` for class overrides.
- Buttons default to `type="button"`. Set `type="submit"` for forms and `loading` during submission. For navigation, apply `buttonVariants` to a Next.js Link.
- Associate Label and Input with matching htmlFor and id. Connect field errors with aria-invalid and aria-describedby. Use a labelled Spinner for standalone loading states.
- Use Lucide outline icons, typically 16px inline and 20px for controls. Hide decorative icons from assistive technology and name icon-only controls.
- The Chromium component test renders static markup against the production stylesheet and saves mobile and desktop previews under `test-results/`. Interaction tests use Testing Library.

## Testing

Use Node 22.20.0 (verified) or a compatible newer 22.x release. After `npm ci`, run `npx playwright install chromium` once and repeat after browser version updates.

| npm command              | Purpose                                           |
| ------------------------ | ------------------------------------------------- |
| npm test                 | Run offline Vitest tests once                     |
| npm run test:integration | Run live Atlas tests with dedicated credentials   |
| npm run test:watch       | Rerun affected tests during development           |
| npm run test:coverage    | Print V8 coverage and write coverage/index.html   |
| npm run check            | Run lint, typecheck, formatting checks and Vitest |
| npm run test:e2e         | Build the app and test it in Chromium             |
| npm run test:e2e:ui      | Open Playwright's interactive runner              |

Place `*.test.ts` and `*.test.tsx` beside the source under `src/`. Vitest uses jsdom and Testing Library with automatic cleanup. Use `// @vitest-environment node` for server tests.

Place browser journeys in `tests/e2e/*.spec.{ts,tsx}`. Playwright needs port 3197 free on localhost and builds a fresh production server for each run. Restart UI mode to rebuild after app edits. Failed traces are saved under `test-results/`. Browser tests run separately from Vitest coverage.

## Repository

- `src/app/` contains the Next.js App Router layout, Tailwind CSS theme and public verification page. The UI uses React and strict TypeScript.
- `docs/` holds the approved designs for the planned modular monolith.
- [AGENTS.md](AGENTS.md) describes development conventions.

## Approved documentation

1. [Product requirements](docs/01-product-requirements.md)
2. [System design](docs/02-system-design.md)
3. [Database design](docs/03-database-design.md)
4. [API design](docs/04-api-design.md)

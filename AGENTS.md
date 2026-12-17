# Plan My Marriage

A shared wedding workspace for couples and families, with restricted guest access.

## Workflow

- Read the relevant approved documents before each chunk. Preserve them unless edits are explicitly approved.
  - [Product requirements](docs/01-product-requirements.md)
  - [System design](docs/02-system-design.md)
  - [Database design](docs/03-database-design.md)
  - [API design](docs/04-api-design.md)
- Discuss conflicts and architectural changes first. Implement only the approved milestone scope. Avoid speculative features, dependencies and empty directories.
- Run lint, typecheck, format:check, build and relevant feature checks. Report results and gaps. Obtain explicit approval before commits, branch changes, pushes or deployments.

## Boundaries

- Use Node 22.x, npm, the committed lockfile and strict TypeScript. Use kebab-case files, PascalCase components and types, camelCase functions and @/ imports.
- Keep Next.js App Router pages and /api/v1 Route Handlers thin. Organise the modular monolith by feature under src/modules. Use internal service calls across modules.
- Keep services, repositories and Mongoose models in each module's server/ directory. Mark sensitive modules with server-only. Isolate MongoDB Atlas and provider clients in src/infrastructure. Never expose secrets or log credentials.
- Validate requests with Zod. Enforce permissions, trusted wedding scope, archive rules and guest restrictions on the server. Follow documented API responses.
- Keep feature UI local and reusable UI in src/components. Follow approved Stitch references, Geist and Nordic Blue tokens. Check keyboard access and responsive layouts. V1 is English-only. Preserve Unicode user content, Indian currency formatting and wedding timezones.

## Testing

- Add relevant tests alongside each change, including failure cases and regressions. Prioritise authentication, permissions, wedding isolation and data integrity.
- Colocate Vitest tests with source. Use Testing Library for user-visible behaviour and Playwright in tests/e2e for browser journeys. Never target production data or services.
- Run npm run check and relevant browser tests. Report any skipped or failed checks.

## Future scope

Include organiser website management and organiser invitation acceptance when scheduled. Follow document 04 for users, expense-categories, website, emails, visitor and conditional config routes.

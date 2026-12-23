# @l2beat/frontend

The dynamic, public-facing frontend of ETHBEAT.

## Maintenance page

[`maintenance/index.html`](maintenance/index.html) is a standalone maintenance page
for independent hosting. See the
[maintenance README](maintenance/README.md) for asset embedding, updates, and preview instructions.

## Setup

To run or develop frontend you need to install and build its dependencies. You can do it by running the following
commands in the repository root:

```
pnpm install
pnpm build:dependencies
```

## Scripts
- `pnpm dev` - run the development server
- `pnpm dev:mock` - run the development server with mock data
- `pnpm build` - compile the production build
- `pnpm start` - start the production server
- `pnpm start:mock` - start the production server with mock data
- `pnpm og-images` - generate OpenGraph images
- `pnpm tinify` - optimize images
- `pnpm link-favicons` - save the favicons of the sites that articles link to (use after adding an article)
- `pnpm new-project` - run og-images and tinify scripts (use after adding a new project in config)
- `pnpm performance-test` - run performance tests
- `pnpm size-test` - run data size tests
- `pnpm build:dependencies` - builds the dependencies of frontend
- `pnpm watch:dependencies` - watch and rebuild dependencies on changes
- `pnpm lint` - run linter
- `pnpm lint:fix` - run linter and fix issues
- `pnpm format` - run biome formatter
- `pnpm format:fix` - run biome formatter and fix issues
- `pnpm test` - run the tests
- `pnpm typecheck` - check if the code satisfies the typescript compiler
- `pnpm test-all-pages` - test all pages
- `pnpm perf:resize` - build and check a drag-resize of each page in `e2e/resize-perf/ceilings.json` against its ceiling (also runs as part of `test:e2e`)
- `pnpm perf:resize:ratchet` - build, measure, and lower the resize ceilings to the current source

How the e2e tests are split across CI runners, and how to keep the split even: [e2e/README.md](e2e/README.md).

### Environment variables
If you are running `pnpm dev:mock` you do not need any environment variables.

If you are running `pnpm dev` or `pnpm build` you need to set the following environment variables:
- create file `.env` in frontend root folder
- `DATABASE_URL` - database connection url (read-only access is sufficient)

Optional database tuning:
- `DATABASE_STATEMENT_TIMEOUT_MS` - Postgres `statement_timeout` applied to every frontend connection, in milliseconds (default `20000`). Keep it below the HTTP request timeout so the database gives up before the response does.

Optional for interop debugging:
- `INTEROP_AGGREGATE_TIMESTAMP_OVERRIDE` - if present, interop aggregate queries use the earliest timestamp from the timestamp's day instead of the latest timestamp

*if you currently work at ETHBEAT: feel free to directly connect to our staging DB* 😉

# JPG to PDF

Convert JPG and PNG images into a single PDF, entirely in the browser. Images are never uploaded:
conversion runs in a Web Worker on the user's device using [pdf-lib](https://pdf-lib.js.org/).

**Features**

- Drag-and-drop or browse for multiple images; reorder and remove before converting
- Page size (A4, US Letter, fit to image), orientation (auto/portrait/landscape) and margins
- JPEGs are embedded without re-encoding, so there's no quality loss
- EXIF orientation is honoured, so phone photos come out the right way up
- Conversion runs off the main thread with progress and cancel; pdf-lib loads only in the worker
- File type, size and count limits, configurable through environment variables

## Tech stack

| Concern        | Tool                                            |
| -------------- | ----------------------------------------------- |
| Framework      | Next.js 14 (App Router), React 18, TypeScript   |
| Styling        | Tailwind CSS 3                                  |
| PDF generation | pdf-lib, in a Web Worker                        |
| Unit tests     | Vitest + Testing Library (jsdom for components) |
| E2E tests      | Playwright (Chromium)                           |
| Code quality   | ESLint (`next/core-web-vitals`), Prettier       |
| Git hooks      | Husky + lint-staged                             |
| CI             | GitHub Actions (`.github/workflows/ci.yml`)     |

## Getting started

Requirements: **Node.js 22.12+** (see `.nvmrc`) and npm.

```bash
npm install                   # also installs the Husky git hooks
cp .env.example .env.local    # optional; every variable has a default
npm run dev                   # http://localhost:3000
```

### Production build

```bash
npm run build
npm run start                 # serves the production build on port 3000
```

`output: 'standalone'` is enabled, so `.next/standalone` contains a minimal server
(`node .next/standalone/server.js`) for Docker or other container deployments. If you deploy the
standalone output, copy `.next/static` and `public` alongside it.

## Scripts

| Script                     | Description                                        |
| -------------------------- | -------------------------------------------------- |
| `npm run dev`              | Start the dev server                               |
| `npm run build`            | Production build (also type-checks and lints)      |
| `npm run start`            | Serve the production build                         |
| `npm run lint`             | ESLint                                             |
| `npm run typecheck`        | `tsc --noEmit`                                     |
| `npm run format`           | Format everything with Prettier                    |
| `npm run format:check`     | Check formatting without writing                   |
| `npm test`                 | Run unit/component tests once                      |
| `npm run test:watch`       | Vitest in watch mode                               |
| `npm run test:coverage`    | Unit tests with V8 coverage report in `coverage/`  |
| `npm run test:e2e:install` | One-time: download the Playwright Chromium browser |
| `npm run test:e2e`         | Playwright end-to-end tests                        |
| `npm run validate`         | Typecheck + lint + format check + unit tests       |

### End-to-end tests

```bash
npm run test:e2e:install      # first time only
npm run test:e2e              # starts `next dev` automatically (or reuses one on :3000)
```

With `CI=true`, Playwright serves the **production build** (`npm run start`) instead, so run
`npm run build` first. That's what the CI workflow does.

## Environment variables

See [`.env.example`](./.env.example). All variables are optional.

| Variable                       | Default                 | Description                         |
| ------------------------------ | ----------------------- | ----------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | `http://localhost:3000` | Canonical URL used in page metadata |
| `NEXT_PUBLIC_MAX_FILE_SIZE_MB` | `25`                    | Maximum size per image              |
| `NEXT_PUBLIC_MAX_FILES`        | `100`                   | Maximum images per PDF              |

`NEXT_PUBLIC_*` values are inlined at **build time**, so rebuild after changing them. Never put
secrets in them.

## Project structure

```
src/
  app/          App Router: layout, page, error and not-found boundaries, global CSS
  components/   Client UI: Converter (state), Dropzone, ImageList, OptionsPanel
  lib/          Framework-free logic: PDF building, EXIF parsing, file validation, config
  workers/      Web Worker entry for PDF generation and its message protocol
  test/         Shared unit-test helpers
tests/
  e2e/          Playwright specs
  fixtures/     Sample images used by tests
```

Unit tests sit next to the code they cover (`*.test.ts[x]`). Component tests opt into jsdom with
a `// @vitest-environment jsdom` comment; everything else runs in Node.

## Git hooks

`npm install` runs `husky` through the `prepare` script. On every commit, the pre-commit hook
runs lint-staged (`lint-staged.config.mjs`):

- ESLint (`--fix`, zero warnings) and Prettier on staged `.ts`/`.tsx` files
- Prettier on staged JSON, Markdown, CSS and YAML
- A project-wide `tsc --noEmit` whenever TypeScript files are staged

## Security notes

- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, HSTS) are set in `next.config.mjs`, and `X-Powered-By` is turned off.
- Files are validated by type and size on selection, then identified by magic bytes before they
  are embedded.
- **Next.js 14 advisory:** `npm audit` reports GHSA-2xp9-vwfh-vxw4 (Image Optimization API with
  AVIF) against Next 14.2.35, with no fix in the 14.x line. This app never uses `next/image`, and
  with `images.unoptimized` set, `/_next/image` returns 404 (verified on a production build).
  Plan an upgrade to a current Next.js major to clear the advisory properly.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

CubeCOS UI is a **pnpm monorepo** (no Turborepo) powering the CubeCOS v3 management UI. The main deliverable is an RPM package built from `cube-frontend-web-app`. Node ≥24.15 and pnpm ≥10.33 are required.

## Packages

| Package                        | npm name                        | Purpose                                                                            |
| ------------------------------ | ------------------------------- | ---------------------------------------------------------------------------------- |
| `cube-frontend-web-app`        | `@cube-frontend/web-app`        | Main Vite + React app (ships as RPM)                                               |
| `cube-frontend-ui-library`     | `@cube-frontend/ui-library`     | Legacy component library, being replaced by `@bigstack-oss/cube-ui`                |
| `cube-frontend-ui-theme`       | `@cube-frontend/ui-theme`       | Tailwind preset (`cubePreset`) shared by all packages                              |
| `cube-frontend-api`            | `@cube-frontend/api`            | Auto-generated TypeScript SDK from OpenAPI via openapi-generator (Docker required) |
| `cube-frontend-i18n`           | `@cube-frontend/i18n`           | i18n JSON (en-US, zh-TW), checked by i18n-kit                                      |
| `cube-frontend-utils`          | `@cube-frontend/utils`          | Shared utility functions                                                           |
| `cube-frontend-keycloak-login` | `@cube-frontend/keycloak-login` | Keycloak SSO login app (separate RPM)                                              |

## Common Commands

```bash
# Install all dependencies
pnpm install

# Develop main web app
pnpm web-app:dev

# Develop UI component library (Storybook on port 6006)
pnpm ui-library:dev

# Run all tests
pnpm test

# Run web-app tests only
pnpm web-app:test

# Type-check all packages
pnpm tsc

# Lint (tsc + eslint + prettier check)
pnpm lint

# Format (prettier + eslint --fix)
pnpm format

# Regenerate API SDK (requires Docker)
pnpm api:generate

# Update API SDK submodule + regenerate
pnpm api:update

# Check en-US / zh-TW translations against the shared glossary
pnpm i18n:check

# Deploy built web-app to a remote dev host via scp
pnpm web-app:build && pnpm --filter @cube-frontend/web-app deploy-dev
```

## Architecture: Web App

The web app is a React 19 + Vite SPA using react-router v7, Zustand, Tailwind CSS, i18next, and Axios.

### Provider Tree (`App.tsx`)

```
I18nProvider
  DataCenterProvider         ← selected datacenter context
    UserContextProvider      ← logged-in user / roles
      ApplicationIntegrationsContextProvider
        CosTimeZoneProvider
          CosToastProvider
            NotificationsContextProvider
              Layout > CosRoutes
```

### Routing (`CosRoutes.tsx`)

Routes map to page directories under `src/pages/`. Layout routes (e.g., `HomeLayout`, `MaintenanceLayout`, `EventsLayout`, `IntegrationsLayout`) render shared tab bars; create/edit routes are defined **outside** their layout so the shared tabs are hidden on those pages.

### API Layer

- **`src/api/cosApi.ts`** — creates a single Axios instance with base URL `/`, exports one pre-bound instance per OpenAPI resource (e.g., `nodesApi`, `eventsApi`). In dev mode, attaches `devAccessTokenInterceptor`; in prod, attaches `samlAuthErrorInterceptor`.
- **`@cube-frontend/api`** — the generated SDK lives in `packages/cube-frontend-api/sdk/`. Never edit those files manually; regenerate with `pnpm api:generate`.
- All API methods are **bound to their class instance** in `bindMethods()` so they can be passed as callbacks to hooks.

### Request Hooks (`src/hooks/useCosRequest/`)

Three purpose-built hooks replace raw `useEffect`/`fetch` patterns:

| Hook                    | Use case                                                   |
| ----------------------- | ---------------------------------------------------------- |
| `useCosGetRequest`      | GET requests; auto-fetches on mount and when params change |
| `useCosStreamRequest`   | Streaming GET (`?watch=true`) for dashboards/monitoring    |
| `useCosMutationRequest` | POST / PUT / DELETE                                        |

Pass an API method reference and an optional `getParam` factory. Return `null`/`undefined` from `getParam` to suppress the request.

### MSW Mocking (`src/mocks/`)

Mock Service Worker is used in dev to stub API endpoints. Handlers are registered in `src/mocks/handlers.ts`. MSW service worker is served from `public/`.

### State Management

Zustand is used sparingly for cross-page state (e.g., `editTuningsStore`, `topLicenseNaggingStore`). Most state is local or passed via context.

## Architecture: UI Library

Components live in `packages/cube-frontend-ui-library/src/components/`, each in its own directory (e.g., `CosButton/`, `CosModal/`). The library has no build step — `main` points directly to `src/index.ts` and the web app consumes it via workspace symlink. Storybook is the development environment.

This library is being replaced by [`@bigstack-oss/cube-ui`](https://github.com/bigstack-oss/cube-ui), in batches
(bigstack-oss/cubecos#2486). Do not add components or variants here. Where a change goes:
`.github/REVIEW_LEVELS.md`, "Moving to cube-ui".

All components use the shared Tailwind theme from `@cube-frontend/ui-theme` (the `cubePreset` Tailwind plugin).

<!-- i18n-kit:agents -->

## i18n

Translations are checked by [`@bigstack-oss/i18n-kit`](https://github.com/bigstack-oss/i18n-kit).
The locale JSON files listed in `i18n-kit.config.json` are the source of truth. There is no
Google Sheet to update and no sync script to run.

- Add or change a string in **en-US and zh-TW in the same change**. Never add a key to only one file.
- Before writing any zh-TW text, run this from the folder with `i18n-kit.config.json`:
  `npx --no-install i18n-kit lookup "<English text>"`
  It runs the version the repo pins; never run a bare `npx i18n-kit`, which fetches an unrelated
  npm package when none is installed. It prints the glossary terms to use, the words to keep in
  English, and how the same English is already translated here. Reuse those translations; do not
  invent a new term.
- A product term the glossary does not have: use the closest existing translation, then list it under
  **Glossary candidates** in the PR description. Do not edit the glossary from a product repo.
- Keep brands, services, units and acronyms in English (OpenStack, Ceph, vCPU, GiB, IP, ...).
- Traditional Chinese (Taiwan) only. Put one half-width space between Chinese and Latin text or numbers.
- Keep a measure word after a number: `{{count}} errors` → `{{count}} 個錯誤`. If the number is
  rendered outside the string, the zh-TW is `個錯誤`; explain the `inconsistent-translation` warning.
- Status labels: a past-participle status starts with 已 (Failed 已失敗, Stopped 已停止, Finished 已完成);
  Success and Succeeded are 成功; ongoing states end in 中 (啟動中). This rule wins over an older
  失敗 that `lookup` shows; explain the `inconsistent-translation` warning in the PR. In sentences,
  "Failed to create …" is 建立…失敗.
- Keys follow `page.context.label`. Plurals use `key_one` / `key_other` with `{{count}}`; if the file
  already uses another plural style, keep it and explain the `key-naming` warning it causes.
  Keep every `{{placeholder}}` and `<tag>` from en-US in zh-TW.
- Before committing, run this from the same folder, fix every error and explain any warning you
  leave: `npx --no-install i18n-kit check`.
  For a step-by-step guide, use the `i18n-add-key` skill.

<!-- /i18n-kit:agents -->

In this repo, run the i18n-kit commands from the repo root, where `i18n-kit.config.json` is (from
another folder, pass `--config <path>`). Key format, plurals and embedded tags:
`packages/cube-frontend-i18n/docs/README.md`. Keys follow `page.context.label` (web-app) or
`component.name.label` (UI library), in camelCase. Plurals use the base key for one and
`<key>_other` for the rest (`component.panel.error` / `component.panel.error_other`); keep that
style. After an i18n-kit upgrade, run `npx --no-install i18n-kit init` from the root: it updates the
section above in place.

## Local Dev Setup

1. Copy `packages/cube-frontend-web-app/.env.local.example` to `.env.local` and fill in credentials.
2. For API regeneration: initialize the submodule first (`git submodule update --init`), ensure Docker Desktop is running, then run `pnpm api:generate`.

## Commit Convention

Commits must follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced by commitlint). All commits to the open-source repo must include a DCO sign-off:

```bash
git commit -s -m "feat: add new thing"
```

## Pull Requests

Every PR description must follow the repository PR template at
`.github/PULL_REQUEST_TEMPLATE.md`. Keep all of its sections in order:

- **What type of PR is this?** — one `/kind` line (`bug` / `cleanup` / `documentation` / `feature`).
- **What this PR does / why we need it**
- **Which issue(s) this PR fixes** — `Fixes #<n>` (leave `Fixes #` if none).
- **Special notes for your reviewer**
- **Additional documentation** — inside the `docs` block.

In **Special notes for your reviewer**, add `Review level: <A-E>` and `UI tier: <critical|medium|low|none>`
(`.github/REVIEW_LEVELS.md`; copy the tier from the ticket's `ui:<tier>` label, the highest if several),
how to verify, and for UI changes the Before / After screenshots and design approval.
Verify the change and draft the description with the `pr-verify` skill (`.claude/skills/pr-verify/SKILL.md`).
Never write local file paths in a PR, and never commit screenshots.
Reviewers can check a PR and its test plan with the `pr-review-tests` skill (`.claude/skills/pr-review-tests/SKILL.md`).

The templates under `.github/ISSUE_TEMPLATE/` (`bug_report.md`, `feature_request.md`)
are for GitHub Issues, not PRs — do not use them for PR descriptions.

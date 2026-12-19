# Cypress BDD Framework

A Cypress + Cucumber (Gherkin) test framework in TypeScript, built around page
objects, for a hotel booking app.

The app under test is [restful-booker-platform](https://github.com/mwinteringham/restful-booker-platform),
an open-source bed-and-breakfast booking system built for practising testing:
a guest site, an admin panel, rooms, bookings and messages, backed by real APIs.
It runs locally in Docker, so every run starts from a clean, known app, never a
shared demo site someone else has changed.

> **Status:** milestone 1 of 6: project setup and the first feature.

## Quickstart

Only Docker is needed. Cypress runs in its own container, on the same network as the app.

```bash
docker compose run --rm cypress                          # whole suite
docker compose run --rm cypress --expose tags=@smoke     # smoke scenarios only
docker compose --profile test down                       # stop everything
```

The first run pulls the images (a few minutes). After that, a cold start to a
finished run takes about 30 seconds.

With Node installed locally:

```bash
npm ci
npm run app:up        # the app on http://localhost:8080
npm run cy:open       # the Cypress runner, interactively
npm test              # headless run
npm run test:smoke    # @smoke only
npm run typecheck
```

## Structure

```
cypress/
  e2e/                  .feature files, one folder per module (admin/, booking/ ...)
  support/
    pages/              BasePage, one page object per page, and index.ts: the page registry
    steps/              common.steps.ts (shared by every feature) + one steps file per feature
    e2e.ts              global hooks
docker-compose.yml      the app (pinned images) and the Cypress runner
```

## Design decisions

**Thin steps, fat pages.** A step definition is one or two calls on a page
object. Selectors, waits and the mechanics of a page live in the page object, so
a UI change is fixed in one place and the Gherkin stays business language.

**Common steps, driven by a page registry.** `pages/index.ts` maps the names
features use ("admin login", "home") to page objects. A custom `{page}`
parameter type turns that name into the page object, so two common steps cover
every page:

```gherkin
Given I am on the admin login page      # visits it and waits until it is usable
Then I should be on the admin rooms page   # checks the URL and that it loaded
```

A new page works in Gherkin as soon as it is registered. A misspelled name
doesn't match the parameter type, so Cucumber reports a missing step pointing
at the typo, not a failure somewhere inside the run. Given and Then use
different wording ("I am on" / "I should be on") because Cucumber shares one
step namespace across keywords: one sentence can't both navigate and assert.

**A shallow BasePage.** `BasePage` holds only what every page shares: its path
and how to tell it has loaded (`readyIndicator`). Pages extend it and nothing
else; UI shared between pages will become components, not deeper subclasses.

**No fixed waits.** Nothing calls `cy.wait(ms)`. Actions wait on the network
request they trigger (`cy.intercept` + `cy.wait("@alias")`), and pages wait on
an element that only exists once they are usable.

**The app is pinned and health-checked.** Images are pinned by digest, so an
upstream release can't change the app under the suite. The runner starts only
once a real admin login works end to end. Without that check, tests race a
half-booted Java backend: the classic cold-start flake.

**Known app errors are named, not swallowed.** Cypress fails a test on any
uncaught app error. The app throws one known, recoverable React hydration error
(#418); `cypress/support/e2e.ts` tolerates exactly that signature, with the
reason written down, and still fails on anything else.

**Tags for gating.** `@smoke` for the critical path, plus a tag per module
(`@admin`, `@login`). CI will run smoke on every push and the full suite
nightly.

**Credentials are config, not code.** The admin login is the app's public demo
account, set in `cypress.config.ts` and overridable with
`CYPRESS_ADMIN_USERNAME` / `CYPRESS_ADMIN_PASSWORD`. Under Cypress 16 these are
read with `cy.env()`, which keeps them out of the browser until a step asks.

## Reports

Each run writes `reports/cucumber-report.html` and `reports/cucumber-report.json`.

## Roadmap

1. ~~Setup: app in Docker, Cypress + TypeScript + Cucumber, first feature~~
2. Base layer: components (navbar, forms), shared scenario state
3. API and data: API client, test-data builders, setup through the API
4. Coverage: booking, rooms, contact; unhappy paths and Scenario Outlines
5. CI: GitHub Actions, smoke on push and full suite nightly, report artifacts
6. Polish: lint rules (including a ban on `cy.wait(ms)`), report screenshot

## Licence

MIT for this repository. The app under test is GPL-3.0 and is used only as a
Docker image; none of its code is included here.

# Cypress BDD Framework

A Cypress + Cucumber (Gherkin) test framework in TypeScript, built around page
objects, for a hotel booking app.

The app under test is [restful-booker-platform](https://github.com/mwinteringham/restful-booker-platform),
an open-source bed-and-breakfast booking system built for practising testing:
a guest site, an admin panel, rooms, bookings and messages, backed by real APIs.
It runs locally in Docker, so every run starts from a clean, known app, never a
shared demo site someone else has changed.

> **Status:** milestone 3 of 6: an API layer, test data built and created through the API, and cleanup after each feature.

## Framework at a glance

| | What | Why |
|---|---|---|
| **Abstraction** | Only the framework layer in `cypress/fixtures/` calls Cypress (`cy.`): `BaseComponent` for every action and check, `BasePage` for navigation, and the `@waitForRequest` decorator for network waits. Pages, components and features never do; steps only use `.then` to read an API result. The classes implement contracts: `Actionable` (type, click, select), `Navigable` (visit) and `Verifiable` (one `assert` for any `.should()` check). | Cypress lives in one layer: an upgrade, a new wait strategy or a logging change happens once, and the contracts make the build fail if the framework drifts. |
| **Layers** | Feature (Gherkin) -> step -> page object or component -> `BasePage` / `BaseComponent`. Steps are one line of business intent; pages turn intent into `type` / `click` / `assert` on their own selectors. | Each layer talks only to the next, so a UI change touches one page, and the Gherkin stays readable by non-engineers. |
| **Singleton** | `Users.Instance` holds the user a scenario signs in as, and the one password every user shares. | One source of truth for test users: features name the user, never a password. |
| **Decorator** | `@waitForRequest(loginRequest)` on a page method, with `loginRequest` a typed `ApiWait` object. | Waits on the real API call instead of a fixed delay, and keeps waiting code out of the method itself. |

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
  e2e/                                  one folder per module under test
    common/
      common.spec.ts                    generic steps: visiting, signing in, logging out
      components/
        admin-navbar.component.ts       UI shared by many pages (logout, signed-in check)
    login/
      pages/login.page.ts               the module's page object
      tests/
        login.feature                   the scenarios
        login.spec.ts                   its spec file: steps only this feature uses
    rooms/
      api/rooms.api.ts                  the rooms endpoints of the app's API
      data/room.model.ts                the Room model
      data/room.builder.ts              complete test rooms with sensible defaults
      pages/rooms.page.ts
      tests/rooms.feature
      tests/rooms.spec.ts               steps + the AfterAll cleanup
    home/pages/home.page.ts
  fixtures/                             the framework layer: the only code that calls Cypress
    base.component.ts                   selectors + type / click / select / assert
    base.page.ts                        a component with an address: adds path + visit
    base.api.ts                         calls the app's API (cy.request), signing in as Users
    contracts.interface.ts              Actionable, Navigable, Verifiable
    wait-for-request.decorator.ts       @waitForRequest for page methods
    api-wait.model.ts                   the model for one API call a page waits for
    users.data.ts                       singleton: the username to sign in as, and the shared password
  support/
    e2e.ts                              global hooks (Cypress's own file name)
docker-compose.yml                      the app (pinned images) and the Cypress runner
```

Files are lowercase and named by their role: `.page.ts`, `.component.ts`,
`.api.ts`, `.model.ts`, `.builder.ts`, `.spec.ts`, `.decorator.ts`,
`.interface.ts`, `.data.ts`; the class inside keeps its own name
(`rooms.page.ts` holds `RoomsPage`).

## Design decisions

**Thin steps, fat pages.** A step definition is one or two calls on a page
object. Selectors, waits and the mechanics of a page live in the page object, so
a UI change is fixed in one place and the Gherkin stays business language.

**Organised by module.** Everything about a module lives under
`cypress/e2e/<module>/`: its page objects in `pages/`, its features in
`tests/`. Adding or removing a module touches one folder.

**A spec file per feature.** Each `.feature` has a step file with the same
name beside it (`login.feature` + `login.spec.ts`). The preprocessor loads a
feature's own spec file plus `e2e/common/`, and nothing else, so a step written
for one feature can't silently be picked up by another. The lookup
(`.cypress-cucumber-preprocessorrc.json`) is `cypress/e2e/**/[filepath].spec.ts`, not
`cypress/e2e/[filepath].spec.ts`: `[filepath]` is measured from the folder all
features share, which moves as modules are added, and the `**` absorbs that.

**One behaviour per scenario, titled by its path.** Each scenario checks one
thing (signing in and signing out are separate scenarios), and its title says
which kind: "Verify ..." for a happy path, "Validate ..." for a negative path,
so a report reads as a checklist of what works and what is correctly refused.

**Gherkin is written in the third person.** Steps describe what the user
does and sees ("Given user visits the login page", "When user signs in with
username "admin"", "Then user sees the error ..."), not "I ...", so a scenario
reads as a description of behaviour rather than a script.

**Each spec file creates its own pages.** A feature's spec file imports and
creates the page objects it uses (`const loginPage = new LoginPage()`),
so following a step to its page is one import away, with no shared registry
in between. Generic steps that many features need along the way (visiting the
login page, signing in, logging out) live in `e2e/common/common.spec.ts`; a
feature's own checks stay in its spec file.

**Outcomes are checked on what the user sees, not on the URL.** There is no
generic "user should be on the X page" step. A scenario ends on a check that
belongs to its feature ("Then user is signed in to the admin panel" looks for
the admin navbar), so it fails if the page broke, not only if the URL is wrong.
There is no separate "wait until the page is ready" either: `cy.visit()` waits
for the page to load, and every action and assertion retries until its element
is there.

**Pages contain no Cypress commands.** `BaseComponent` owns every way a page
or component touches an element: `type`, `click`, `select` and `assert`;
`BasePage` adds `visit`. Pages declare their selectors and build their methods
from those:

```ts
const loginRequest: ApiWait = { method: "POST", url: "/ui-api/auth/login" };

export class LoginPage extends BasePage {
  protected readonly path = "/admin";
  protected readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
  };

  @waitForRequest(loginRequest)
  signIn(username: string, password: string): void {
    this.type(this.selectors.username, username);
    this.type(this.selectors.password, password);
    this.click(this.selectors.submit);
  }
}
```

Waiting on network traffic is opt-in, per method. `ApiWait` is the model for
one API call (any `cy.intercept` matching option: method, url, query, times
...). A page creates its own `ApiWait` object above the class and passes it to
the `@waitForRequest(...)` decorator on the method that triggers the call,
which intercepts before the method runs and waits after, on Cypress's default
timeouts. `times` defaults to 1, so a method that runs twice waits for its own
request each time. Because the object is typed as `ApiWait`, a misspelled or
missing option fails the type-check. (It sits outside the class because a
decorator runs while the class is being defined, before `this` exists.)

How to find, clear, type and wait is written once, so changing it (say, to
add a retry or a log line) changes it for every page. The element lookup is
private to `BaseComponent`, so a page can't chain Cypress onto an element even by
accident. Selectors are plain strings matched by attribute or structure, never
by visible text. `BaseComponent` types the map as a protected
`Record<string, string>`, and every action takes the selector itself, read
from the map: `this.click(this.selectors.logout)`. A misspelled name
(`this.selectors.logot`) or a non-string selector fails the type-check before
anything runs, and steps can't reach a page's selectors at all.

**The framework implements contracts.** `fixtures/contracts.interface.ts` holds
interfaces that say what pages and components must be able to do, with no
code, split by Command-Query Separation. `Actionable` (type, click, select) and
`Navigable` (visit) are the commands, which change the page; `Verifiable` is
the checks, which only look at it. `BaseComponent implements Actionable,
Verifiable` and `BasePage implements Navigable`, so removing or hiding one of
them fails the build. Interfaces can only describe public methods, so these are
public; steps still call business methods like `signIn()` by convention, and
since `selectors` is protected, a step has no selector to pass them anyway.

**One assert for every check.** Instead of a method per assertion,
`Verifiable` has one, which forwards to Cypress's `.should()`:

```ts
this.assert(this.selectors.error, "have.text", "Invalid credentials");
this.assert(this.selectors.submit, "be.disabled");
this.assert(this.selectors.username, "have.attr", "placeholder", "Enter username");
```

Any chainer `.should()` accepts works, with no new code per assertion. The
check stays chained onto the element lookup, so Cypress retries it until it
passes; reading a value out first and comparing it afterwards would check once
and flake. Expected values are typed as zero, one or two arguments, matching
`.should()`, so a stray extra argument fails the type-check.

**Components for shared UI.** UI that appears on many pages, like the admin
navbar, is a component: it extends `BaseComponent` (selectors and actions, no
address), and the step files that need it create it directly,
`const navbar = new AdminNavbar()`, the same way they create pages. A navbar is
not a page and can't be visited, so it doesn't extend `BasePage`, and no page
has to know about it. The hierarchy stays two levels deep: `BaseComponent` ->
`BasePage` -> each page.

**An API layer beside the UI layer.** `BaseApi` is to the app's API what
`BaseComponent` is to the UI: the one class that calls it (`cy.request`),
signing in as the user in `Users`. It returns the response body as a typed
Cypress chainable, so each module's API class is one line per endpoint, named
after its HTTP call (`rooms/api/rooms.api.ts`: `get`, `delete`), and steps read
the result with `.then`:

```ts
roomsPage.createRoom(name, type, price);
roomsApi.get().then(({ rooms }) => roomsPage.saveCreatedRoomId(name, rooms));
```

That `.then` on an API result is the one Cypress method steps use, chosen for
readability over a hand-rolled callback.

**Test data is built, and set up through the API.** `buildRoom({...})`
(`rooms/data/room.builder.ts`) returns a complete, valid room; a test overrides
only the fields it cares about, and every other field (description, image,
features) gets a default, so tests don't repeat details they never check. When
a scenario needs a room to already exist, it creates one in a single API call
instead of clicking through the form:

```gherkin
Given a "Suite" room named "Garden 301" priced "300" exists   # RoomsApi.create(buildRoom(...))
When user opens the rooms page
Then user sees the latest room listed as "Garden 301", "Suite", priced "300"
```

The UI form is tested once, by the create-room scenario; every other scenario
that needs a room gets it through the API, which is faster and can't fail on
an unrelated form bug.

**Features clean up what they create.** `RoomsPage` is a singleton
(`RoomsPage.Instance`) that records the id of every room a test creates in
`createdRoomIds`. The create request returns no id, so after `createRoom()`
the step fetches the room list through the API and `saveCreatedRoomId()` picks
the newest room with that name; a room the app refused isn't in the list, so
one create step serves happy and negative paths alike. Once every scenario in
`rooms.feature` has run, an `AfterAll` hook in `rooms.spec.ts` deletes the
recorded rooms through the API, so runs don't pile up data. (Give negative
scenarios a room name no other room has: a refused name that matches an
existing room would record that room.)

**No fixed waits.** Nothing calls `cy.wait(ms)`. Actions wait on the network
request they trigger (the `@waitForRequest` decorator), and every action or
assertion retries until its element is there.

**The app is pinned and health-checked.** Images are pinned by digest, so an
upstream release can't change the app under the suite. The runner starts only
once a real admin login works end to end and the admin page has been served
once. Without the first, tests race a half-booted Java backend; without the
second, whichever test runs first pays the front end's first-render cost
(about 20 seconds here), the classic "only the first test is slow or flaky".

**Known app errors are named, not swallowed.** Cypress fails a test on any
uncaught app error. The app throws one known, recoverable React hydration error
(#418); `cypress/support/e2e.ts` tolerates exactly that signature, with the
reason written down, and still fails on anything else.

**Tags for gating.** `@smoke` for the critical path, plus a tag per module
(`@admin`, `@login`). CI will run smoke on every push and the full suite
nightly.

**One Users singleton, one shared password.** `Users.Instance` holds the
username a scenario signs in as, and the one password every user shares. So
there is a single sign-in step, and it names only the user:

```gherkin
When user signs in with username "admin"
```

## Reports

Each run writes `reports/cucumber-report.html` and `reports/cucumber-report.json`.

## Roadmap

1. ~~Setup: app in Docker, Cypress + TypeScript + Cucumber, first feature~~
2. ~~Components (admin navbar) and a second feature (rooms)~~
3. ~~API and data: API layer, room ids from the API, cleanup after each feature, test-data builders, setup through the API~~
4. Coverage: booking, rooms, contact; unhappy paths and Scenario Outlines
5. CI: GitHub Actions, smoke on push and full suite nightly, report artifacts
6. Polish: lint rules (including a ban on `cy.wait(ms)`), report screenshot

## Licence

MIT for this repository. The app under test is GPL-3.0 and is used only as a
Docker image; none of its code is included here.

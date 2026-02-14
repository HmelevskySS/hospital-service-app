# Hospital QA Automation Framework (Playwright + TypeScript)

Production-ready UI automation framework for the QA Engineer challenge.

## Tech stack

- TypeScript
- Playwright Test
- Playwright `expect`
- Allure reporter
- Page Object Model with reusable components

## Project structure

```text
.
├── api/
├── data/
├── fixtures/
├── pages/
│   ├── base/
│   ├── components/
│   └── entities/
├── specs/
│   ├── auth/
│   ├── medicines/
│   ├── tasks/
│   └── workforce/
├── utils/
├── playwright.config.ts
└── package.json
```

## Installation

```bash
npm install
npx playwright install chromium
```

## Run

Single command execution:

```bash
npm test
```

Additional commands:

```bash
npm run test:headed
npm run test:ci
npm run report:allure
npm run report:allure:open
```

## Manual testing approach

Application was explored with risk-based exploratory testing using both accounts (`admin` and `user`).

Main exploratory charters:

1. Authentication and role boundaries.
2. Drug and task data quality (core reference data from user story).
3. Workforce consistency (employee, job, and entity relationships).
4. Negative and resilience checks (empty/invalid input, error handling).

Heuristics used:

- Critical CRUD first, then negative paths.
- Data integrity over visual checks.
- Cross-module dependency checks where relationships exist.
- Permission checks between privileged and non-privileged users.

Observed domain entities and dependencies:

- `Region -> Country -> Location -> Department`
- `Employee -> Department, Manager`
- `Job -> JobTitle, Employee, Task[]`
- `Job History -> Job, Department, Employee, Language`
- `Medicine`
- `Task`

## Automation scope decisions

Automated scope is intentionally limited to business-critical flows from the story:

- Authentication and role access boundaries.
- `Medicine` CRUD (drug reference data integrity).
- `Task` CRUD (operational task definitions).
- Employee profile creation.
- Job creation with employee/task linkage.

Why these areas were automated:

- They represent the highest business value and integrity risk.
- They are stable enough in UI behavior for maintainable automation.
- They validate the core manager workflows described in the user story.

Why some areas were not automated:

- Cosmetic/UI-only checks were excluded as low value.
- Full coverage of every entity was excluded to keep scope intentional and maintainable.
- `Job History` CRUD was excluded because creation currently fails with backend error (documented below), making reliable end-to-end automation impossible without product fixes.

## Manual testing findings (bugs / issues)

1. `Medicine` can be created with empty name/description.

- Risk: invalid drug records may propagate to external consuming systems.

2. `Task` can be created with empty title/description.

- Risk: incomplete operational instructions reduce workflow clarity and reliability.

3. `Job History` creation fails with `Internal server error` even with populated valid-looking data.

- Repro: open `/job-history/new`, fill start/end date + language + job + department + employee, click `Save`.
- Risk: historical employment tracking flow is blocked for business users.

## Design choices

- Assertions are only inside `.spec.ts` files.
- Page objects implement domain actions only (no assertions).
- Reusable components are used for shared behavior:
- top navigation and authentication
- entity table actions
- delete confirmation modal
- Fixtures are implemented via `test.extend()` and return ready-to-use page objects.
- Reusable test data and builders are centralized in `data/` and `utils/`.
- Playwright config supports local execution and CI execution with appropriate worker strategy and failure artifacts.

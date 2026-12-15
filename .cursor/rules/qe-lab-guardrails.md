---
description: QE lab guardrails — app under test, scenarios, fixtures, Jira approval, small diffs
alwaysApply: true
---

# QE lab guardrails

These rules apply to every Agent request in this repo.

## App under test is frozen

`server/` and `public/` are the application under test. Never edit them to make a test pass, hide a defect, or “fix” the product.

A failing test means **diagnose first**: report what failed, which locator/assertion, and whether the cause is the test, the fixture, or the app. Do not patch the app.

```
❌ Edit public/index.html so the button id matches the spec
✅ Keep the app unchanged; update the spec only if the scenario in test_cases.xlsx requires it
```

## Scenarios come only from the spreadsheet

`test_cases.xlsx` is the only source of test scenarios. Never invent, extend, or add a third case. Implement only the cases that already exist there.

## Test data in fixtures, never inline

- Put test data in JSON fixtures under `tests/test-data/`.
- Specs must import/read those files — never hardcode guest names, emails, dates, or other scenario data inline.
- Never commit real guest data, secrets, API tokens, or credentials anywhere in the repo.

```
❌ test('book', async ({ page }) => { await page.fill('#email', 'ada@example.com') })
✅ const guest = require('../test-data/guest.json'); await page.fill('#email', guest.email)
```

## Jira requires an approved draft

Never create, comment on, or close a Jira issue until you have shown the exact draft (summary, description, issue key, comment body) and waited for explicit approval. Draft first, then wait.

## Small, explained diffs

- Keep diffs small and scoped to one concern.
- Explain every changed file in the reply.
- Ask before adding a new dependency to `package.json`.

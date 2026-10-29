# Bug Investigation Runbook

A systematic 5-step workflow for diagnosing, fixing, and preventing regressions without introducing unrelated code changes.

## Step 1: Reproduce & Isolate
1. Formulate a minimal reproduction scenario (input payload, sequence of user actions, or failing unit test).
2. Isolate the layer:
   - Client UI rendering or state bug?
   - API contract or routing bug?
   - Database query or transaction lock issue?
   - Third-party integration or network failure?

## Step 2: Write a Failing Regression Test
* Before modifying any production code, write a test that faithfully reproduces the failure and verify that it **fails for the expected reason**.
* If a unit test is not viable, document the exact manual reproduction steps with expected vs. actual outcomes.

## Step 3: Implement the Minimal Surgical Fix
* Follow the **Minimal-Change Principle**:
  - Change only the lines and functions necessary to fix the root cause.
  - Do not clean up unrelated code or reformat surrounding functions in the same patch.
  - Avoid adding new dependencies when standard library or existing helpers suffice.

## Step 4: Verify Resolution
1. Run the failing regression test and verify that it now **passes**.
2. Run the repository's entire test and lint suite to ensure no collateral breakage:
   - Frontend: `pnpm test`, `pnpm build`, `pnpm lint`
   - Flutter: `flutter test`, `flutter analyze`
   - Backend: `npm test`, `npm run build`

## Step 5: Document & Checkpoint
* Document the root cause and fix in the task record or commit message.
* Run `/code-reviewer` to audit the diff, then trigger `checkpoint` to open the pull request to `staging`.


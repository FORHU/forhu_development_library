# Feature Delivery Pipeline

The standard pipeline for taking a feature from concept to pull request across frontend, mobile, and backend repositories.

## Workflow Phases

```
1. Architecture & Spec ──> 2. API Contract ──> 3. Implementation ──> 4. Verification ──> 5. Review & PR
```

### Phase 1: Architecture & Requirements
* Check `workspace_knowledge/<group>/<project>/requirements/` to ensure requirements are documented.
* If making significant architectural choices, draft an Architecture Decision Record using `templates/decision-template.md`.

### Phase 2: API Contract Design
* Define data shapes, request payloads, and response codes before writing backend or frontend implementations.
* Align on error structures (e.g. `{ error: { code: "INVALID_INPUT", message: "..." } }`).

### Phase 3: Implementation
1. Run `/start-task feat/<feature-name>` to create synchronized task branches across all touched repositories.
2. Implement backend endpoints and database changes first.
3. Implement frontend/mobile UI connecting to the endpoints.
4. Adhere to the **Minimal-Change Principle**: avoid modifying unrelated code.

### Phase 4: Verification
1. Run all repository checks (build, test, lint, typecheck).
2. Run `/test-automator` to add unit and integration coverage.
3. Run `/appsec-auditor` if new endpoints or permissions were introduced.

### Phase 5: Review & Checkpoint
1. Run `/code-reviewer` to audit diffs against the base branch.
2. Say `checkpoint` (or `/checkpoint`) to write today's report summary, commit, push, and open the pull request targeting `staging`.

### Phase 6: CI Verification on Staging PR
1. Continuous Integration runs automatically against the pull request into `staging`.
2. Run `gh pr checks <pr-number>` to monitor all automated checks (tests, linter, typecheck, migrations).
3. If CI fails, triage and resolve errors immediately (`gh run view --log-failed`). Never ask the team to review or merge a PR with failing CI.
4. Only when all CI checks pass (`passed`) is the PR declared ready for human review and merge.

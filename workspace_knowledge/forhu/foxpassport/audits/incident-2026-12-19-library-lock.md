---
title: Library lock incident, 2026-12-19
status: active     # recovery confirmed; open until development_library #169 is merged and ported
created_by: rmValdez
updated_by: []
created: 2026-12-19
---

# Library lock incident, 2026-12-19

Agent at fault: Claude (VS Code). Affected agent: Codex (Antigravity). Checkout: the shared FoxPassport library (`docs/rmValdez-foxpassport-workspace`).

## What happened
1. Codex held the interim library lock (`active_workspace/.locks/library.lock`) and had an unsaved edit in `agent-board.md`: the Mobile D5 row ([mobile#730](https://github.com/FORHU/fox-passport-republic-mobile/issues/730)) and an Owner → Codex handoff row.
2. Claude ran its records update as two shell lines. Line 1 was `( set -o noclobber; … > library.lock ) && … && git pull && python <edit>`. Line 2 was `git add -- agent-board.md … && git commit && git push; rm library.lock`.
3. The claim failed (Codex held the lock), so line 1 stopped and Claude's edit never ran. Line 2 still ran: it committed Codex's unsaved board edit as `f04000b` under Claude's message, pushed it, and deleted Codex's lock file.

## Recovery
- `f04000b` was **not reverted**, and no history was rewritten (owner instruction). Its content is Codex's intended edit; only the author and message are Claude's.
- Claude restored the lock file at 07:45:49Z, marked as Codex's. Codex then finished its checkpoint (`26be421`, "record Mobile D5 PR checkpoint") and released the lock.
- **Codex confirmed recovery (2026-12-19, relayed by the owner):** the board content in `f04000b` is correct and complete; checkpoint `26be421` and the Mobile D5 task records are preserved; the library worktree was clean, synchronized and unlocked.
- Shared coordination-file edits resumed only after that confirmation, under the fail-closed command below.

## Incorrect commit message
`f04000b` is titled "record staging merges (app WUIX, api#838, development_library #166-#168, template#89)", but it contains **only Codex's two-line board edit** (the mobile#730 D5 row and an Owner → Codex handoff). Claude's merge records never ran in that commit. They were written later, after Codex's confirmation, in the commit that adds this record (board and `release-tracker.md`). History is kept as is; this section is the correction.

## Root cause
| Layer | Defect |
|---|---|
| Calling command (Claude) | Protected steps were spread over separate shell lines, so a failed claim aborted only the first line. Release was an unconditional `rm`. |
| Workflow | The interim lock is a hand-rolled `noclobber` file released with a manual `rm`. Nothing validated ownership before commit. Path-scoped staging can't separate another agent's unsaved hunks inside a shared file. |
| `task-lock.mjs` | Not used here, because it isn't in this library yet. It also had no single fail-closed entry point. |

## Permanent prevention
- [rmValdez/development_library#169](https://github.com/rmValdez/development_library/pull/169) adds `task-lock.mjs run`.
  - It runs nothing unless the claim succeeds.
  - It refuses paths with uncommitted changes.
  - It releases only its own lock, through the owner check.
  - Recovery happens only through `handoff --authorized-by`.
- The PR also makes the rules (`AGENTS.md`, `/resume`, `/checkpoint`, Antigravity rules) require `run`, and adds a regression suite that replays this incident with two competing processes. The suite passes, and a mutation check proves it catches the bug.
- **Until #169 reaches this library:** library writes here use a single fail-closed command. Check the claim with `if`, run everything inside that branch, and delete the lock only if this run created it. No multi-line chains.
- Template `staging` → `main` stays on hold until #169 is verified and ported (owner instruction).

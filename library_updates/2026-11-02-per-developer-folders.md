---
title: Move to your own branch and your own task and report folders
status: active
updated: 2026-11-02
created_by: rmValdez
updated_by: []
<<<<<<< HEAD
applied_by: [rmValdez, eyyannnn, As3l]
=======
applied_by: [rmValdez, As3l, Luwijiiiiiiii]
>>>>>>> origin/staging
---

# Move to your own branch and your own task and report folders

## What changed

Each developer now has their own library branch, `docs/<github-username>-<project>-workspace`,
and their own folders: tasks in `tasks/<github-username>/` and daily reports in
`report_summary/<github-username>/YYYY-MM-DD.md`. A verified-done task also opens its pull
requests without asking. Shared branches like `docs/<project>-workspace` are retired.

## Steps for each developer

In each project copy (`<project>-library`) you work in:

1. Run `/resume`. It syncs with `staging` and puts you on
   `docs/<github-username>-<project>-workspace` (created from `staging` if it doesn't exist).
   If you have uncommitted work on the old branch, answer "move it to my branch".
2. Move the tasks and reports **you created** (`created_by` is your login) into your folders,
   fixing every link to them. Your agent can do it: say "move my tasks and reports into my
   login folders". Leave teammates' files and shared tasks where they are.
3. Run `/checkpoint`.

## Done when

`git ls-files` in your project shows none of your tasks directly in a `tasks/` folder and none
of your reports named `YYYY-MM-DD-<login>.md`, and you're on your own branch. Then add your
login to `applied_by` above.

# Library updates

Changes to the library that need a **manual step** from each developer, so every copy and
branch ends up in sync. Rule and skill changes themselves arrive automatically when a copy
syncs with `staging`; an update here exists only for what syncing can't do (moving your own
files, renaming your branch, re-running a setup step).

- **One file per update:** `library_updates/YYYY-MM-DD-<short-title>.md`, from
  [templates/library-update-template.md](../templates/library-update-template.md), written in
  the same pull request as the change that needs it.
- **Pending for you:** an update whose `applied_by` doesn't list your GitHub login.
  `/resume` lists your pending updates before your tasks.
- **Applying one:** do its steps, then add your login to its `applied_by` (never remove
  anyone). The next checkpoint commits it.
- **Done for everyone:** once every developer in this library's project **Team** tables is in
  `applied_by`, the update's creator moves it to [applied/](applied/) (a move, not a delete,
  so the record stays). An update is never deleted, and only its creator moves it.

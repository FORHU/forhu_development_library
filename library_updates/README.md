# Library updates

The development library functions as both the team's shared source of truth and its developer awareness system.

A published library update is not considered successfully communicated until every relevant developer has been notified and has explicitly acknowledged it.

Synchronizing files via `git pull` or `/sync-library` does not constitute acknowledgment. Developers must be explicitly informed about important updates, new specifications, approved plans, task assignments, and architectural changes before beginning or continuing their work.

- **One file per update:** `library_updates/YYYY-MM-DD-<short-title>.md`, from
  [templates/library-update-template.md](../templates/library-update-template.md), written in
  the same pull request as the change that needs it.
- **Mandatory Awareness Gate:** Whenever running `/resume`, `/sync-library`, or `/start-task`, the
  workflow inspects active updates in `library_updates/` against the developer's acknowledged records.
- **Notification Banner:** If unacknowledged updates exist, the workflow halts and displays the
  standardized **NEW PROJECT UPDATE** notification banner detailing the affected project, what changed,
  the canonical specification link, relevant GitHub issues by role/repo, dependencies, and required actions.
- **Developer Acknowledgment Ledger:** Tracked per developer in `library_updates/applied_by/<github-username>.md`
  and in the update document's `applied_by` front matter. Explicit confirmation from the developer is required.
- **Done for everyone:** once every developer in this library's project **Team** tables is in
  `applied_by`, the update's creator moves it to [applied/](applied/) (a move, not a delete,
  so the record stays). An update is never deleted, and only its creator moves it.

---
name: create-issue
description: Creates a GitHub issue (a feature, bug, or chore) in one of this project's registered repositories and adds it to the project's GitHub Project board with a status - drafts it, shows the draft, and creates it only after the user confirms. Use when the user says "create issue", "add an issue/feature to the board", or runs /create-issue, or when /start-task offers to create an issue for a task.
---

# Create an issue

Usage: `/create-issue <title or description>`. Creating an issue and changing a board are
visible to everyone on the project, so nothing is created, added, or edited until the user
confirms the draft. No AI attribution in titles, bodies, or comments.

## Steps

1. **Board.** Read the project README's **Issue tracking** section: the board's owner and
   number, its status mapping, and the default repository for issues. If it says `Pending`, or
   the README has no such section yet (older projects; add it from
   `templates/project-template.md`), find the board before asking:
   - Check which boards the registered repositories are linked to:
     `gh api graphql -f query='{repository(owner:"<owner>",name:"<repo>"){projectsV2(first:10){nodes{number title url closed}}}}'`.
     A board can link many repositories, and a repository can be on many boards. A board
     shared by all of the project's repositories is the likely one; ignore closed boards.
     If a repository is also on its own open board, record it under **Per-repository
     boards** and add its issues to both, unless the developer says otherwise.
   - If none is found, or more than one open board fits, ask the developer which board (if
     any) the project uses; `gh project list --owner <owner>` lists the candidates. Never pick
     one on a guess.
   - Once confirmed, record it in the README's **Issue tracking** section from
     `gh project view <number> --owner <owner>` and
     `gh project field-list <number> --owner <owner>`: the board, and which status option
     matches each task state (planned, in progress, done), using the board's own option names.
     Ask the developer for the mapping if the names are ambiguous. This is a library change,
     committed at the next checkpoint.

   A project may have no board: offer to create one in the standard layout (see
   **New board** below), and only on a yes. If the developer declines, record `None` and skip
   steps 5 and 6.
2. **Repository.** The issue goes in a repository registered in the project's
   **Repositories** table: the one the work belongs to, or the README's default. Ask if
   unclear. Never create issues in an unregistered repository.
3. **Check for duplicates and active locks.** Run `gh issue list --repo <owner>/<repo> --state all --search "<keywords>"` and `node tools/task-lock.mjs list`.
   If a matching issue or active task lock exists, show it and ask whether to link/coordinate instead of creating a duplicate.
4. **Draft and confirm.** Show the user the draft:
   - **Title:** `[<short-repo-name>] <short, specific title>` (for example
     `[api] Validate uploaded file content`), unless the repository's existing issues use
     another style (`gh issue list --repo <owner>/<repo> --limit 10`). A large piece of work
     is a parent issue (such as `Milestone 1: ...`) with sub-issues.
   - **Body:** in the format the repository's recent issues use; otherwise what and why,
     acceptance criteria as a checklist, and links (the task record is in the private
     library, so describe rather than link it).
   - **Labels:** only ones that already exist (`gh label list --repo <owner>/<repo>`), such as
     `enhancement` or `bug`. Never create labels.
   - **Board status:** the option the README maps to `planned` (for example `To-Do`), or
     `in progress` when the work starts now.
   - **Board fields** the board has: Priority (`P0` urgent, `P1` normal, `P2` later), Size
     (`XS` to `XL`), and Area, using the board's own options. Ask if unsure; leave a field
     empty rather than guess.
   - **Parent issue,** if it's part of a larger one.
   - **Assignee:** the developer (`@me`), unless they name someone else or want it
     unassigned.

   Create it only after the user confirms or edits the draft.
5. **Create and add to the board** (and to the repository's own board, if the README lists
   one under **Per-repository boards**; steps 5 and 6 then run for each board).
   - `gh issue create --repo <owner>/<repo> --title "<title>" --body "<body>" [--label <label>] [--assignee @me]`
     prints the issue URL.
   - `gh project item-add <number> --owner <board-owner> --url <issue-url> --format json`
     adds it and returns the item's `id` (adding an issue already on the board returns its
     existing item).
6. **Set the board fields.**
   - `gh project view <number> --owner <board-owner> --format json` gives the board's `id`.
   - `gh project field-list <number> --owner <board-owner> --format json` gives the status
     field's `id` and its options' `id`s.
   - `gh project item-edit --id <item-id> --project-id <board-id> --field-id <field-id> --single-select-option-id <option-id>`,
     once for Status and once for each other field from the draft (Priority, Size, Area).
   - For a sub-issue, link it to its parent:
     `gh api graphql -f query='mutation{addSubIssue(input:{issueId:"<parent node id>",subIssueId:"<issue node id>"}){issue{number}}}'`,
     where `gh issue view <number> --repo <owner>/<repo> --json id` gives each node id.
7. **Record it.** If the issue belongs to a task, add it to the task record's
   **Issues** line in **Status and resume point** as `<repo-name>#<number>` with its URL.
8. **Report** the issue link, the board it was added to, and its status.

## New board

Only when the developer agrees to create one. Every board uses the same kanban layout, so
all projects look and work alike:

- **Layout:** Board (kanban), columns by **Status**: `Backlog`, `Ready`, `In progress`,
  `In review`, `Done`. Status mapping: planned → `Ready`, in progress → `In progress`,
  done → `In review` (`Done` is set when the issue closes or by people).
- **Fields:** `Priority` (`P0`, `P1`, `P2`), `Size` (`XS`, `S`, `M`, `L`, `XL`),
  `Estimate` (number), `Start date` and `Target date`, and `Area` with the project's areas
  (ask the developer). Sub-issue progress, Repository, Milestone, and Labels are built in.
- **Views:** `All`, one per registered repository named by its short name (filter
  `repo:<owner>/<repo>`), and `cross-repo` for the project-level repository if it has one.

Steps:

1. Owner and title: the owner of the project's repositories (the organization, or the
   developer's account) and the project name; confirm both with the developer.
2. If the developer names an existing board to copy (such as one already in this layout),
   `gh project copy <number> --source-owner <owner> --target-owner <owner> --title "<title>"`
   copies its fields and views; then fix the per-repository views' filters and the Area
   options. Otherwise create it: `gh project create --owner <owner> --title "<title>"`, then
   add each field with
   `gh project field-create <number> --owner <owner> --name Priority --data-type SINGLE_SELECT --single-select-options "P0,P1,P2"`
   (and likewise Size and Area; `--data-type NUMBER` for Estimate, `DATE` for the dates).
3. Link each registered repository: `gh project link <number> --owner <owner> --repo <owner>/<repo>`.
4. Set the Status options and the views through the GraphQL API (`gh api graphql`). The
   board's node `id` comes from `gh project view <number> --owner <owner> --format json`, and
   the Status field's `id` and its options' `id`s from `gh project field-list`.
   - **Status options:**
     `mutation{updateProjectV2Field(input:{fieldId:"<status field id>",singleSelectOptions:[{name:"Backlog",color:GRAY,description:"Not started"},{name:"Ready",color:BLUE,description:"Ready to be picked up"},{name:"In progress",color:YELLOW,description:"Being worked on"},{name:"In review",color:PURPLE,description:"In pull request review"},{name:"Done",color:GREEN,description:"Completed"}]}){projectV2Field{... on ProjectV2SingleSelectField{options{id name}}}}}`.
     The list replaces every option. An option sent without its existing `id` is a new
     option, and items in an option left out lose their status, so on a board that already
     has items, pass each kept option's `id` (`{id:"<option id>",name:...}`) and confirm with
     the developer first.
   - **Views:** rename the default view to `All` and create one per registered repository:
     `mutation{createProjectV2View(input:{projectId:"<board id>",name:"<short-repo-name>",layout:BOARD_LAYOUT}){projectV2View{id}}}`,
     then set its filter:
     `mutation{updateProjectV2View(input:{viewId:"<view id>",filter:"repo:<owner>/<repo>"}){projectV2View{name filter}}}`.
     `updateProjectV2View` also takes `name` and `layout`, so it renames the default view and
     fixes a view's filter. A board view's columns follow Status by default; if one doesn't,
     ask the developer to set **Column by: Status** on GitHub, the one setting the API
     doesn't cover.
   - Check the result with `gh project field-list` and
     `gh api graphql -f query='{<user or organization>(login:"<owner>"){projectV2(number:<number>){views(first:20){nodes{name layout filter}}}}}'`,
     then record the board in the README.

## Limits

- Create issues and add or move board items only for this project's board and registered
  repositories, and only when the user asks (here, in `/start-task`, or at a checkpoint for
  issues linked to its tasks).
- Close an issue only when its linked pull request has been merged into `staging`
  (delivered to `staging` means closed; see `AGENTS.md` step 5 and the checkpoint skill's
  step 1). Never close one for any other reason, never reopen, delete, transfer, or lock
  issues, and never edit or remove board items the user didn't ask about.
- `gh` needs the `project` scope for boards: if `gh auth status` doesn't list it, ask the
  user to run `gh auth refresh -s project`.

# Knowledge

Optional collection of technical knowledge that genuinely applies across projects. Add
documents only when a lesson or explanation is reusable; never create content just to fill this
folder. Project-specific information belongs in `workspace_knowledge/`.

## Rules

1. Project-specific facts, implementation details, and decisions belong in that project's
   documentation.
2. Generalizable technical explanations and lessons belong here when they have genuine reuse
   value.
3. Link to canonical shared explanations from project documentation instead of copying them.
4. Remove confidential project details, secrets, and sensitive data before adding reusable
   lessons.
5. Maintain one canonical explanation per topic; update it instead of creating duplicates.
6. Start with flat documents. Create topic subfolders only when a topic has several documents.

Project-specific implementation details belong in `workspace_knowledge/`; general explanations
of how a technology works belong here when useful across projects.

Full rules: [architecture.md](../architecture.md#7-shared-knowledge).

## Topics

| Topic | What it covers |
|---|---|
| [antigravity/](antigravity/README.md) | Antigravity's customization system: rules, skills, plugins, hooks, MCP servers, and JSON configs, and how this library's rules and skills reach it |
| [runbooks/](runbooks/README.md) | Standard engineering procedures: bug investigation, zero-downtime database migrations, and feature delivery pipelines |

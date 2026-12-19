---
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# API local execution isolation (#837)

A shared host policy extracted from seed safety validates effective runtime, Prisma and test database URLs before connections. Production runtime remains supported; remote development requires explicit opt-in. Existing production seed and database marker protections remain. Tests always require a name ending in `_test`. All audited Redis pattern cleanups verify the selected database against REDIS_URL. `pnpm dev` starts nodemon without stopping another process.

## Integration and ownership

API only. No schema or business contract changes. Codex uses local `foxpassportrepublic_codex`, `foxpassportrepublic_test`, Redis `/0`. Claude environments are excluded. Existing PR #826 targets main and contains no conflicting task implementation. Other local branches remain untouched.

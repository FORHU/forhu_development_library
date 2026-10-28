# Active workspace

Where code repositories are cloned for local work. Agent rules are in
[AGENTS.md](../AGENTS.md); full specification in
[architecture.md](../architecture.md#6-active-workspace).

```text
active_workspace/
├── README.md       # this file
├── <doc>.md        # optional shared workspace guidance
└── <repo-name>/    # local Git clone, named exactly like the repository
```

- Files directly in this folder are tracked. Every subdirectory is a clone and is ignored
  (`/active_workspace/*/` in `.gitignore`), so documentation never goes in a subfolder here.
- Each clone keeps its own Git history and follows its own branch and pull request rules.
  Never commit or push in a clone unless the user explicitly asks for that repository
  (usually at a checkpoint). Agents never merge pull requests; the user merges them on GitHub.
- Clone only after verifying the URL, with the user's authorization. If the destination exists,
  inspect it; never overwrite or delete it without explicit authorization.
- Project documentation and task records belong in `workspace_knowledge/`, not here.
- Clones need no agent skills: the library's skills apply. Agents never add skills or other
  agent files to a clone; a clone's own `AGENTS.md` or `CLAUDE.md` stays and is read first.
- Discover a repository once, register it in its project README's Repositories table
  (`workspace_knowledge/<group>/<project>/README.md`), then load selectively.

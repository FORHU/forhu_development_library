#!/usr/bin/env node
/**
 * Claim-Before-Code atomic local task lock manager.
 *
 * Prevents same-machine multi-agent collisions (Claude Code, Codex, Antigravity)
 * using OS-atomic file creation (O_CREAT | O_EXCL via Node's 'wx' flag).
 *
 * LIMITATION: Local locks protect agents sharing the same filesystem only.
 * They are NOT cross-computer distributed locks; pair with GitHub issue/board
 * ownership visibility when online, or document offline limitations explicitly.
 *
 * Two lock targets share one directory:
 *  - Task locks (`<repo>#<id>`): who owns a code task, for its whole life.
 *  - The library lock (`library.lock`): who may run library Git write operations
 *    (pull, merge, switch, commit, push) or read-modify-write a shared library
 *    file (boards, work-split records, daily reports) right now. Hold it only for
 *    that short critical section.
 *
 * Lock order (prevents deadlock): claim task locks first, then the library lock.
 * Never claim a task lock while holding the library lock; the tool refuses
 * (`LOCK_ORDER`). Claim several task locks in sorted task-id order.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

/**
 * Resolve the canonical `<library-root>/active_workspace/.locks` directory even
 * when invoked from inside a nested code clone or git worktree.
 */
export function resolveLockDir(startDir = process.cwd(), overrideDir = process.env.DEVLIB_LOCK_DIR) {
  if (overrideDir) {
    return path.resolve(overrideDir);
  }

  // Walk upward from startDir (and from git common dir if inside a worktree)
  // to find the library root containing `AGENTS.md` and `active_workspace`.
  const candidates = [path.resolve(startDir)];
  try {
    const commonDir = execFileSync("git", ["rev-parse", "--git-common-dir"], {
      cwd: startDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (commonDir) {
      candidates.push(path.resolve(startDir, commonDir, ".."));
    }
  } catch {
    // Not inside a git repo — fall back to upward directory walk.
  }

  for (const base of candidates) {
    let dir = base;
    while (true) {
      const hasAgents = fs.existsSync(path.join(dir, "AGENTS.md"));
      const hasWorkspace = fs.existsSync(path.join(dir, "active_workspace"));
      if (hasAgents && hasWorkspace) {
        return path.join(dir, "active_workspace", ".locks");
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }

  throw new Error(
    `Could not locate library root (AGENTS.md + active_workspace/) from ${startDir}. Set DEVLIB_LOCK_DIR for isolated tests.`,
  );
}

/**
 * Normalize a repository-qualified task identifier (e.g. `fox-passport-republic-api#792`)
 * into a safe filename (`fox-passport-republic-api-792.lock`).
 */
export function lockFileName(taskId) {
  if (!taskId || !/^[^/\s]+#[A-Za-z0-9._-]+$/.test(taskId)) {
    throw new Error(
      `Invalid repository-qualified taskId "${taskId}". Expected "<repo>#<issue-or-id>" (e.g. "fox-passport-republic-api#792").`,
    );
  }
  const safe = taskId.replace("#", "-").replace(/[^A-Za-z0-9._-]/g, "_");
  return `${safe}.lock`;
}

export function lockPathFor(taskId, lockDir) {
  return path.join(lockDir, lockFileName(taskId));
}

export function readLock(lockPath) {
  if (!fs.existsSync(lockPath)) return null;
  const raw = fs.readFileSync(lockPath, "utf8");
  return JSON.parse(raw);
}

/**
 * Atomic exclusive create. On Windows a file another process is deleting reports EPERM, EACCES or
 * EBUSY for a moment instead of EEXIST; retry briefly, then surface a real permission error.
 */
function createExclusive(target, record) {
  for (let attempt = 1; ; attempt++) {
    try {
      return fs.writeFileSync(target, JSON.stringify(record, null, 2) + "\n", { flag: "wx", encoding: "utf8" });
    } catch (err) {
      if (process.platform !== "win32" || attempt === 20 || !["EPERM", "EACCES", "EBUSY"].includes(err.code)) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10);
    }
  }
}

export function claimLock({
  taskId,
  agent,
  branch,
  worktree,
  githubSynced = false,
  note = "",
  scope = null,
  owner = null,
  lockDir,
}) {
  if (!agent || !branch || !worktree) {
    throw new Error("claim requires --task, --agent, --branch, and --worktree");
  }
  const [repo] = taskId.split("#");
  const library = safeRead(libraryLockPath(lockDir));
  if (library && library.agent === agent) {
    return {
      ok: false,
      status: "LOCK_ORDER",
      existing: library,
      message:
        "Release the library lock before claiming a task lock: task locks come first, then the library lock, held only for a short critical section.",
    };
  }
  fs.mkdirSync(lockDir, { recursive: true });
  const target = lockPathFor(taskId, lockDir);
  const record = {
    taskId,
    repo,
    agent,
    branch,
    worktree,
    acquiredAt: new Date().toISOString(),
    status: "active",
    githubSynced: Boolean(githubSynced),
    ...(owner ? { owner } : {}),
    ...(scope ? { scope } : {}),
    ...(note ? { note } : {}),
  };

  try {
    createExclusive(target, record);
    return { ok: true, status: "ACQUIRED", lockPath: target, record };
  } catch (err) {
    if (err && err.code === "EEXIST") {
      let existing = null;
      try {
        existing = readLock(target);
      } catch {
        existing = { status: "in-flight-write" };
      }
      return { ok: false, status: "COLLISION", lockPath: target, existing };
    }
    throw err;
  }
}

export function releaseLock({ taskId, agent, lockDir }) {
  if (!agent) throw new Error("release requires --task and --agent");
  const target = lockPathFor(taskId, lockDir);
  if (!fs.existsSync(target)) {
    return { ok: false, status: "NOT_FOUND", lockPath: target };
  }
  const existing = readLock(target);
  if (existing.agent !== agent) {
    return {
      ok: false,
      status: "NOT_OWNER",
      lockPath: target,
      existing,
      message: `Lock for ${taskId} is held by "${existing.agent}", not "${agent}". Use authorized handoff to transfer ownership.`,
    };
  }
  fs.unlinkSync(target);
  return { ok: true, status: "RELEASED", lockPath: target, previous: existing };
}

/**
 * Explicit owner-authorized stale-lock recovery or handoff.
 * Never auto-deletes a lock based on age alone.
 */
export function handoffLock({
  taskId,
  fromAgent,
  toAgent,
  authorizedBy,
  branch,
  worktree,
  note = "",
  scope = null,
  lockDir,
}) {
  if (!fromAgent || !toAgent || !authorizedBy || !branch || !worktree) {
    throw new Error(
      "handoff requires --task, --from, --to, --authorized-by, --branch, and --worktree",
    );
  }
  const target = lockPathFor(taskId, lockDir);
  if (!fs.existsSync(target)) {
    return { ok: false, status: "NOT_FOUND", lockPath: target };
  }
  const existing = readLock(target);
  if (existing.agent !== fromAgent) {
    return {
      ok: false,
      status: "OWNER_MISMATCH",
      lockPath: target,
      existing,
      message: `Expected holder "${fromAgent}", found "${existing.agent}".`,
    };
  }
  if (existing.owner && existing.owner !== authorizedBy) {
    return {
      ok: false,
      status: "NOT_AUTHORIZED",
      lockPath: target,
      existing,
      message: `Only the task owner "${existing.owner}" can authorize this handoff, not "${authorizedBy}".`,
    };
  }
  const [repo] = taskId.split("#");
  const updated = {
    taskId,
    repo,
    agent: toAgent,
    branch,
    worktree,
    acquiredAt: new Date().toISOString(),
    status: "active",
    handoff: {
      from: fromAgent,
      authorizedBy,
      at: new Date().toISOString(),
      previousAcquiredAt: existing.acquiredAt,
    },
    ...(existing.owner ? { owner: existing.owner } : {}),
    ...(scope ? { scope } : existing.scope ? { scope: existing.scope } : {}),
    ...(note ? { note } : {}),
  };
  const tmp = `${target}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(updated, null, 2) + "\n", {
    flag: "wx",
    encoding: "utf8",
  });
  fs.renameSync(tmp, target);
  return { ok: true, status: "HANDED_OFF", lockPath: target, record: updated };
}

export function listLocks(lockDir) {
  if (!fs.existsSync(lockDir)) return [];
  return fs
    .readdirSync(lockDir)
    .filter((f) => f.endsWith(".lock"))
    .sort()
    .map((f) => {
      const full = path.join(lockDir, f);
      try {
        const lock = readLock(full);
        return { file: f, ...lock, ...(isStale(lock) ? { stale: true } : {}) };
      } catch {
        return { file: f, status: "unreadable" };
      }
    });
}

// ---------------------------------------------------------------------------
// Library lock: serializes library Git writes and shared-file edits.
// ---------------------------------------------------------------------------

export const LIBRARY_LOCK_FILE = "library.lock";
export const DEFAULT_LIBRARY_TTL_MINUTES = 30;

export function libraryLockPath(lockDir) {
  return path.join(lockDir, LIBRARY_LOCK_FILE);
}

function safeRead(lockPath) {
  try {
    return readLock(lockPath);
  } catch {
    return { status: "in-flight-write" };
  }
}

/** A lock past its `expiresAt` is stale: report it and escalate; never break it. */
export function isStale(lock, now = Date.now()) {
  return Boolean(lock && lock.expiresAt && Date.parse(lock.expiresAt) <= now);
}

function staleMessage(lock) {
  return `Library lock held by "${lock.agent}" for "${lock.op}" expired at ${lock.expiresAt}. Do not break it: ask the owner to authorize a handoff.`;
}

function expiry(ttlMinutes) {
  const minutes = Number(ttlMinutes ?? DEFAULT_LIBRARY_TTL_MINUTES);
  if (!Number.isFinite(minutes) || minutes < 0) throw new Error("--ttl-minutes must be >= 0");
  return new Date(Date.now() + minutes * 60_000).toISOString();
}

export function claimLibraryLock({ agent, op, ttlMinutes, lockDir }) {
  if (!agent || !op) throw new Error("library claim requires --agent and --op");
  fs.mkdirSync(lockDir, { recursive: true });
  const target = libraryLockPath(lockDir);
  const record = {
    target: "library",
    agent,
    op,
    acquiredAt: new Date().toISOString(),
    expiresAt: expiry(ttlMinutes),
    status: "active",
    pid: process.pid,
    host: os.hostname(),
  };
  try {
    createExclusive(target, record);
    return { ok: true, status: "ACQUIRED", lockPath: target, record };
  } catch (err) {
    if (err && err.code === "EEXIST") {
      // null: the holder released it between our claim and this read.
      const existing = safeRead(target) ?? { status: "in-flight-write" };
      const stale = isStale(existing);
      return {
        ok: false,
        status: "COLLISION",
        lockPath: target,
        existing,
        heldBySelf: existing.agent === agent,
        ...(stale ? { stale: true, message: staleMessage(existing) } : {}),
      };
    }
    throw err;
  }
}

export function releaseLibraryLock({ agent, lockDir }) {
  if (!agent) throw new Error("library release requires --agent");
  const target = libraryLockPath(lockDir);
  if (!fs.existsSync(target)) return { ok: false, status: "NOT_FOUND", lockPath: target };
  const existing = readLock(target);
  if (existing.agent !== agent) {
    return {
      ok: false,
      status: "NOT_OWNER",
      lockPath: target,
      existing,
      message: `Library lock is held by "${existing.agent}", not "${agent}". Use an owner-authorized handoff.`,
    };
  }
  fs.unlinkSync(target);
  return { ok: true, status: "RELEASED", lockPath: target, previous: existing };
}

/** Owner-authorized transfer (also the only stale-lock recovery path). */
export function handoffLibraryLock({ fromAgent, toAgent, authorizedBy, op, ttlMinutes, lockDir }) {
  if (!fromAgent || !toAgent || !authorizedBy) {
    throw new Error("library handoff requires --from, --to, and --authorized-by");
  }
  const target = libraryLockPath(lockDir);
  if (!fs.existsSync(target)) return { ok: false, status: "NOT_FOUND", lockPath: target };
  const existing = readLock(target);
  if (existing.agent !== fromAgent) {
    return {
      ok: false,
      status: "OWNER_MISMATCH",
      lockPath: target,
      existing,
      message: `Expected holder "${fromAgent}", found "${existing.agent}".`,
    };
  }
  const updated = {
    target: "library",
    agent: toAgent,
    op: op || existing.op,
    acquiredAt: new Date().toISOString(),
    expiresAt: expiry(ttlMinutes),
    status: "active",
    pid: process.pid,
    host: os.hostname(),
    handoff: { from: fromAgent, authorizedBy, at: new Date().toISOString(), previousAcquiredAt: existing.acquiredAt },
  };
  const tmp = `${target}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(updated, null, 2) + "\n", { flag: "wx", encoding: "utf8" });
  fs.renameSync(tmp, target);
  return { ok: true, status: "HANDED_OFF", lockPath: target, record: updated };
}

/** Succeeds only when `agent` holds the library lock. Gate every library Git write on it. */
export function assertLibraryHolder({ agent, lockDir }) {
  if (!agent) throw new Error("assert requires --agent");
  const target = libraryLockPath(lockDir);
  if (!fs.existsSync(target)) return { ok: false, status: "NOT_HELD", lockPath: target };
  const existing = safeRead(target);
  if (existing.agent !== agent) return { ok: false, status: "NOT_OWNER", lockPath: target, existing };
  return { ok: true, status: "HOLDER", lockPath: target, ...(isStale(existing) ? { stale: true, message: staleMessage(existing) } : {}) };
}

/**
 * Read-modify-write a shared file under the library lock. `update(current)`
 * returns the new content. Written to a temp file and renamed over the target,
 * so an interrupted write never leaves a half-written file.
 */
export function updateSharedFile({ file, agent, lockDir, update }) {
  const holder = assertLibraryHolder({ agent, lockDir });
  if (!holder.ok) return holder;
  const current = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const next = update(current);
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, next, { flag: "wx", encoding: "utf8" });
  fs.renameSync(tmp, file);
  return { ok: true, status: "UPDATED", file };
}

function normalizeRepoPath(p) {
  return String(p).replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/+$/, "");
}

/**
 * Path-scoped staging check: every staged path must sit inside one of the
 * agent's allowed paths. Run it before each library commit.
 */
export function verifyStaged({ agent, allow = [], cwd = process.cwd(), lockDir }) {
  const holder = assertLibraryHolder({ agent, lockDir });
  if (!holder.ok) return holder;
  const allowed = [].concat(allow).filter(Boolean).map(normalizeRepoPath);
  if (allowed.length === 0) throw new Error("verify-staged requires at least one --allow <path>");
  const out = execFileSync("git", ["diff", "--cached", "--name-only", "-z"], { cwd, encoding: "utf8" });
  const staged = out.split("\0").filter(Boolean).map(normalizeRepoPath);
  if (staged.length === 0) return { ok: false, status: "NOTHING_STAGED", staged };
  const inside = (f) => allowed.some((a) => f === a || f.startsWith(a + "/"));
  const outside = staged.filter((f) => !inside(f));
  if (outside.length) {
    return {
      ok: false,
      status: "OUTSIDE_SCOPE",
      staged,
      outside,
      message: "Unstage paths you do not own (git restore --staged -- <path>) before committing.",
    };
  }
  return { ok: true, status: "OK", staged };
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      let value = true;
      if (next !== undefined && !next.startsWith("--")) {
        value = next;
        i++;
      }
      if (key in args) {
        args[key] = [].concat(args[key], value);
      } else {
        args[key] = value;
      }
    }
  }
  return args;
}

/**
 * Fails when any allowed path has uncommitted changes (staged, unstaged or
 * untracked). Someone else's unsaved edit in a shared file (a board, a daily
 * report) must stop a library write, not be swept into it.
 */
export function guardClean({ allow = [], cwd = process.cwd() }) {
  const allowed = [].concat(allow).filter(Boolean).map(normalizeRepoPath);
  if (allowed.length === 0) throw new Error("guard-clean requires at least one --allow <path>");
  const out = execFileSync("git", ["status", "--porcelain", "-z", "--untracked-files=all", "--", ...allowed], {
    cwd,
    encoding: "utf8",
  });
  const dirty = out.split("\0").filter(Boolean).map((e) => normalizeRepoPath(e.slice(3)));
  if (dirty.length) {
    return {
      ok: false,
      status: "FOREIGN_CHANGES",
      dirty,
      message:
        "These paths already have uncommitted changes, possibly another agent's work in progress. " +
        "Nothing was run. Ask their owner to commit or discard them; never sweep them into your commit.",
    };
  }
  return { ok: true, status: "CLEAN" };
}

/**
 * Fail-closed library write: the only supported way to run a library Git
 * write or shared-file edit. It claims the library lock and runs `command`
 * only if the claim succeeded. With --allow it first refuses paths that already
 * have uncommitted changes. It always releases through the owner check
 * (never by deleting the file), and only a lock this run acquired.
 *
 * Never compose `claim && edit && commit; release` in a shell: a failed claim
 * stops only the first line, and later lines run unprotected (2026-12-19
 * incident: another agent's unsaved board edit was committed and its lock
 * deleted).
 */
export function runProtected({ agent, op, allow = [], command = [], cwd = process.cwd(), lockDir, ttlMinutes }) {
  if (!Array.isArray(command) || command.length === 0) {
    throw new Error("run requires a command after --, e.g. run --library --agent a --op x -- git commit -m msg");
  }
  const claim = claimLibraryLock({ agent, op, ttlMinutes, lockDir });
  if (!claim.ok) {
    return { ok: false, status: "LOCK_NOT_ACQUIRED", exitCode: 2, claim, message: "Nothing was run." };
  }
  const ours = claim.record.acquiredAt;
  try {
    if ([].concat(allow).filter(Boolean).length) {
      const clean = guardClean({ allow, cwd });
      if (!clean.ok) return { ...clean, exitCode: 6 };
    }
    const res = spawnSync(command[0], command.slice(1), {
      cwd,
      stdio: "inherit",
      env: { ...process.env, TASK_LOCK_AGENT: agent, TASK_LOCK_RUN: "1" },
      shell: false,
    });
    if (res.error) return { ok: false, status: "COMMAND_ERROR", exitCode: 7, message: String(res.error.message) };
    const code = res.status ?? 1;
    return { ok: code === 0, status: code === 0 ? "DONE" : "COMMAND_FAILED", exitCode: code };
  } finally {
    // Release only the lock this run acquired, and only through the owner check.
    const now = safeRead(libraryLockPath(lockDir));
    if (now && now.agent === agent && now.acquiredAt === ours) releaseLibraryLock({ agent, lockDir });
  }
}

function main() {
  const [cmd, ...argv] = process.argv.slice(2);
  // Everything after a standalone `--` is the protected command for `run`.
  const sep = argv.indexOf("--");
  const rest = sep >= 0 ? argv.slice(0, sep) : argv;
  const command = sep >= 0 ? argv.slice(sep + 1) : [];
  const args = parseArgs(rest);
  const lockDir = resolveLockDir(process.cwd(), args["lock-dir"] || process.env.DEVLIB_LOCK_DIR);

  const print = (res, failCode) => {
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.ok ? 0 : failCode);
  };

  if (args.library) {
    if (cmd === "claim") {
      print(claimLibraryLock({ agent: args.agent, op: args.op, ttlMinutes: args["ttl-minutes"], lockDir }), 2);
    }
    if (cmd === "release") print(releaseLibraryLock({ agent: args.agent, lockDir }), 3);
    if (cmd === "handoff") {
      print(
        handoffLibraryLock({
          fromAgent: args.from,
          toAgent: args.to,
          authorizedBy: args["authorized-by"],
          op: args.op,
          ttlMinutes: args["ttl-minutes"],
          lockDir,
        }),
        3,
      );
    }
    if (cmd === "inspect") {
      const lock = fs.existsSync(libraryLockPath(lockDir)) ? safeRead(libraryLockPath(lockDir)) : null;
      console.log(JSON.stringify({ lockPath: libraryLockPath(lockDir), lock, stale: isStale(lock) }, null, 2));
      process.exit(lock ? 0 : 1);
    }
    if (cmd === "assert") print(assertLibraryHolder({ agent: args.agent, lockDir }), 4);
  }

  if (cmd === "run") {
    if (!args.library) throw new Error("run requires --library");
    const res = runProtected({
      agent: args.agent,
      op: args.op,
      allow: args.allow,
      command,
      cwd: args.cwd || process.cwd(),
      lockDir,
      ttlMinutes: args["ttl-minutes"],
    });
    if (!res.ok) console.error(JSON.stringify(res, null, 2));
    process.exit(res.exitCode);
  }

  if (cmd === "guard-clean") {
    print(guardClean({ allow: args.allow, cwd: args.cwd || process.cwd() }), 6);
  }

  if (cmd === "verify-staged") {
    print(verifyStaged({ agent: args.agent, allow: args.allow, cwd: args.cwd || process.cwd(), lockDir }), 5);
  }

  if (cmd === "append-line") {
    if (!args.file || typeof args.line !== "string") throw new Error("append-line requires --file and --line");
    print(
      updateSharedFile({
        file: path.resolve(args.file),
        agent: args.agent,
        lockDir,
        update: (current) => current + (current && !current.endsWith("\n") ? "\n" : "") + args.line + "\n",
      }),
      4,
    );
  }

  if (cmd === "claim") {
    const res = claimLock({
      taskId: args.task,
      agent: args.agent,
      branch: args.branch,
      worktree: args.worktree,
      githubSynced: args["github-synced"] === "true" || args["github-synced"] === true,
      note: args.note || "",
      scope: args["scope-repo"] ? { repo: args["scope-repo"], paths: [].concat(args["scope-path"] || []).map(String) } : null,
      owner: args.owner || null,
      lockDir,
    });
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.ok ? 0 : 2);
  }

  if (cmd === "release") {
    const res = releaseLock({ taskId: args.task, agent: args.agent, lockDir });
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.ok ? 0 : 3);
  }

  if (cmd === "handoff") {
    const res = handoffLock({
      taskId: args.task,
      fromAgent: args.from,
      toAgent: args.to,
      authorizedBy: args["authorized-by"],
      branch: args.branch,
      worktree: args.worktree,
      note: args.note || "",
      scope: args["scope-repo"] ? { repo: args["scope-repo"], paths: [].concat(args["scope-path"] || []).map(String) } : null,
      lockDir,
    });
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.ok ? 0 : 3);
  }

  if (cmd === "inspect") {
    const target = lockPathFor(args.task, lockDir);
    const existing = readLock(target);
    console.log(JSON.stringify({ lockPath: target, lock: existing }, null, 2));
    process.exit(existing ? 0 : 1);
  }

  if (cmd === "init") {
    // Creating the directory is what makes "no locks" a known fact on a new machine.
    fs.mkdirSync(lockDir, { recursive: true });
    print({ ok: true, status: "READY", lockDir }, 1);
  }

  if (cmd === "list") {
    let locks;
    try {
      fs.readdirSync(lockDir);
      locks = listLocks(lockDir);
    } catch (err) {
      const hint = err.code === "ENOENT" ? "If no agent has used this library yet, run: node tools/task-lock.mjs init" : "Fix access to the lock directory.";
      print({ ok: false, status: "INVENTORY_UNKNOWN", known: false, lockDir, locks: null, message: `Lock inventory unavailable (${err.code}); this does not mean there are no locks. ${hint}` }, 8);
    }
    console.log(JSON.stringify({ lockDir, known: true, locks }, null, 2));
    process.exit(0);
  }

  console.error(
    "Usage: node tools/task-lock.mjs <init|claim|release|handoff|inspect|list> [--library] [options]\n" +
      "       node tools/task-lock.mjs assert --library --agent <agent>\n" +
      "       node tools/task-lock.mjs run --library --agent <agent> --op <what> [--allow <path>...] -- <command> [args...]\n" +
      "       node tools/task-lock.mjs guard-clean --allow <path> [--allow <path>...]\n" +
      "       node tools/task-lock.mjs verify-staged --agent <agent> --allow <path> [--allow <path>...]\n" +
      "       node tools/task-lock.mjs append-line --agent <agent> --file <path> --line <text>",
  );
  process.exit(1);
}

if (process.argv[1] &&
    (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` ||
      process.argv[1].endsWith("task-lock.mjs"))) {
  main();
}

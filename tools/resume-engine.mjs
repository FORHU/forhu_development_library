import { createHash, randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { closeSync, openSync, readFileSync, rmSync, writeSync } from "node:fs";
import { mkdir, open, readFile, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { canonicalPath, pathKey, pathsOverlap, repositoriesFor, repositoryIdentity, sanitizeRemoteIdentity, scopesOverlap } from "./resume-scope.mjs";

export { sanitizeRemoteIdentity, scopesOverlap };
export { readCheckpoint, resolveCheckpoint, writeCheckpoint } from "./resume-checkpoint.mjs";

export const MODES = Object.freeze(["NORMAL", "OFFLINE", "READ_ONLY", "BLOCKED"]);

const INSPECT = ["inspect", "writeLocalCheckpoint"];
const LOCAL_WORK = [...INSPECT, "claimTaskLock", "editRepository", "commit"];
const CAPABILITIES = Object.freeze({
  NORMAL: [...LOCAL_WORK, "updateTaskRecord", "writeSharedCheckpoint", "push", "createPR", "handoff"],
  OFFLINE: LOCAL_WORK,
  READ_ONLY: INSPECT,
  BLOCKED: INSPECT,
});

/** What a mode permits. Merge, deploy and release are in no mode: they always belong to the owner. */
export function capabilitiesFor(mode) {
  return Object.fromEntries(CAPABILITIES.NORMAL.map((operation) => [operation, Boolean(CAPABILITIES[mode]?.includes(operation))]));
}

export function assertCapability(mode, operation) {
  if (!CAPABILITIES[mode]?.includes(operation)) throw new Error(`${mode} does not permit ${operation}`);
}

export function classifyMode({ localStateKnown, ownershipKnown, lockInventoryKnown, fetchOk, githubOk, actionableLocalWork }) {
  // Uncertainty first: an unknown lock inventory also empties the queue, and must not read as "no work".
  if (!localStateKnown || !ownershipKnown || !lockInventoryKnown) return "READ_ONLY";
  if (!actionableLocalWork) return "BLOCKED";
  if (!fetchOk || !githubOk) return "OFFLINE";
  return "NORMAL";
}

export function blockerFingerprint({ code, taskId = "", scope = "", revision = "" }) {
  return createHash("sha256").update([code, taskId, scope, revision].join("\0")).digest("hex").slice(0, 24);
}

export async function retryBounded(operation, { maxAttempts = 2, delayMs = 200, sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)) } = {}) {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 5) throw new Error("maxAttempts must be from 1 to 5");
  let error;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try { return { ok: true, value: await operation(attempt), attempts: attempt }; }
    catch (caught) { error = caught; if (attempt < maxAttempts) await sleep(delayMs * attempt); }
  }
  return { ok: false, error, attempts: maxAttempts };
}

export function updateProgressState(previous = {}, { progressKey, blockerKey, noProgressLimit = 3 }) {
  const same = previous.progressKey === progressKey;
  const repeats = same ? (previous.noProgressCount ?? 0) + 1 : 0;
  const sameBlocker = Boolean(blockerKey && previous.blockerKey === blockerKey);
  return {
    progressKey,
    blockerKey: blockerKey ?? null,
    noProgressCount: repeats,
    suppressDuplicateBlocker: sameBlocker,
    noProgress: repeats >= noProgressLimit,
  };
}

/** `context`: { repositories, developer }. Discovered repositories let links and absolute paths resolve. */
export function lockConflict(candidate, lockRecords, agent, context = {}) {
  const scoped = { repositories: context.repositories, checkout: candidate.workspace?.path };
  for (const record of lockRecords) {
    const own = record.status === "readable" && record.agent === agent && (!record.owner || !context.developer || sameLogin(record.owner, context.developer));
    if (own || !scopesOverlap(candidate.scope, record.scope, scoped)) continue;
    if (record.status !== "readable") return { blocked: true, reason: `lock_${record.status}`, lock: record.file };
    return { blocked: true, reason: "conflicting_lock", lock: record.file, agent: record.agent };
  }
  return { blocked: false };
}

const sameLogin = (a, b) => Boolean(a && b) && String(a).toLowerCase() === String(b).toLowerCase();

function delegationStatus(task, now) {
  const { authorizedBy, expires } = task.delegation;
  if (!sameLogin(authorizedBy, task.owner)) return "delegation_unauthorized";
  if (!expires) return "valid";
  const end = Date.parse(expires) + (/^\d{4}-\d{2}-\d{2}$/.test(expires) ? 86_400_000 : 0); // a date includes that day
  return end > now ? "valid" : "delegation_expired";
}

/**
 * Three independent checks: the human owner, the runtime agent, and any delegation of either role.
 * Only the owner can delegate, and delegating one role never grants the other.
 */
export function authorizeTask(task, { agent, developer, responsibilities = [], now = Date.now() }) {
  const delegated = (role, holder) => (task.delegation?.[role] && sameLogin(task.delegation[role], holder) ? delegationStatus(task, now) : null);
  const verdict = (reason) => ({ ok: !reason, reason });

  let owner = null;
  if (!task.owner) owner = developer === undefined ? null : "owner_missing";
  else if (developer === undefined) owner = "owner_unverified";
  else if (!sameLogin(task.owner, developer)) { const status = delegated("developer", developer); owner = status === "valid" ? null : status ?? "owner_mismatch"; }

  let assignment = null;
  const assigned = [].concat(task.assignedAgent ?? []).filter(Boolean);
  if (assigned.length && !assigned.includes(agent)) { const status = delegated("agent", agent); assignment = status === "valid" ? null : status ?? "agent_mismatch"; }

  const wanted = task.responsibilities ?? [];
  const matches = wanted.some((item) => responsibilities.includes(item)) || (assigned.length > 0 && !wanted.length);
  const checks = { owner: verdict(owner), agent: verdict(assignment), responsibility: verdict(matches ? null : "agent_mismatch") };
  return { ...checks, reason: owner ?? assignment ?? checks.responsibility.reason };
}

const REVIEW_STATES = ["in review", "awaiting review", "pending review"];

/** `exclude` maps task ids to the reason this session no longer offers them. */
export function selectNextTask(tasks, { agent, developer, responsibilities = [], allowedPaths = [], excludedPaths = [], priorityOverrides = {}, locks = [], previousTaskId = null, repositories = [], exclude = new Map(), now } = {}) {
  const candidates = tasks.map((task) => {
    const status = String(task.status ?? "").trim().toLowerCase();
    const authorization = authorizeTask(task, { agent, developer, responsibilities, now });
    const roots = [task.workspace?.path, ...repositoriesFor(task.scope?.repo ?? "", repositories).map((repo) => repo.root)].filter(Boolean);
    const paths = (task.scope?.paths ?? []).map((item) => canonicalPath(item, roots));
    const touches = (list) => paths.some((item) => list.some((other) => pathsOverlap(item, canonicalPath(other, roots))));
    const dependenciesReady = (task.dependencies ?? []).every((id) => tasks.some((item) => item.id === id && item.status === "done"));
    let reason = null, conflict = { blocked: false };
    if (REVIEW_STATES.includes(status)) reason = "awaiting_review";
    else if (!["in progress", "blocked"].includes(status)) reason = "not_open";
    else if (authorization.reason) reason = authorization.reason;
    else if (exclude.has(task.id)) reason = exclude.get(task.id);
    else if (excludedPaths.length && touches(excludedPaths)) reason = "excluded_path";
    else if (allowedPaths.length && !touches(allowedPaths)) reason = "path_not_assigned";
    else if (!dependenciesReady) reason = "dependency_blocked";
    else if (status === "blocked") reason = "task_blocked";
    else if (task.workspaceVerified === false) reason = task.workspaceReason ?? "workspace_unverified";
    else { conflict = lockConflict(task, locks, agent, { repositories, developer }); if (conflict.blocked) reason = conflict.reason; }
    return { task, eligible: !reason, reason, conflict };
  });
  const rank = (task) => priorityOverrides[task.id] ?? task.priority ?? 0;
  const eligible = candidates.filter((item) => item.eligible).sort((a, b) => Number(b.task.id === previousTaskId) - Number(a.task.id === previousTaskId) || rank(b.task) - rank(a.task) || (a.task.createdAt ?? "").localeCompare(b.task.createdAt ?? ""));
  return { selected: eligible[0]?.task ?? null, eligible: eligible.map((item) => item.task), skipped: candidates.filter((item) => !item.eligible).map(({ task, reason, conflict }) => ({ id: task.id, reason, lock: conflict?.lock })) };
}

const gitText = (dir, args) => new Promise((resolve) => {
  execFile("git", ["-C", dir, ...args], { encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024 }, (error, stdout) => resolve(error ? null : stdout.trim()));
});

async function describeRepository(root) {
  const [branch, sha, status, remote, list] = await Promise.all([["branch", "--show-current"], ["rev-parse", "HEAD"], ["status", "--porcelain"], ["remote", "get-url", "origin"], ["worktree", "list", "--porcelain"]].map((args) => gitText(root, args)));
  const worktrees = (list ?? "").split(/\r?\n\r?\n/).filter(Boolean).map((block) => Object.fromEntries(block.split(/\r?\n/).map((line) => { const i = line.indexOf(" "); return i < 0 ? [line, true] : [line.slice(0, i), line.slice(i + 1)]; })));
  return { root, branch: branch || "detached", sha: sha ?? "unknown", dirty: status === null || status !== "", remote: remote ? sanitizeRemoteIdentity(remote) : "", worktrees };
}

/** Every Git checkout at or below `root`. A checkout does not hide the ones nested inside it. */
export async function discoverWorkspaces(root, { maxDepth = 4 } = {}) {
  const start = path.resolve(root);
  const tops = [];
  const top = await gitText(start, ["rev-parse", "--show-toplevel"]);
  if (top) tops.push(path.resolve(top));
  let level = [start];
  for (let depth = 0; level.length && depth <= maxDepth; depth += 1) {
    const listed = await Promise.all(level.map(async (dir) => ({ dir, entries: await readdir(dir, { withFileTypes: true }).catch(() => []) })));
    for (const { dir, entries } of listed) if (entries.some((entry) => entry.name === ".git")) tops.push(dir);
    level = listed.flatMap(({ dir, entries }) => entries.filter((entry) => entry.isDirectory() && ![".git", "node_modules", ".locks"].includes(entry.name)).map((entry) => path.join(dir, entry.name)));
  }
  const unique = [...new Map(tops.map((dir) => [pathKey(dir), dir])).values()];
  const repositories = await Promise.all(unique.map(describeRepository));
  if (top) repositories[0].libraryRoot = true;
  return repositories;
}

/**
 * A lock filename is `<repo>-<id>.lock` and both parts may contain hyphens, so the repository is
 * certain only when there is exactly one hyphen and no replaced character ("_").
 */
function scopeFromFileName(file) {
  if (file.toLowerCase() === "library.lock") return { repo: "library", paths: [] };
  const repo = file.match(/^([A-Za-z0-9.]+)-[A-Za-z0-9._]+\.lock$/i)?.[1];
  return repo ? { repo, paths: [] } : null;
}

/** `known: false` means the inventory could not be read, which is never the same as "no locks". */
export async function readLockInventory(lockDir) {
  let names;
  try { names = (await readdir(lockDir)).filter((name) => /\.lock$/i.test(name)); }
  catch (error) { return { known: false, records: [{ file: lockDir, status: error.code === "ENOENT" ? "inventory_missing" : "inventory_unreadable", scope: null }] }; }
  const records = await Promise.all(names.map(async (file) => {
    try {
      const parsed = JSON.parse(await readFile(path.join(lockDir, file), "utf8"));
      const scope = parsed.scope ?? (parsed.repo ? { repo: parsed.repo, paths: parsed.paths } : parsed.target === "library" ? scopeFromFileName("library.lock") : null);
      return { file, status: "readable", agent: parsed.agent, owner: parsed.owner, scope, taskId: parsed.taskId, branch: parsed.branch, worktree: parsed.worktree };
    } catch { return { file, status: "unreadable", scope: scopeFromFileName(file) }; }
  }));
  return { known: true, records };
}

/** Repository identity is checked first; path, branch and SHA only choose among its checkouts. */
export function validateWorkspace(task, repositories) {
  const name = task.scope?.repo ?? task.repo;
  if (!name) return { ok: false, reason: "repository_identity_not_recorded" };
  const matching = repositoriesFor(name, repositories);
  if (!matching.length) return { ok: false, reason: "repository_not_found_or_identity_mismatch" };
  const identities = new Set(matching.map((repo) => { const id = repositoryIdentity(repo.remote || repo.root); return `${id?.host}/${id?.owner}/${id?.name}`; }));
  if (identities.size > 1) return { ok: false, reason: "repository_identity_ambiguous" };
  const all = [...new Map(matching.flatMap((repo) => repo.worktrees).filter((item) => !item.prunable && !item.bare).map((item) => [pathKey(item.worktree), { path: path.resolve(item.worktree), branch: String(item.branch ?? "").replace(/^refs\/heads\//, ""), sha: item.HEAD ?? "" }])).entries()];
  const identity = matching[0].remote;
  if (!task.worktree && !task.branch && !task.verifiedSha) return { ok: true, source: "not_recorded", identity, ...(all.length === 1 ? all[0][1] : {}) };
  const exact = task.worktree ? all.find(([id]) => id === pathKey(task.worktree)) : null;
  const match = (exact ? [exact] : all).map(([, item]) => item).find((item) => (!task.branch || item.branch === task.branch) && (!task.verifiedSha || item.sha === task.verifiedSha));
  return match ? { ok: true, ...match, identity, recordedPathFound: Boolean(exact) } : { ok: false, reason: "workspace_missing_or_revision_mismatch" };
}

/** Tasks live in `tasks/<login>/`, so the folder names the owner when the record does not. */
function folderOwner(file) {
  const parts = path.resolve(file).split(path.sep);
  const index = parts.lastIndexOf("tasks");
  return index >= 0 && index < parts.length - 2 ? parts[index + 1] : null;
}

export async function readTaskFiles(dir) {
  const out = [];
  async function walk(current) {
    let entries;
    try { entries = await readdir(current, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const file = path.join(current, entry.name);
      if (entry.isDirectory()) await walk(file);
      else if (entry.isFile() && entry.name.endsWith(".md")) {
        const task = parseTask(await readFile(file, "utf8"), file);
        if (task) out.push(task);
      }
    }
  }
  await walk(dir);
  return out;
}

export function parseTask(raw, file) {
  const head = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!head) return null;
  const value = (key) => {
    const text = head[1].match(new RegExp(`^${key}:[ \\t]*(.+)$`, "m"))?.[1]?.trim();
    const quoted = text?.match(/^(['"])(.*?)\1/);
    return (quoted ? quoted[2] : text?.replace(/(^|\s+)#.*$/, "")) || undefined;
  };
  const list = (key) => (value(key) ?? "").replace(/^\[|\]$/g, "").split(",").map((item) => item.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean);
  const body = raw.slice(head[0].length);
  const line = (label) => body.match(new RegExp(`^- \\*\\*${label}:\\*\\*[ \\t]*([^\\r\\n]+)`, "m"))?.[1]?.trim();
  const assigned = value("assigned_agent");
  const delegation = { agent: value("delegated_agent"), developer: value("delegated_developer"), authorizedBy: value("delegation_authorized_by"), expires: value("delegation_expires") };
  return {
    id: value("id") ?? path.basename(file, ".md"), file, title: value("title") ?? null, issue: value("issue") ?? null,
    status: value("state") ?? line("State") ?? value("status"),
    owner: value("owner") ?? folderOwner(file), assignedAgent: assigned?.startsWith("[") ? list("assigned_agent") : assigned,
    delegation: delegation.agent || delegation.developer ? delegation : null,
    responsibilities: list("responsibilities"), dependencies: list("dependencies"), priority: Number(value("priority") ?? 0) || 0, createdAt: value("created") ?? "",
    openPR: value("open_pr") ?? null, prMode: value("pr_mode") ?? line("PR mode")?.match(/^(auto|manual|none)\b/)?.[1] ?? "auto",
    worktree: value("worktree") ?? null, branch: value("branch") ?? null, verifiedSha: value("verified_sha") ?? null,
    handoffTo: value("handoff_to") ?? null, handoffResponsibility: value("handoff_responsibility") ?? null,
    scope: { repo: value("repo") ?? "library", paths: list("paths") },
  };
}

function pidAlive(pid) {
  if (!Number.isInteger(pid) || pid < 1) return false;
  try { process.kill(pid, 0); return true; } catch (error) { return error.code === "EPERM"; }
}

/**
 * `newToken` lets the caller register cleanup for the token before the lease exists. The lease is
 * created synchronously so that a signal cannot arrive between creating the file and writing it.
 */
export async function acquireSession(lockDir, { agent, developer, token: existingToken = null, newToken = randomUUID(), recover = false, authorizedBy = null }) {
  await mkdir(lockDir, { recursive: true });
  const file = path.join(lockDir, `session-${agent}.json`);
  const guard = path.join(lockDir, `.recover-${agent}.guard`);
  const create = () => {
    const handle = openSync(file, "wx");
    try { writeSync(handle, JSON.stringify({ agent, developer, pid: process.pid, host: os.hostname(), token: newToken, startedAt: new Date().toISOString() })); }
    catch (error) { closeSync(handle); rmSync(file, { force: true }); throw error; }
    closeSync(handle);
    return { ok: true, token: newToken, file };
  };
  try { return create(); }
  catch (error) {
    if (error.code !== "EEXIST") throw error;
    if (existingToken) {
      try {
        const existing = JSON.parse(await readFile(file, "utf8"));
        if (existing.agent === agent && existing.developer === developer && existing.token === existingToken) return { ok: true, token: existingToken, file, resumed: true };
      } catch { }
    }
  }
  if (!recover) return { ok: false, reason: "session_already_active", file };
  if (!authorizedBy || authorizedBy !== developer) return { ok: false, reason: "session_recovery_authorization_required", file };
  let guardHandle;
  try { guardHandle = await open(guard, "wx"); }
  catch (error) { if (error.code === "EEXIST") return { ok: false, reason: "session_recovery_in_progress", file }; throw error; }
  try {
    let old = null;
    try { old = JSON.parse(await readFile(file, "utf8")); } catch { }
    // Nothing proves who held an unreadable lease, or that the holder is gone.
    if (!old) return { ok: false, reason: "session_lease_unreadable", file };
    if (old.agent !== agent || old.developer !== developer) return { ok: false, reason: "session_owner_mismatch", file };
    if (old.host !== os.hostname() || pidAlive(old.pid)) return { ok: false, reason: "previous_session_may_be_active", file };
    await rm(file, { force: true });
    return create();
  } finally {
    await guardHandle.close();
    await rm(guard, { force: true });
  }
}

/** Synchronous so that exit and signal handlers can use it. Only the matching token releases. */
export function releaseSessionSync(lockDir, { agent, token }) {
  const file = path.join(lockDir, `session-${agent}.json`);
  try {
    const current = JSON.parse(readFileSync(file, "utf8"));
    if (!token || current.agent !== agent || current.token !== token) return false;
    rmSync(file);
    return true;
  } catch { return false; }
}

export async function releaseSession(lockDir, identity) {
  return releaseSessionSync(lockDir, identity);
}

/** Release the lease when the process exits or is interrupted. Returns a function that cancels it. */
export function releaseSessionOnExit(lockDir, identity, beforeExit = () => { }) {
  const release = () => releaseSessionSync(lockDir, identity);
  const handlers = Object.entries({ SIGHUP: 1, SIGINT: 2, SIGTERM: 15 }).map(([signal, number]) => [signal, () => { try { beforeExit(); } finally { release(); process.exit(128 + number); } }]);
  for (const [signal, handler] of handlers) process.once(signal, handler);
  process.once("exit", release);
  return () => { process.off("exit", release); for (const [signal, handler] of handlers) process.off(signal, handler); };
}

export function executionReport({ mode, selected, skipped, fetchAttempts, githubAvailable, checkpoint }) {
  return { mode, selected: selected?.id ?? null, skipped, fetchAttempts, githubAvailable, checkpoint };
}


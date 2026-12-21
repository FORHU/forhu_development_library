/**
 * Scheduling passes and the continuous loop.
 *
 * `runPass` selects one task for an interactive agent session, which keeps the lease and calls again.
 * `runContinuous` owns the whole cycle: select, lock, execute, validate, publish, hand off, record,
 * checkpoint, select again. It ends only when nothing actionable remains.
 *
 * `deps` replaces the network edges (probeFetch, probeGithub, gh) and `sleep` in tests.
 */
import { execFile, spawn, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { acquireSession, assertCapability, authorizeTask, blockerFingerprint, capabilitiesFor, classifyMode, discoverWorkspaces, lockConflict, parseTask, readCheckpoint, readLockInventory, readTaskFiles, releaseSession, releaseSessionOnExit, retryBounded, selectNextTask, updateProgressState, validateWorkspace, writeCheckpoint } from "./resume-engine.mjs";
import { writeAtomic } from "./resume-checkpoint.mjs";
import { filesOutsideScope, repositoryIdentity } from "./resume-scope.mjs";
import { claimLibraryLock, claimLock, handoffLock, lockFileName, releaseLibraryLock, releaseLock } from "./task-lock.mjs";

const PROTECTED = new Set(["staging", "main", "master"]);
const PROBE_TTL_MS = 5 * 60_000;
const REQUIRED = ["root", "project", "agent", "developer", "responsibilities", "tasks", "checkpoint-dir", "shared-checkpoint-dir", "locks"];

// ---- Processes -------------------------------------------------------------------------------

function run(command, args, { cwd, timeout = 60_000 } = {}) {
  return new Promise((resolve, reject) => {
    execFile(command, args, { cwd, timeout, encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } }, (error, stdout, stderr) => (error ? reject(new Error((stderr || error.message).trim())) : resolve(stdout.trim())));
  });
}

const children = new Set();
function killTree(child) {
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
  else try { process.kill(-child.pid, "SIGKILL"); } catch { child.kill("SIGKILL"); }
}

/** Run a configured command in the task's workspace. The task is described by environment variables. */
function runInWorkspace([command, ...args], { cwd, env, timeout }) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"], windowsHide: true, detached: process.platform !== "win32" });
    let stdout = "", stderr = "", timedOut = false;
    children.add(child);
    const timer = setTimeout(() => { timedOut = true; killTree(child); }, timeout);
    child.stdout.on("data", (chunk) => (stdout = (stdout + chunk).slice(-1_000_000)));
    child.stderr.on("data", (chunk) => (stderr = (stderr + chunk).slice(-4_000)));
    const finish = (exitCode, detail) => { clearTimeout(timer); children.delete(child); resolve({ exitCode, stdout, detail: timedOut ? "timed out" : detail }); };
    child.on("error", (error) => finish(-1, error.message));
    child.on("close", (code) => finish(code ?? -1, stderr.trim()));
  });
}

// ---- Evidence --------------------------------------------------------------------------------

async function probe(args, deps) {
  const attempt = (skip, operation) => (skip ? { ok: false, attempts: 0 } : retryBounded(operation, { maxAttempts: 2, delayMs: 100, ...(deps.sleep ? { sleep: deps.sleep } : {}) }));
  const github = async () => {
    const login = await run("gh", ["api", "user", "--jq", ".login"], { timeout: 5_000 });
    if (login.toLowerCase() !== args.developer.toLowerCase()) throw new Error("GitHub login does not match the developer");
  };
  const [fetch, identity] = await Promise.all([
    attempt(args["skip-fetch"], deps.probeFetch ?? (() => run("git", ["-C", args.root, "fetch", "origin"], { timeout: 7_000 }))),
    attempt(args["skip-github"], deps.probeGithub ?? github),
  ]);
  return { fetch, github: identity, at: Date.now() };
}

async function configuredIdentity(root, developer) {
  const saved = await run("git", ["-C", root, "config", "--get", "codex.resumeDeveloper"]).catch(() => "");
  return saved.toLowerCase() === developer.toLowerCase();
}

const checkpointPaths = (args) => {
  const local = path.resolve(args["checkpoint-dir"], "local", args.project);
  return { sharedPath: path.resolve(args["shared-checkpoint-dir"], `${args.agent}.json`), localPath: path.join(local, `${args.agent}.json`), conflictPath: path.join(local, `${args.agent}.conflict.json`), unrecordedPath: path.join(local, `${args.agent}.unrecorded.json`) };
};

/** Results that passed validation but are not yet in the shared record. Local to this machine. */
async function readUnrecorded(file) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch (error) { if (error.code === "ENOENT") return []; throw error; }
}

/** One read of all evidence, the resulting mode, and the task it allows. */
async function evaluate(args, probes, { exclude = new Map(), previousTaskId, unrecorded = [] } = {}) {
  const config = JSON.parse(await readFile(path.resolve(args.responsibilities), "utf8"));
  const profile = config.agents?.[args.agent];
  if (!profile) return { reason: "agent_profile_missing" };
  const files = checkpointPaths(args);
  const [inventory, repositories, rawTasks, checkpoint, identityConfigured] = await Promise.all([
    readLockInventory(path.resolve(args.locks)), discoverWorkspaces(args.root), readTaskFiles(path.resolve(args.tasks)),
    readCheckpoint(files.sharedPath, files.localPath, { expect: { project: args.project, agent: args.agent, developer: args.developer } }),
    configuredIdentity(args.root, args.developer),
  ]);
  const tasks = rawTasks.map((task) => { const workspace = validateWorkspace(task, repositories); return workspace.ok ? { ...task, workspace } : { ...task, workspaceVerified: false, workspaceReason: workspace.reason }; });
  // A task record or an unverified checkpoint naming this login proves nothing about who is running.
  const identityVerified = probes.github.ok || identityConfigured || (checkpoint.local?.identityVerified === true && String(checkpoint.local.developer).toLowerCase() === args.developer.toLowerCase());
  const known = { localStateKnown: identityVerified && repositories.length > 0, ownershipKnown: config.project === args.project, lockInventoryKnown: inventory.known, fetchOk: probes.fetch.ok, githubOk: probes.github.ok };
  const environment = classifyMode({ ...known, actionableLocalWork: true });
  const history = checkpoint.data ?? {};
  const options = {
    agent: args.agent, developer: args.developer, responsibilities: profile.responsibilities ?? [], allowedPaths: profile.allowed_paths ?? [], excludedPaths: profile.excluded_paths ?? [],
    priorityOverrides: profile.priority_overrides ?? {}, locks: inventory.records, repositories, previousTaskId: previousTaskId ?? history.activeTask ?? null,
    exclude: new Map([...unrecorded.map((entry) => [entry.task, "validated_not_recorded"]), ...exclude]),
  };
  const result = selectNextTask(tasks, options);
  const inspectOnly = environment === "READ_ONLY" ? result.eligible.map((task) => task.id) : [];
  if (environment === "READ_ONLY") Object.assign(result, { selected: null, eligible: [] });
  return { config, profile, inventory, repositories, tasks, checkpoint, history, identityVerified, known, environment, options, result, inspectOnly, files, probes, mode: classifyMode({ ...known, actionableLocalWork: Boolean(result.selected) }) };
}

const unique = (items, keyOf) => [...new Map(items.map((item) => [keyOf(item), item])).values()];

/** Persist the pass. The environment, not the queue, decides whether the shared copy is writable. */
async function saveCheckpoint(args, view, { base, extra = {} }) {
  const { history, result, tasks, probes, profile, files } = view;
  const state = {
    schemaVersion: 2, project: args.project, agent: args.agent, developer: args.developer, identityVerified: view.identityVerified, responsibilityProfile: profile.responsibilities,
    activeTask: result.selected?.id ?? null,
    lastCompletedTask: tasks.find((task) => task.id === history.activeTask && task.status === "done")?.id ?? history.lastCompletedTask ?? null,
    nextEligibleTasks: result.eligible.slice(1).map((task) => task.id),
    repositories: view.repositories.map(({ root, branch, sha, dirty, remote, worktrees }) => ({ root, branch, sha, dirty, remote, worktrees })),
    openPRs: unique([...(history.openPRs ?? []), ...tasks.filter((task) => task.openPR).map((task) => ({ task: task.id, url: task.openPR }))], (item) => `${item.task} ${item.url}`),
    pendingReviews: history.pendingReviews ?? [], pendingQA: history.pendingQA ?? [], blockers: result.skipped,
    lastSuccessfulSync: probes.fetch.ok ? new Date(probes.at).toISOString() : history.lastSuccessfulSync ?? null,
    executionMode: view.mode, githubVerified: probes.github.ok, fetchAttempts: probes.fetch.attempts, progress: view.progress ?? history.progress ?? {}, ...extra,
  };
  const shared = capabilitiesFor(view.environment).writeSharedCheckpoint;
  if (!view.checkpoint.conflict) {
    for (const sharedWritable of shared ? [true, false] : [false]) {
      const saved = await writeCheckpoint(state, { ...files, base, sharedWritable });
      if (saved.written) return { ...saved, refused: shared && !sharedWritable ? "shared_checkpoint_changed" : null };
    }
  }
  // Both existing versions stay as they are until the owner chooses one.
  return { ...(await writeCheckpoint(state, { localPath: files.conflictPath, sharedWritable: false, base, overwrite: true })), refused: view.checkpoint.conflict?.reason ?? "checkpoint_changed" };
}

// ---- Session lease ---------------------------------------------------------------------------

async function openSession(args) {
  for (const key of REQUIRED) if (!args[key]) throw new Error(`run requires --${key}`);
  const dir = path.resolve(args["checkpoint-dir"], "sessions");
  const newToken = randomUUID();
  const cancel = releaseSessionOnExit(dir, { agent: args.agent, token: newToken }, () => children.forEach(killTree));
  let session;
  try { session = await acquireSession(dir, { agent: args.agent, developer: args.developer, token: args["session-token"] ?? null, newToken, recover: Boolean(args["recover-session"]), authorizedBy: args["authorized-by"] ?? null }); }
  catch (error) { cancel(); throw error; }
  if (!session.ok) cancel();
  return { ...session, cancel, close: async () => { cancel(); return releaseSession(dir, { agent: args.agent, token: session.token }); } };
}

const refused = (session) => ({ mode: "READ_ONLY", reason: session.reason, selected: null, eligible: [], capabilities: capabilitiesFor("READ_ONLY"), sessionLock: session.file });

/** One scheduling pass. The lease outlives the process only while the caller has a task and the token. */
export async function runPass(input, deps = {}) {
  const args = { ...input, root: path.resolve(input.root ?? ".") };
  const session = await openSession(args);
  if (!session.ok) return refused(session);
  let keep = Boolean(session.resumed);
  try {
    const probes = await probe(args, deps);
    const unrecorded = await readUnrecorded(checkpointPaths(args).unrecordedPath);
    const view = await evaluate(args, probes, { unrecorded });
    if (view.reason) return { mode: "READ_ONLY", reason: view.reason, selected: null, eligible: [], capabilities: capabilitiesFor("READ_ONLY"), sessionToken: keep ? session.token : null };

    const librarySha = view.repositories[0]?.sha ?? "unknown";
    const progressKey = (task) => `${task?.id ?? "none"}:${task?.workspace?.sha ?? librarySha}`;
    const fingerprint = (code, taskId) => blockerFingerprint({ code, taskId, scope: args.project, revision: librarySha });
    const firstSkip = view.result.skipped[0];
    const blockerId = view.result.selected ? null : fingerprint(firstSkip ? `${firstSkip.reason}:${firstSkip.id}` : "no_eligible_task");
    view.progress = updateProgressState(view.history.progress ?? {}, { progressKey: progressKey(view.result.selected), blockerKey: blockerId, noProgressLimit: 3 });
    if (view.progress.noProgress && view.result.selected) {
      const stalled = view.result.selected.id;
      view.result = selectNextTask(view.tasks, { ...view.options, previousTaskId: null, exclude: new Map([...view.options.exclude, [stalled, "no_progress"]]) });
      view.progress = updateProgressState(view.progress, { progressKey: progressKey(view.result.selected), blockerKey: fingerprint("no_progress", stalled), noProgressLimit: 3 });
      view.mode = classifyMode({ ...view.known, actionableLocalWork: Boolean(view.result.selected) });
    }
    const saved = await saveCheckpoint(args, view, { base: view.checkpoint.data });
    keep ||= Boolean(view.result.selected);
    return {
      mode: view.mode, capabilities: capabilitiesFor(view.mode), noProgress: view.progress.noProgress, blockerFingerprint: blockerId, suppressDuplicateBlocker: view.progress.suppressDuplicateBlocker,
      sessionToken: keep ? session.token : null, sessionLock: session.file, selected: view.result.selected?.id ?? null, eligible: view.result.eligible.map((task) => task.id), inspectOnly: view.inspectOnly, skipped: view.result.skipped,
      fetchAttempts: probes.fetch.attempts, githubAvailable: probes.github.ok, workspaces: view.repositories, checkpoint: saved.path, localCheckpoint: saved.local, checkpointConflict: view.checkpoint.conflict ?? null, checkpointRefused: saved.refused,
    };
  } finally {
    session.cancel();
    if (!keep) await session.close();
  }
}

// ---- Task records ----------------------------------------------------------------------------

/** Rewrite front matter keys (null removes one) and the State line, leaving the rest untouched. */
function editRecord(raw, changes, state) {
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  const [, open, head, rest] = raw.match(/^(---\s*\r?\n)([\s\S]*?)(\r?\n---[\s\S]*)$/);
  let lines = head.split(/\r?\n/);
  const set = (key, value) => {
    const at = lines.findIndex((line) => line.startsWith(`${key}:`));
    const line = `${key}: ${Array.isArray(value) ? `[${value.join(", ")}]` : value}`;
    if (value === null) lines = lines.filter((_, index) => index !== at);
    else if (at >= 0) lines[at] = line;
    else lines.push(line);
  };
  for (const [key, value] of Object.entries(changes)) set(key, value);
  const stateLine = /^(- \*\*State:\*\*)[^\r\n]*/m;
  let body = rest;
  if (lines.some((line) => line.startsWith("state:"))) set("state", state);
  if (stateLine.test(body)) body = body.replace(stateLine, (_, label) => `${label} ${state}`);
  else if (!lines.some((line) => line.startsWith("state:"))) set("state", state);
  return open + lines.join(eol) + body;
}

/** The fields a finished result depends on. If any changed, the result no longer applies. */
const recordKey = (task) => JSON.stringify([task.status, task.owner, task.assignedAgent, task.delegation, task.responsibilities, task.scope, task.branch, task.handoffTo]);

/** Task records are shared files, so the edit happens under the library lock (task lock first). */
async function updateRecord(ctx, task, changes, state) {
  assertCapability(ctx.view.environment, "updateTaskRecord");
  const { agent, developer } = ctx.args;
  for (let attempt = 1; !claimLibraryLock({ agent, op: `record ${task.id}`, ttlMinutes: 5, lockDir: ctx.lockDir }).ok; attempt += 1) {
    if (attempt === 20) return "library_lock_busy";
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  try {
    const raw = await readFile(task.file, "utf8");
    const current = parseTask(raw, task.file);
    if (recordKey(current) !== recordKey(task)) return "task_record_changed";
    const contributors = raw.match(/^updated_by:\s*\[(.*?)\]/m)?.[1].split(",").map((item) => item.trim()).filter(Boolean);
    const attribution = contributors && !contributors.includes(developer) ? { updated_by: [...contributors, developer] } : {};
    await writeAtomic(task.file, editRecord(raw, { ...changes, ...attribution, updated: new Date().toISOString().slice(0, 10) }, state));
    return null;
  } finally { releaseLibraryLock({ agent, lockDir: ctx.lockDir }); }
}

// ---- One task --------------------------------------------------------------------------------

const git = (cwd, ...args) => run("git", ["-C", cwd, ...args]);
async function workspaceState(cwd) {
  const [head, branch, changes] = await Promise.all([git(cwd, "rev-parse", "HEAD"), git(cwd, "branch", "--show-current"), git(cwd, "status", "--porcelain")]);
  return { head, branch, changes };
}

const repoName = (task) => (repositoryIdentity(task.workspace?.identity) ?? repositoryIdentity(task.scope.repo)).name;
const lockId = (task) => `${repoName(task)}#${task.id}`;
const release = (ctx, id) => { try { releaseLock({ taskId: id, agent: ctx.args.agent, lockDir: ctx.lockDir }); } catch { /* unreadable: left for the owner */ } };

/** Take the task lock, then look again: another agent may have locked an overlapping path meanwhile. */
async function lockTask(ctx, task) {
  assertCapability(ctx.view.mode, "claimTaskLock");
  const { agent, developer } = ctx.args;
  const taskId = lockId(task);
  let claim;
  try { claim = claimLock({ taskId, agent, owner: task.owner, branch: task.workspace.branch || "detached", worktree: task.workspace.path, scope: task.scope, note: "resume scheduler", lockDir: ctx.lockDir }); }
  catch (error) { return { reason: "task_lock_unavailable", detail: error.message }; }
  if (claim.status === "LOCK_ORDER") return { reason: "library_lock_held", detail: claim.message };
  const mine = claim.ok || (claim.existing?.agent === agent && (!claim.existing.owner || claim.existing.owner === task.owner));
  if (!mine) return { reason: "conflicting_lock" };
  const inventory = await readLockInventory(ctx.lockDir);
  const others = inventory.records.filter((record) => record.file !== lockFileName(taskId));
  const conflict = inventory.known ? lockConflict(task, others, agent, { repositories: ctx.view.repositories, developer }) : { blocked: true, reason: "lock_inventory_unknown" };
  if (!conflict.blocked) return { taskId };
  if (claim.ok) release(ctx, taskId);
  return { reason: conflict.reason };
}

function executorResult({ exitCode, stdout, detail }) {
  if (exitCode !== 0) return { reason: "executor_failed", detail: detail || `exit ${exitCode}` };
  let result = null;
  try { result = JSON.parse(stdout.trim().split(/\r?\n/).pop()); } catch { /* reported below */ }
  if (!result?.outcome) return { reason: "executor_result_missing", detail: "the last output line must be JSON with an outcome" };
  return result.outcome === "completed" ? { evidence: result.evidence ?? [] } : { reason: result.outcome === "blocked" ? "executor_blocked" : "executor_failed", detail: result.reason };
}

/**
 * Execute and validate. An executor may commit its own work, but a sandboxed agent usually cannot
 * write to .git, so edits left in a workspace that started clean are committed here, after they pass
 * validation. The commit must contain exactly the files that were validated.
 * Returns `{ entry }` for a validated result or `{ reason }`. */
async function performTask(ctx, task) {
  const { config, profile, mode } = ctx.view;
  const cwd = task.workspace.path;
  if (!cwd) return { reason: "workspace_not_recorded" };
  if (!profile.executor?.command?.length) return { reason: "executor_not_configured" };
  const checks = Object.entries(config.validation ?? {}).find(([name]) => repositoryIdentity(name)?.name === repoName(task))?.[1] ?? [];
  if (!checks.length) return { reason: "validation_not_configured" };
  if (PROTECTED.has(task.workspace.branch) && task.prMode !== "none") return { reason: "protected_branch" };

  const before = await workspaceState(cwd);
  const lock = await lockTask(ctx, task);
  if (lock.reason) return lock;
  let after = before, staged = false;
  const attempt = async () => {
    assertCapability(mode, "editRepository");
    const env = { DEVLIB_TASK_ID: task.id, DEVLIB_TASK_FILE: task.file, DEVLIB_AGENT: ctx.args.agent, DEVLIB_MODE: mode, DEVLIB_REPO: repoName(task), DEVLIB_SHA: before.head };
    const timeout = profile.executor.timeout_ms ?? 60 * 60_000;
    const work = executorResult(await runInWorkspace(profile.executor.command, { cwd, env, timeout }));
    after = await workspaceState(cwd);
    if (work.reason) return work;
    if (after.branch !== before.branch) return { reason: "branch_changed" };
    const edited = after.changes !== before.changes;
    const worked = edited || after.head !== before.head;
    // Uncommitted work that was already here belongs to someone else and cannot be told apart.
    if (worked && (before.changes || (edited && task.prMode === "none"))) return { reason: "uncommitted_changes" };
    if (worked && (!after.branch || PROTECTED.has(after.branch))) return { reason: "protected_branch" };
    let tree = null;
    if (edited) {
      assertCapability(mode, "commit");
      staged = true;
      await git(cwd, "add", "--all");
      tree = await git(cwd, "write-tree");
      after = await workspaceState(cwd);
    }
    const files = worked ? (await git(cwd, "diff", "--cached", "--no-renames", "--name-only", "-z", before.head)).split("\0").filter(Boolean) : [];
    const outside = filesOutsideScope(files, { allowed: task.scope.paths, excluded: profile.excluded_paths, checkout: cwd });
    if (outside.length) return { reason: "changes_outside_scope", detail: outside.join(", ") };
    const validation = [];
    for (const command of checks) {
      const { exitCode, detail } = await runInWorkspace(command, { cwd, env: { ...env, DEVLIB_SHA: after.head }, timeout });
      validation.push({ command: command.join(" "), exitCode, sha: after.head });
      if (exitCode !== 0) return { reason: "validation_failed", detail: detail || `exit ${exitCode}` };
    }
    const final = await workspaceState(cwd);
    if (final.head !== after.head || final.changes !== after.changes) return { reason: "validation_changed_workspace" };
    if (edited && after.changes) {
      try { await git(cwd, "commit", "--quiet", "-m", `${task.title ?? "Complete task"} (${task.id})`); }
      catch (error) { return { reason: "commit_failed", detail: error.message }; }
      staged = false;
      after = await workspaceState(cwd);
      if (after.changes || (await git(cwd, "rev-parse", "HEAD^{tree}")) !== tree) return { reason: "commit_differs_from_validated", detail: "a commit hook changed the files" };
      for (const item of validation) item.sha = after.head; // same content, now with a name
    }
    return { entry: { task: task.id, lock: lock.taskId, key: recordKey(task), workspace: cwd, branch: after.branch, startSha: before.head, headSha: after.head, changes: after.changes, evidence: work.evidence, validation, mode, at: new Date().toISOString() } };
  };
  let outcome;
  // On any refusal the agent's edits stay in the workspace, unstaged, for the owner to inspect.
  try { outcome = await attempt(); } finally { if (staged) await git(cwd, "reset", "--quiet"); }
  // Keep the lock over a validated result or partial work; otherwise the task is free again.
  if (!outcome.entry && after.head === before.head && after.changes === before.changes) release(ctx, lock.taskId);
  return outcome;
}

/** Push and open the pull request, or write the simulation. Sets entry.pr; returns a deferral reason. */
async function publish(ctx, task, entry) {
  const { args, config } = { args: ctx.args, config: ctx.view.config };
  const cwd = entry.workspace, base = config.base_branch ?? "staging";
  const changed = entry.headSha !== entry.startSha;
  const mode = args["pr-mode"] ?? "defer";
  // A simulation left in the record is not a pull request once real ones are being created.
  const existing = mode === "create" && task.openPR?.startsWith("simulated:") ? null : task.openPR;
  const ahead = Number(await git(cwd, "rev-list", "--count", `refs/remotes/origin/${base}..${entry.headSha}`).catch(() => 0));
  if (entry.pr || (!changed && (existing || !ahead || task.prMode === "none"))) return null;
  if (task.prMode === "none") return "pr_mode_none_but_commits_made";
  if (!entry.branch || PROTECTED.has(entry.branch) || entry.branch === base) return "protected_branch";
  if (mode === "defer") return "pr_creation_deferred";
  if (task.prMode === "manual") return "pr_manual_mode";
  const title = task.title ?? task.id;
  const body = [`Task: ${task.id}`, `Head: ${entry.headSha}`, ...(task.issue ? [`Closes #${String(task.issue).replace(/^.*[#/]/, "")}`] : []), "", "Validation:", ...entry.validation.map((item) => `- \`${item.command}\`: exit ${item.exitCode}`)].join("\n");
  if (mode === "simulate") {
    const file = path.resolve(args["checkpoint-dir"], "pr-simulations", args.project, `${task.id}.json`);
    await writeAtomic(file, `${JSON.stringify({ simulated: true, base, head: entry.branch, headSha: entry.headSha, title, body, existing }, null, 2)}\n`);
    entry.pr = existing ?? `simulated:${file}`;
    return null;
  }
  if (mode !== "create") return "pr_mode_invalid";
  if (args["authorized-by"] !== task.owner) return "pr_authorization_required";
  assertCapability(ctx.view.environment, "push");
  assertCapability(ctx.view.environment, "createPR");
  const gh = ctx.deps.gh ?? ((ghArgs, options) => run("gh", ghArgs, options));
  try { await git(cwd, "push", "origin", `${entry.headSha}:refs/heads/${entry.branch}`); }
  catch (error) { entry.detail = error.message; return "pr_push_failed"; }
  try {
    const open = existing ? [{ url: existing }] : JSON.parse((await gh(["pr", "list", "--head", entry.branch, "--base", base, "--state", "open", "--json", "url"], { cwd })) || "[]");
    entry.pr = open[0]?.url ?? (await gh(["pr", "create", "--base", base, "--head", entry.branch, "--title", title, "--body", body], { cwd })).match(/https:\/\/\S+/g)?.pop();
  } catch (error) { entry.detail = error.message; }
  return entry.pr ? null : "pr_create_failed";
}

/** Turn a validated result into shared state: pull request, handoff, task record, lock. */
async function finishTask(ctx, task, entry) {
  const { args, view } = ctx;
  const handoffTo = task.handoffTo && task.handoffTo !== args.agent ? task.handoffTo : null;
  if (handoffTo && !view.config.agents[handoffTo]) return { reason: "handoff_agent_unknown" };
  const reason = await publish(ctx, task, entry);
  if (reason) return { reason, detail: entry.detail };
  if (handoffTo && args["authorized-by"] !== task.owner) return { reason: "handoff_authorization_required" };

  const pr = entry.pr ?? task.openPR;
  const evidence = { verified_sha: entry.headSha, ...(pr ? { open_pr: pr } : {}) };
  const state = handoffTo ? "in progress" : entry.pr ? "in review" : "done";
  const transfer = handoffTo ? { assigned_agent: handoffTo, handoff_from: args.agent, handoff_to: null, handoff_responsibility: null, ...(task.handoffResponsibility ? { responsibilities: [task.handoffResponsibility] } : {}) } : {};
  if (handoffTo) assertCapability(view.environment, "handoff");
  const failure = await updateRecord(ctx, task, { ...evidence, ...transfer }, state);
  if (failure) return { reason: failure };
  if (handoffTo) {
    const moved = handoffLock({ taskId: entry.lock, fromAgent: args.agent, toAgent: handoffTo, authorizedBy: args["authorized-by"], branch: entry.branch, worktree: entry.workspace, note: `verified ${entry.headSha}`, lockDir: ctx.lockDir });
    if (!moved.ok) return { reason: "handoff_lock_failed", detail: moved.message ?? moved.status };
  } else release(ctx, entry.lock);
  return { completed: { id: task.id, state, headSha: entry.headSha, pr: pr ?? null, handoffTo, evidence: entry.evidence, validation: entry.validation } };
}

/** A stored result applies only to the exact task definition and workspace it was validated against. */
async function stillApplies(ctx, task, entry) {
  if (!task || recordKey(task) !== entry.key) return false;
  if (authorizeTask(task, { agent: ctx.args.agent, developer: ctx.args.developer, responsibilities: ctx.view.profile.responsibilities }).reason) return false;
  const now = await workspaceState(entry.workspace).catch(() => null);
  return Boolean(now) && now.head === entry.headSha && now.branch === entry.branch && now.changes === entry.changes;
}

// ---- Continuous loop -------------------------------------------------------------------------

export async function runContinuous(input, deps = {}) {
  const args = { ...input, root: path.resolve(input.root ?? ".") };
  const session = await openSession(args);
  if (!session.ok) return { ...refused(session), stopReason: "session_unavailable" };
  const completed = [], deferred = new Map(), modes = new Set();
  const maxPasses = Number(args["max-passes"] ?? 200);
  try {
    const { unrecordedPath } = checkpointPaths(args);
    let unrecorded = await readUnrecorded(unrecordedPath);
    const saveUnrecorded = () => writeAtomic(unrecordedPath, `${JSON.stringify(unrecorded, null, 2)}\n`);
    let probes = null, base, previousTaskId, saved, passes = 0, stopReason = null, view, extra = {};
    const exclude = () => new Map([...deferred].map(([id, item]) => [id, item.reason]));
    const ctx = { args, deps, lockDir: path.resolve(args.locks) };

    const look = async () => {
      if (!probes || Date.now() - probes.at > PROBE_TTL_MS) probes = await probe(args, deps);
      view = await evaluate(args, probes, { exclude: exclude(), previousTaskId, unrecorded });
      ctx.view = view;
    };
    const checkpoint = async () => {
      saved = await saveCheckpoint(args, view, { base: base ?? view.checkpoint.data, extra: { ...extra, unrecordedResults: unrecorded.map((entry) => entry.task) } });
      if (saved.written) base = saved.data;
    };
    const defer = (id, { reason, detail }) => deferred.set(id, { reason, ...(detail ? { detail } : {}), fingerprint: blockerFingerprint({ code: reason, taskId: id, scope: args.project }) });
    const finish = async (task, entry) => {
      let outcome;
      try { outcome = await finishTask(ctx, task, entry); } catch (error) { outcome = { reason: "finish_failed", detail: error.message }; }
      if (outcome.completed) {
        const done = outcome.completed;
        completed.push(done);
        unrecorded = unrecorded.filter((item) => item !== entry);
        const add = (list, item) => unique([...(extra[list] ?? view.history[list] ?? []).filter((old) => old.task !== task.id), item], (old) => old.task);
        extra = { ...extra, lastCompletedTask: task.id, ...(done.handoffTo ? { pendingQA: add("pendingQA", { task: task.id, to: done.handoffTo, pr: done.pr, headSha: done.headSha }) } : done.state === "in review" ? { pendingReviews: add("pendingReviews", { task: task.id, url: done.pr, headSha: done.headSha }) } : {}) };
      } else defer(task.id, outcome);
      await saveUnrecorded(); // entry.pr is kept, so a retry never opens a second pull request
    };

    while (!stopReason) {
      passes += 1;
      await look();
      if (view.reason) return { mode: "READ_ONLY", reason: view.reason, stopReason: view.reason, completed, deferred: [], passes };
      if (view.environment === "NORMAL") {
        const ready = unrecorded.filter((entry) => !deferred.has(entry.task));
        for (const entry of ready) {
          const task = view.tasks.find((item) => item.id === entry.task);
          if (await stillApplies(ctx, task, entry)) await finish(task, entry);
          else { unrecorded = unrecorded.filter((item) => item !== entry); release(ctx, entry.lock); await saveUnrecorded(); }
        }
        if (ready.length) await look();
      }
      await checkpoint();
      const task = view.result.selected;
      if (view.environment === "READ_ONLY") stopReason = "read_only";
      else if (!task) stopReason = "no_actionable_work";
      else if (passes > maxPasses) stopReason = "pass_limit";
      if (stopReason) break;

      modes.add(view.mode);
      let outcome;
      try { outcome = await performTask(ctx, task); } catch (error) { outcome = { reason: "task_error", detail: error.message }; }
      if (outcome.entry) {
        unrecorded.push(outcome.entry);
        await saveUnrecorded(); // before publishing: a crash from here on never repeats the work
        if (view.environment === "NORMAL") await finish(task, outcome.entry);
      } else defer(task.id, outcome);
      previousTaskId = task.id;
      await checkpoint();
    }
    const handled = new Set([...deferred.keys(), ...unrecorded.map((entry) => entry.task)]);
    return {
      mode: view.mode, stopReason, passes, executionModes: [...modes], completed, deferred: [...deferred].map(([id, item]) => ({ id, ...item })),
      pendingSync: unrecorded.map((entry) => entry.task), waiting: view.result.skipped.filter((item) => item.reason !== "not_open" && !handled.has(item.id)), inspectOnly: view.inspectOnly,
      checkpoint: saved.path, checkpointConflict: view.checkpoint.conflict ?? null, checkpointRefused: saved.refused,
    };
  } finally { await session.close(); }
}

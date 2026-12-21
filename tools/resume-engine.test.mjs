import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { classifyMode, blockerFingerprint, retryBounded, updateProgressState, lockConflict, selectNextTask, discoverWorkspaces, readLockInventory, readCheckpoint, writeCheckpoint, acquireSession, releaseSession, readTaskFiles, validateWorkspace, sanitizeRemoteIdentity } from "./resume-engine.mjs";

const task = (id, agent, responsibility, priority = 0, extra = {}) => ({ id, status: "in progress", assignedAgent: agent, responsibilities: [responsibility], priority, dependencies: [], scope: { repo: "app", paths: ["src/a"] }, ...extra });

test("execution mode distinguishes remote outage, unknown ownership and no actionable work", () => {
  const local = { localStateKnown: true, ownershipKnown: true, lockInventoryKnown: true, fetchOk: true, githubOk: true, actionableLocalWork: true };
  assert.equal(classifyMode(local), "NORMAL");
  assert.equal(classifyMode({ ...local, fetchOk: false }), "OFFLINE");
  assert.equal(classifyMode({ ...local, githubOk: false }), "OFFLINE");
  assert.equal(classifyMode({ ...local, ownershipKnown: false }), "READ_ONLY");
  assert.equal(classifyMode({ ...local, lockInventoryKnown: false }), "READ_ONLY");
  assert.equal(classifyMode({ ...local, actionableLocalWork: false }), "BLOCKED");
});

test("agent responsibility and explicit assignment route Claude implementation and Codex QA", () => {
  const tasks = [task("impl", "Claude", "implementation", 100), task("qa", "Codex", "independent-qa", 10)];
  assert.equal(selectNextTask(tasks, { agent: "Claude", responsibilities: ["implementation"] }).selected.id, "impl");
  assert.equal(selectNextTask(tasks, { agent: "Codex", responsibilities: ["independent-qa"] }).selected.id, "qa");
});

test("task selection continues after blocked highest priority and ignores tasks assigned to another agent", () => {
  const tasks = [task("blocked", "Codex", "qa", 99, { status: "blocked" }), task("foreign", "Claude", "implementation", 90), task("next", "Codex", "qa", 5)];
  const result = selectNextTask(tasks, { agent: "Codex", responsibilities: ["qa"] });
  assert.equal(result.selected.id, "next");
  assert.deepEqual(result.skipped.map((x) => x.reason), ["task_blocked", "agent_mismatch"]);
});

test("open implementation PR can hand off through assignment and remain schedulable for QA", () => {
  const taskRecord = task("issue-77", "Codex", "independent-qa", 20, { pr: "open", handoff: { from: "Claude", to: "Codex", sha: "abc123" } });
  assert.equal(selectNextTask([taskRecord], { agent: "Codex", responsibilities: ["independent-qa"] }).selected.id, "issue-77");
});

test("unreadable lock blocks overlapping or unknown scope but permits proved independent scope", () => {
  const unreadable = { file: "bad.lock", status: "unreadable", scope: null };
  assert.equal(lockConflict(task("x", "Codex", "qa"), [unreadable], "Codex").blocked, true);
  const otherRepo = task("y", "Codex", "qa", 1, { scope: { repo: "mobile", paths: ["lib/a"] } });
  assert.equal(lockConflict(otherRepo, [{ ...unreadable, scope: { repo: "app", paths: ["src/a"] } }], "Codex").blocked, false);
});

test("scope locks block intersecting paths but not independent paths in same repository", () => {
  const lock = { file: "held.lock", status: "readable", agent: "Claude", scope: { repo: "app", paths: ["src/features/a"] } };
  assert.equal(lockConflict(task("x", "Codex", "qa", 1, { scope: { repo: "app", paths: ["src/features/a/button.tsx"] } }), [lock], "Codex").blocked, true);
  assert.equal(lockConflict(task("y", "Codex", "qa", 1, { scope: { repo: "app", paths: ["src/features/b"] } }), [lock], "Codex").blocked, false);
});

test("retry count is bounded and blocker fingerprints suppress repeats", async () => {
  let calls = 0;
  const result = await retryBounded(() => { calls += 1; throw new Error("offline"); }, { maxAttempts: 2, delayMs: 0, sleep: async () => {} });
  assert.equal(calls, 2);
  assert.equal(result.attempts, 2);
  assert.equal(blockerFingerprint({ code: "fetch", scope: "app", revision: "a" }), blockerFingerprint({ code: "fetch", scope: "app", revision: "a" }));
  const first = updateProgressState({}, { progressKey: "same", blockerKey: "blocked", noProgressLimit: 2 });
  const second = updateProgressState(first, { progressKey: "same", blockerKey: "blocked", noProgressLimit: 2 });
  assert.equal(second.suppressDuplicateBlocker, true);
  const third = updateProgressState(second, { progressKey: "same", blockerKey: "blocked", noProgressLimit: 2 });
  assert.equal(second.suppressDuplicateBlocker, true);
  assert.equal(third.noProgress, true);
});

test("dynamic discovery reports actual git root, branch, revision and worktrees", async () => {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-discovery-"));
  try {
    const repo = path.join(base, "repo"); await mkdir(repo);
    const git = (args) => execFileSync("git", ["-C", repo, ...args], { stdio: "ignore" });
    git(["init", "-b", "feature/test"]); git(["config", "user.name", "test"]); git(["config", "user.email", "test@example.invalid"]);
    await writeFile(path.join(repo, "README.md"), "ok\n"); git(["add", "."]); git(["commit", "-m", "init"]);
    const found = await discoverWorkspaces(base);
    assert.equal(found.length, 1); assert.equal(found[0].branch, "feature/test"); assert.match(found[0].sha, /^[0-9a-f]{40}$/); assert.equal(found[0].dirty, false); assert.equal(found[0].worktrees.length, 1);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test("lock inventory preserves unreadable records as fail-closed scope evidence", async () => {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-locks-"));
  try {
    await writeFile(path.join(base, "bad.lock"), "not json");
    const inventory = await readLockInventory(base);
    assert.equal(inventory.known, true); assert.equal(inventory.records[0].status, "unreadable");
  } finally { await rm(base, { recursive: true, force: true }); }
});

test("local checkpoint atomically recovers when shared destination is unavailable", async () => {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-checkpoint-"));
  try {
    const local = path.join(base, "local", "codex.json");
    const saved = await writeCheckpoint({ agent: "Codex", activeTask: "qa" }, { sharedPath: path.join(base, "shared", "codex.json"), localPath: local, sharedWritable: false });
    assert.equal(saved.local, true);
    const loaded = await readCheckpoint(path.join(base, "shared", "codex.json"), local);
    assert.equal(loaded.data.activeTask, "qa");
  } finally { await rm(base, { recursive: true, force: true }); }
});

test("session lease blocks a second session, recovers explicitly, and token-checks release", async () => {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-session-"));
  const lockDir = path.join(base, "sessions");
  try {
    const first = await acquireSession(lockDir, { agent: "Codex", developer: "rmValdez" });
    assert.equal(first.ok, true);
    const concurrent = await acquireSession(lockDir, { agent: "Codex", developer: "rmValdez" });
    assert.equal(concurrent.ok, false); assert.equal(concurrent.reason, "session_already_active");
    assert.equal(await releaseSession(lockDir, { agent: "Codex", token: "wrong" }), false);
    // The test process owns the existing session, so verified-dead recovery must refuse it.
    const refused = await acquireSession(lockDir, { agent: "Codex", developer: "rmValdez", recover: true, authorizedBy: "rmValdez" });
    assert.equal(refused.ok, false); assert.equal(refused.reason, "previous_session_may_be_active");
    assert.equal(await releaseSession(lockDir, { agent: "Codex", token: first.token }), true);
  } finally { await rm(base, { recursive: true, force: true }); }
});
test("task parser reads active state, human owner and explicit agent metadata", async () => {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-task-"));
  try {
    await writeFile(path.join(base, "task.md"), "---\nstatus: active\nowner: rmValdez\nassigned_agent: Codex\npriority: 7\ndependencies: [one, two]\nrepo: app\npaths: [tests/a]\n---\n\n## Status and resume point\n\n- **State:** in progress\n");
    const [parsed] = await readTaskFiles(base);
    assert.equal(parsed.status, "in progress"); assert.equal(parsed.owner, "rmValdez"); assert.equal(parsed.assignedAgent, "Codex"); assert.equal(parsed.priority, 7); assert.deepEqual(parsed.dependencies, ["one", "two"]);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test("stale recorded worktree path can match a discovered compatible branch, but mismatched revision is rejected", () => {
  const repos = [{ remote: "https://example.invalid/org/api.git", worktrees: [{ worktree: "C:/actual/api", branch: "refs/heads/fix/example", HEAD: "abc123" }] }];
  const fallback = validateWorkspace({ repo: "api", worktree: "C:/missing/old-path", branch: "fix/example", verifiedSha: "abc123" }, repos);
  assert.equal(fallback.ok, true); assert.equal(fallback.recordedPathFound, false);
  const mismatch = validateWorkspace({ repo: "api", worktree: "C:/missing/old-path", branch: "fix/example", verifiedSha: "def456" }, repos);
  assert.equal(mismatch.ok, false);
});
test("checkpoint remote identity omits credentials and query secrets", () => {
  assert.equal(sanitizeRemoteIdentity("https://user:secret@example.invalid/org/repo.git?token=abc"), "https://example.invalid/org/repo.git");
});

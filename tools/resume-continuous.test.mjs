/**
 * Finding 9: continuous scheduling, completion, validation, PR creation or simulation, handoff,
 * checkpointing and automatic continuation. Real Git repositories and executor processes in temp
 * directories. GitHub is never contacted: remotes are local bare repositories and `gh` is a stub.
 */
import test, { describe } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readTaskFiles } from "./resume-engine.mjs";
import { claimLock } from "./task-lock.mjs";
import { call, git, library, tempDir } from "./resume-test-helpers.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const schedulerUrl = pathToFileURL(path.join(here, "resume-scheduler.mjs")).href;
const runContinuous = async (...args) => (await import(schedulerUrl)).runContinuous(...args);

// Stands in for an agent runtime: does the task's work in its workspace and reports one JSON line.
const EXECUTOR = `
import { appendFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const id = process.env.DEVLIB_TASK_ID;
appendFileSync(process.argv[2], JSON.stringify({ id, agent: process.env.DEVLIB_AGENT, mode: process.env.DEVLIB_MODE }) + "\\n");
const say = (value) => console.log(JSON.stringify(value));
if (id.startsWith("hang")) await new Promise(() => setInterval(() => {}, 1000));
if (id.startsWith("fail")) { say({ outcome: "failed", reason: "cannot reproduce" }); process.exit(0); }
if (id.startsWith("crash")) process.exit(3);
if (id.startsWith("silent")) process.exit(0);
if (id.startsWith("impl") && process.env.DEVLIB_AGENT === "Claude") {
  mkdirSync("src", { recursive: true }); writeFileSync("src/" + id + ".txt", id);
  execFileSync("git", ["add", "."]); execFileSync("git", ["commit", "-qm", "work on " + id]);
}
// Sandboxed agents (Codex workspace-write) can edit files but not write to .git.
if (id.startsWith("edit") && process.env.DEVLIB_AGENT === "Claude") { mkdirSync("src", { recursive: true }); writeFileSync("src/" + id + ".txt", id); }
if (id.startsWith("stray")) { mkdirSync("src", { recursive: true }); writeFileSync("src/" + id + ".txt", id); writeFileSync("elsewhere.txt", id); }
if (id.startsWith("stray-commit")) { execFileSync("git", ["add", "."]); execFileSync("git", ["commit", "-qm", "out of scope"]); }
if (id.startsWith("dirty")) writeFileSync("uncommitted.txt", id);
say({ outcome: "completed", evidence: ["did " + id] });
`;
const VALIDATOR = `process.exit(/invalid/.test(process.env.DEVLIB_TASK_ID) ? 1 : 0);`;

async function fixture(t, name, tasks) {
  const remotes = await tempDir(t, `${name}-remote`);
  const bare = path.join(remotes, "org", "app.git");
  await mkdir(bare, { recursive: true });
  execFileSync("git", ["init", "-q", "--bare", bare]);
  const f = await library(t, name, { tasks: [], appRemote: bare });
  git(f.app, "push", "-q", "origin", "HEAD:refs/heads/staging");
  git(f.app, "fetch", "-q", "origin");
  f.bare = bare;
  f.log = path.join(f.base, "executor.log");
  const executor = path.join(f.base, "executor.mjs"), validator = path.join(f.base, "validator.mjs");
  await writeFile(executor, EXECUTOR);
  await writeFile(validator, VALIDATOR);
  const run = { command: [process.execPath, executor, f.log] };
  f.profile = { project: "sample/app", base_branch: "staging", validation: { app: [[process.execPath, validator]] }, agents: { Claude: { responsibilities: ["implementation", "docs"], executor: run }, Codex: { responsibilities: ["qa"], executor: run } } };
  await f.configure(f.profile);
  f.worktree = (branch) => { const dir = path.join(f.root, "active_workspace", `_wt-${branch.replace("/", "-")}`); git(f.app, "worktree", "add", "-q", "-b", branch, dir, "origin/staging"); return dir; };
  for (const [id, fields, state] of tasks) await f.task(id, { repo: "app", branch: "feat/x", ...fields }, state);
  f.options = (agent, extra = {}) => ({ root: f.root, project: "sample/app", agent, developer: "rmValdez", responsibilities: f.config, tasks: f.tasks, "checkpoint-dir": f.state, "shared-checkpoint-dir": f.shared, locks: f.locks, ...extra });
  f.executed = async () => (existsSync(f.log) ? (await readFile(f.log, "utf8")).trim().split("\n").map((line) => JSON.parse(line).id) : []);
  f.record = async (id) => (await readTaskFiles(f.tasks)).find((item) => item.id === id);
  f.lockFiles = async () => (await readdir(f.locks)).filter((n) => n.endsWith(".lock"));
  f.leaseFree = async () => assert.deepEqual(existsSync(f.sessions) ? await readdir(f.sessions) : [], [], "the session lease is released");
  return f;
}
const claude = (extra) => ({ assigned_agent: "Claude", responsibilities: ["implementation"], ...extra });
const docs = (extra) => ({ assigned_agent: "Claude", responsibilities: ["docs"], pr_mode: "none", paths: ["docs"], ...extra });
const online = { probeFetch: async () => true, probeGithub: async () => true };
const offline = { probeFetch: async () => { throw new Error("network down"); }, probeGithub: async () => { throw new Error("network down"); }, sleep: async () => { } };
const simulate = { "pr-mode": "simulate", "authorized-by": "rmValdez" };
const deferred = (out) => Object.fromEntries(out.deferred.map((d) => [d.id, d.reason]));

describe("continuous scheduler", { concurrency: 4 }, () => {
  test("9.1 one invocation completes, validates, simulates PRs, hands off and continues until no work remains", async (t) => {
    const f = await fixture(t, "queue", [
      ["blocked-top", claude({ priority: 99 }), "blocked"],
      ["review-pending", claude({ priority: 98, open_pr: "https://example.invalid/pr/1" }), "in review"],
      ["codex-only", { assigned_agent: "Codex", responsibilities: ["qa"], priority: 97 }],
      ["impl-1", claude({ priority: 50, paths: ["src/impl-1.txt"], handoff_to: "Codex", handoff_responsibility: "qa" })],
      ["fail-1", docs({ priority: 40 })],
      ["invalid-1", docs({ priority: 39 })],
      ["silent-1", docs({ priority: 38 })],
      ["crash-1", docs({ priority: 37 })],
      ["doc-2", docs({ priority: 36, dependencies: ["doc-1"] })],
      ["doc-1", docs({ priority: 5 })],
    ]);
    await f.task("impl-2", claude({ repo: "app", branch: "feat/y", priority: 20, paths: ["src/impl-2.txt"], worktree: f.worktree("feat/y") }));
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.equal(out.mode, "BLOCKED");
    assert.equal(out.stopReason, "no_actionable_work");
    assert.deepEqual(await f.executed(), ["impl-1", "fail-1", "invalid-1", "silent-1", "crash-1", "impl-2", "doc-1", "doc-2"], "continues past PRs, handoffs and failures; doc-2 unlocks after doc-1");
    assert.deepEqual(out.completed.map((c) => c.id), ["impl-1", "impl-2", "doc-1", "doc-2"]);
    assert.deepEqual(deferred(out), { "fail-1": "executor_failed", "invalid-1": "validation_failed", "silent-1": "executor_result_missing", "crash-1": "executor_failed" });
    assert.equal(out.completed.find((c) => c.id === "doc-1").validation[0].exitCode, 0);

    const handed = await f.record("impl-1");
    assert.equal(handed.status, "in progress");
    assert.equal(handed.assignedAgent, "Codex");
    assert.deepEqual(handed.responsibilities, ["qa"]);
    assert.equal(handed.verifiedSha, git(f.app, "rev-parse", "HEAD"));
    assert.match(handed.openPR, /^simulated:/);
    assert.equal((await f.record("impl-2")).status, "in review");
    assert.equal((await f.record("doc-2")).status, "done");
    for (const id of ["fail-1", "invalid-1", "silent-1", "crash-1"]) assert.equal((await f.record(id)).status, "in progress", `${id} is not marked done`);
    const simulated = JSON.parse(await readFile(handed.openPR.slice("simulated:".length), "utf8"));
    assert.equal(simulated.simulated, true);
    assert.equal(simulated.base, "staging");
    assert.equal(simulated.headSha, handed.verifiedSha);
    assert.equal(git(f.bare, "for-each-ref", "--format=%(refname:short)", "refs/heads"), "staging", "a simulated PR pushes nothing");

    const lock = JSON.parse(await readFile(path.join(f.locks, "app-impl-1.lock"), "utf8"));
    assert.equal(lock.agent, "Codex");
    assert.equal(lock.handoff.authorizedBy, "rmValdez");
    assert.deepEqual(await f.lockFiles(), ["app-impl-1.lock"], "finished and deferred tasks hold no lock");
    const saved = JSON.parse(await readFile(path.join(f.shared, "Claude.json"), "utf8"));
    assert.ok(saved.revision >= 8, "a checkpoint per task");
    assert.equal(saved.lastCompletedTask, "doc-2");
    assert.equal(saved.pendingQA[0].task, "impl-1");
    await f.leaseFree();

    const qa = await runContinuous(f.options("Codex", simulate), online);
    assert.deepEqual(qa.completed.map((c) => c.id).sort(), ["codex-only", "impl-1"], "the QA agent continues from the handoff");
    assert.equal((await f.record("impl-1")).status, "done");
    assert.deepEqual(await f.lockFiles(), []);
  });

  test("9.2 an authorized PR is pushed and created once against staging, and never merged", async (t) => {
    const f = await fixture(t, "pr", [["impl-1", claude({ priority: 2 })], ["doc-1", docs({ priority: 1 })]]);
    const calls = [];
    const gh = async (args) => { calls.push(args); return args[1] === "list" ? "[]" : "https://example.invalid/org/app/pull/7\n"; };
    const out = await runContinuous(f.options("Claude", { "pr-mode": "create", "authorized-by": "rmValdez" }), { ...online, gh });
    assert.deepEqual(out.completed.map((c) => c.id), ["impl-1", "doc-1"]);
    assert.equal((await f.record("impl-1")).openPR, "https://example.invalid/org/app/pull/7");
    assert.equal((await f.record("impl-1")).status, "in review");
    assert.equal(git(f.bare, "rev-parse", "feat/x"), git(f.app, "rev-parse", "HEAD"));
    assert.deepEqual(calls.map((c) => c.slice(0, 2).join(" ")), ["pr list", "pr create"]);
    const create = calls[1];
    assert.equal(create[create.indexOf("--base") + 1], "staging");
    assert.equal(create[create.indexOf("--head") + 1], "feat/x");
  });

  test("9.3 without owner authorization the PR waits, nothing is pushed and the queue continues", async (t) => {
    for (const [index, extra] of [{ "pr-mode": "create" }, { "pr-mode": "create", "authorized-by": "Claude" }, {}].entries()) {
      const f = await fixture(t, `noauth${index}`, [["impl-1", claude({ priority: 2 })], ["doc-1", docs({ priority: 1 })]]);
      const out = await runContinuous(f.options("Claude", extra), { ...online, gh: async () => assert.fail("gh must not run") });
      assert.deepEqual(out.completed.map((c) => c.id), ["doc-1"]);
      assert.match(deferred(out)["impl-1"], /^pr_/);
      assert.equal(git(f.bare, "for-each-ref", "--format=%(refname:short)", "refs/heads"), "staging");
      assert.equal((await f.record("impl-1")).status, "in progress");
    }
  });

  test("9.4 protected branches and uncommitted results never reach a PR", async (t) => {
    const f = await fixture(t, "protected", [["impl-1", claude({ priority: 3, branch: "staging" })], ["dirty-1", claude({ priority: 2, branch: "feat/z" })], ["doc-1", docs({ priority: 1, branch: "feat/w" })]]);
    await writeFile(path.join(f.worktree("feat/z"), "mine.txt"), "the owner's unsaved work"); f.worktree("feat/w");
    git(f.app, "switch", "-q", "-c", "staging");
    const out = await runContinuous(f.options("Claude", { "pr-mode": "create", "authorized-by": "rmValdez" }), { ...online, gh: async () => assert.fail("gh must not run") });
    assert.deepEqual(await f.executed(), ["dirty-1", "doc-1"], "nothing runs on a protected branch");
    assert.equal(deferred(out)["impl-1"], "protected_branch");
    assert.equal(deferred(out)["dirty-1"], "uncommitted_changes");
    assert.deepEqual(out.completed.map((c) => c.id), ["doc-1"]);
  });

  test("9.5 a network failure still permits independent local review; results sync later without re-running", async (t) => {
    const f = await fixture(t, "offline", [
      ["review-1", { assigned_agent: "Codex", responsibilities: ["qa"], priority: 2, open_pr: "https://example.invalid/pr/1" }],
      ["review-2", { assigned_agent: "Codex", responsibilities: ["qa"], priority: 1, open_pr: "https://example.invalid/pr/2" }],
    ]);
    const before = await readFile(path.join(f.taskDir, "review-1.md"), "utf8");
    const out = await runContinuous(f.options("Codex", simulate), offline);
    assert.deepEqual(await f.executed(), ["review-1", "review-2"]);
    assert.deepEqual(out.pendingSync, ["review-1", "review-2"]);
    assert.deepEqual(out.completed, [], "offline work is not claimed as done");
    assert.equal(out.executionModes.join(), "OFFLINE");
    assert.equal(await readFile(path.join(f.taskDir, "review-1.md"), "utf8"), before, "the task record is untouched offline");
    assert.equal(existsSync(f.shared), false);
    assert.deepEqual(await f.lockFiles(), ["app-review-1.lock", "app-review-2.lock"], "locks are kept until the result is recorded");
    await f.leaseFree();

    const again = await runContinuous(f.options("Codex", simulate), offline);
    assert.equal(again.stopReason, "no_actionable_work");
    const synced = await runContinuous(f.options("Codex", simulate), online);
    assert.deepEqual(synced.completed.map((c) => c.id), ["review-1", "review-2"]);
    assert.deepEqual(await f.executed(), ["review-1", "review-2"], "nothing ran twice");
    assert.equal((await f.record("review-1")).status, "done");
    assert.deepEqual(await f.lockFiles(), []);
  });

  test("9.6 a result whose workspace moved while offline is not recorded as done", async (t) => {
    const f = await fixture(t, "moved", [["review-1", { assigned_agent: "Codex", responsibilities: ["qa"], open_pr: "https://example.invalid/pr/1" }]]);
    await runContinuous(f.options("Codex"), offline);
    git(f.app, "commit", "-q", "--allow-empty", "-m", "someone else's commit");
    const out = await runContinuous(f.options("Codex"), online);
    assert.deepEqual(await f.executed(), ["review-1", "review-1"], "the stale result is discarded and the review repeated");
    assert.deepEqual(out.completed.map((c) => c.id), ["review-1"]);
  });

  test("9.7 no actionable work terminates cleanly through the CLI", async (t) => {
    const f = await fixture(t, "idle", [["blocked-1", claude(), "blocked"], ["review-1", claude({ open_pr: "https://example.invalid/pr/1" }), "in review"], ["done-1", claude(), "done"]]);
    const out = await call(["continuous", ...f.args().slice(1)]);
    assert.equal(out.status, 0, out.stderr);
    assert.equal(out.json.stopReason, "no_actionable_work");
    assert.equal(out.json.passes, 1);
    assert.deepEqual(out.json.waiting.map((w) => w.reason).sort(), ["awaiting_review", "task_blocked"]);
    assert.deepEqual(await f.executed(), []);
    assert.deepEqual(await f.lockFiles(), []);
    await f.leaseFree();
  });

  test("9.8 the CLI runs several tasks in one process, offline", async (t) => {
    const f = await fixture(t, "cli", [["doc-1", docs({ priority: 2 })], ["doc-2", docs({ priority: 1 })]]);
    const out = await call(["continuous", ...f.args().slice(1)]);
    assert.equal(out.status, 0, out.stderr);
    assert.deepEqual(out.json.pendingSync, ["doc-1", "doc-2"]);
    await f.leaseFree();
  });

  test("9.9 READ_ONLY executes nothing and leaves records and locks alone", async (t) => {
    const f = await fixture(t, "ro", [["doc-1", docs()]]);
    await rm(f.locks, { recursive: true });
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.equal(out.mode, "READ_ONLY");
    assert.equal(out.stopReason, "read_only");
    assert.deepEqual(await f.executed(), []);
    assert.equal(existsSync(f.locks), false, "an unknown inventory is not silently created");
    assert.equal((await f.record("doc-1")).status, "in progress");
    await f.leaseFree();
  });

  test("9.10 another agent's overlapping lock defers one task, not the queue", async (t) => {
    const f = await fixture(t, "locked", [["doc-1", docs({ priority: 2, paths: ["src/a"] })], ["doc-2", docs({ priority: 1, paths: ["docs"] })]]);
    claimLock({ taskId: "app#other", agent: "Codex", branch: "b", worktree: "w", scope: { repo: "app", paths: ["./src/x/../a"] }, lockDir: f.locks });
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.deepEqual(await f.executed(), ["doc-2"]);
    assert.equal(out.waiting.find((w) => w.id === "doc-1").reason, "conflicting_lock");
    assert.deepEqual(await f.lockFiles(), ["app-other.lock"]);
  });

  test("9.11 a handoff without owner authorization is deferred and keeps the assignment", async (t) => {
    const f = await fixture(t, "handoff", [["doc-1", docs({ handoff_to: "Codex" })]]);
    const out = await runContinuous(f.options("Claude"), online);
    assert.equal(deferred(out)["doc-1"], "handoff_authorization_required");
    assert.equal((await f.record("doc-1")).assignedAgent, "Claude");
  });

  test("9.13 a push failure in one repository does not stop the queue; the retry publishes without repeating the work", async (t) => {
    const f = await fixture(t, "retry", [["impl-1", claude({ priority: 2 })], ["doc-1", docs({ priority: 1 })]]);
    const calls = [];
    const deps = { ...online, gh: async (args) => { calls.push(args[1]); return args[1] === "list" ? "[]" : "https://example.invalid/org/app/pull/8"; } };
    const options = f.options("Claude", { "pr-mode": "create", "authorized-by": "rmValdez" });
    await rename(f.bare, `${f.bare}.offline`);
    const first = await runContinuous(options, deps);
    assert.deepEqual(deferred(first), { "impl-1": "pr_push_failed" });
    assert.deepEqual(first.completed.map((c) => c.id), ["doc-1"]);
    assert.match(first.deferred[0].fingerprint, /^[0-9a-f]{24}$/);
    await rename(`${f.bare}.offline`, f.bare);
    const second = await runContinuous(options, deps);
    assert.deepEqual(second.completed.map((c) => c.id), ["impl-1"]);
    assert.deepEqual(await f.executed(), ["impl-1", "doc-1"]);
    assert.deepEqual(calls, ["list", "create"]);
    assert.equal(second.completed[0].validation[0].sha, git(f.bare, "rev-parse", "feat/x"), "the evidence names the published commit");
  });

  test("9.14 a simulated PR in the record is never reported as a real one", async (t) => {
    const f = await fixture(t, "simreal", [["impl-1", claude({ open_pr: "simulated:C:/old.json" })]]);
    const gh = async (args) => (args[1] === "list" ? "[]" : "https://example.invalid/org/app/pull/9");
    await runContinuous(f.options("Claude", { "pr-mode": "create", "authorized-by": "rmValdez" }), { ...online, gh });
    assert.equal((await f.record("impl-1")).openPR, "https://example.invalid/org/app/pull/9");
  });

  test("9.15 the scheduler commits a sandboxed agent's edits after validation, then hands off and continues", async (t) => {
    const f = await fixture(t, "commit", [["edit-1", claude({ priority: 2, title: "Add one", paths: ["src"], handoff_to: "Codex", handoff_responsibility: "qa" })], ["doc-1", docs({ priority: 1 })]]);
    const start = git(f.app, "rev-parse", "HEAD");
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.deepEqual(out.completed.map((c) => c.id), ["edit-1", "doc-1"]);
    const head = git(f.app, "rev-parse", "HEAD");
    assert.equal(git(f.app, "rev-parse", "HEAD~1"), start, "exactly one commit");
    assert.equal(git(f.app, "show", "--format=%an|%B", "--name-only", "HEAD").replace(/\s+/g, " "), "test|Add one (edit-1) src/edit-1.txt", "the repository's Git user is the only attribution");
    assert.equal(git(f.app, "status", "--porcelain"), "");
    assert.equal(out.completed[0].validation[0].sha, head);
    assert.equal((await f.record("edit-1")).verifiedSha, head);
    const qa = await runContinuous(f.options("Codex", simulate), online);
    assert.deepEqual(qa.completed.map((c) => c.id), ["edit-1"]);
  });

  test("9.16 files outside the task's scope are never published, whoever commits them", async (t) => {
    const f = await fixture(t, "scope", [["stray-1", claude({ priority: 3, paths: ["src/stray-1.txt"] })], ["doc-1", docs({ priority: 1, branch: "feat/w" })]]);
    await f.task("stray-commit", claude({ repo: "app", priority: 2, paths: ["src/stray-commit.txt"], branch: "feat/z", worktree: f.worktree("feat/z") })); f.worktree("feat/w");
    await f.configure({ ...f.profile, agents: { ...f.profile.agents, Claude: { ...f.profile.agents.Claude, excluded_paths: ["src/edit-1.txt"] } } });
    await f.task("edit-1", claude({ repo: "app", priority: 0, branch: "feat/v", worktree: f.worktree("feat/v") }));
    const start = git(f.app, "rev-parse", "HEAD");
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.deepEqual(deferred(out), { "stray-1": "changes_outside_scope", "stray-commit": "changes_outside_scope", "edit-1": "changes_outside_scope" });
    assert.match(out.deferred[0].detail, /elsewhere\.txt/);
    assert.deepEqual(out.completed.map((c) => c.id), ["doc-1"]);
    assert.equal(git(f.app, "rev-parse", "HEAD"), start);
    assert.equal(git(f.app, "diff", "--cached", "--name-only"), "", "nothing stays staged");
    assert.equal(existsSync(path.join(f.app, "elsewhere.txt")), true, "the agent's files are kept for inspection");
  });

  test("9.17 nothing is committed when validation fails, or when a commit hook refuses or rewrites it", async (t) => {
    const f = await fixture(t, "hooks", [["edit-invalid", claude({ priority: 3 })]]);
    const start = git(f.app, "rev-parse", "HEAD");
    const invalid = await runContinuous(f.options("Claude", simulate), online);
    assert.equal(deferred(invalid)["edit-invalid"], "validation_failed");
    assert.equal(git(f.app, "rev-parse", "HEAD"), start);
    assert.equal(git(f.app, "diff", "--cached", "--name-only"), "");
    const hook = (body) => writeFile(path.join(f.app, ".git", "hooks", "pre-commit"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
    await f.task("edit-invalid", { repo: "app" }, "done");
    for (const [id, body, reason] of [["edit-2", "exit 1", "commit_failed"], ["edit-3", "echo changed > src/edit-3.txt; git add src/edit-3.txt", "commit_differs_from_validated"]]) {
      await hook(body);
      const dir = f.worktree(`feat/${id}`);
      await f.task(id, claude({ repo: "app", branch: `feat/${id}`, worktree: dir }));
      const out = await runContinuous(f.options("Claude", simulate), online);
      assert.equal(deferred(out)[id], reason);
      assert.equal((await f.record(id)).status, "in progress");
    }
  });

  test("9.18 the agent adapter passes the task to a real CLI process and returns only its result", async (t) => {
    const dir = await tempDir(t, "adapter");
    const record = path.join(dir, "task.md"), fake = path.join(dir, "fake.mjs"), seen = path.join(dir, "seen.json");
    await writeFile(record, "---\npaths: [src]\n---\nWrite the greeting\n");
    await writeFile(fake, `import fs from "node:fs"; const args = process.argv.slice(2); const input = fs.readFileSync(0, "utf8");
      fs.writeFileSync(${JSON.stringify(seen)}, JSON.stringify({ args, input }));
      const reply = process.env.FAKE_REPLY; const at = args.indexOf("--output-last-message"); if (at >= 0) fs.writeFileSync(args[at + 1], reply); else console.log(reply);`);
    const adapter = (kind, reply) => execFileSync(process.execPath, [path.join(here, "resume-agent-executor.mjs"), kind, "--", process.execPath, fake], { cwd: dir, encoding: "utf8", env: { ...process.env, DEVLIB_TASK_ID: "t1", DEVLIB_TASK_FILE: record, FAKE_REPLY: reply } }).trim().split("\n").pop();
    for (const kind of ["claude", "codex"]) {
      assert.deepEqual(JSON.parse(adapter(kind, 'Done.\n```json\n{"outcome":"completed","evidence":["x"]}\n```')), { outcome: "completed", evidence: ["x"] });
      assert.equal(JSON.parse(adapter(kind, "I think it works")).outcome, "failed", "prose is not a result");
      const { args, input } = JSON.parse(await readFile(seen, "utf8"));
      assert.match(input, /Write the greeting/);
      assert.ok(!args.some((arg) => /bypass|dangerous|full-access|yolo/i.test(arg)), "the CLI's own limits stay on");
    }
  });

  test("9.19 a task that changes nothing never commits work that was already in the workspace", async (t) => {
    const f = await fixture(t, "foreign", [["doc-1", docs({ priority: 2 })], ["review-1", claude({ open_pr: "https://example.invalid/pr/1" })]]);
    await writeFile(path.join(f.app, "mine.txt"), "unsaved");
    await writeFile(path.join(f.app, "README.md"), "staged edit\n"); git(f.app, "add", "README.md");
    const [head, status] = [git(f.app, "rev-parse", "HEAD"), git(f.app, "status", "--porcelain")];
    const out = await runContinuous(f.options("Claude", simulate), online);
    assert.deepEqual(out.completed.map((c) => c.id), ["doc-1", "review-1"]);
    assert.equal(git(f.app, "rev-parse", "HEAD"), head);
    assert.equal(git(f.app, "status", "--porcelain"), status, "what was staged stays staged");
  });

  test("9.12 interruption stops the executor, releases the lease and keeps the task lock for resumption", async (t) => {
    const f = await fixture(t, "interrupt", [["hang-1", docs()]]);
    const code = `const s = await import(${JSON.stringify(schedulerUrl)}); process.on("message", () => process.emit("SIGINT", "SIGINT"));
      await s.runContinuous(${JSON.stringify(f.options("Claude"))}, { probeFetch: async () => true, probeGithub: async () => true });`;
    const child = spawn(process.execPath, ["--input-type=module", "-e", code], { stdio: ["ignore", "inherit", "inherit", "ipc"] });
    const closed = new Promise((resolve) => child.once("close", resolve));
    for (const until = Date.now() + 20000; !(await f.executed()).length;) {
      assert.ok(Date.now() < until, "the executor started");
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    child.send("interrupt");
    assert.ok((await closed) > 128);
    await f.leaseFree();
    assert.deepEqual(await f.lockFiles(), ["app-hang-1.lock"]);
    assert.equal((await f.record("hang-1")).status, "in progress");
  });
});

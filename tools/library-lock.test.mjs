#!/usr/bin/env node
/**
 * Library-lock test suite for tools/task-lock.mjs (`--library` target).
 * Runs against temporary directories only; never touches active_workspace/.
 * Run: node tools/library-lock.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  assertLibraryHolder,
  claimLibraryLock,
  claimLock,
  handoffLibraryLock,
  libraryLockPath,
  listLocks,
  releaseLibraryLock,
  releaseLock,
  updateSharedFile,
  verifyStaged,
} from "./task-lock.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.join(__dirname, "task-lock.mjs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function runCli(args, env = {}, cwd = process.cwd()) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cliPath, ...args], {
      cwd,
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    child.on("close", (code) => {
      try {
        resolve({ code, json: stdout.trim() ? JSON.parse(stdout.trim()) : null, stderr });
      } catch {
        reject(new Error(`Invalid JSON output (exit ${code}): ${stdout}\n${stderr}`));
      }
    });
  });
}

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "devlib-library-lock-test-"));
const results = {};

try {
  // 1. Ten processes race for the library lock: exactly one wins.
  {
    const lockDir = path.join(tmpRoot, "race");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const runs = await Promise.all(
      Array.from({ length: 10 }, (_, i) =>
        runCli(["claim", "--library", "--agent", `agent-${i + 1}`, "--op", "git merge origin/staging"], env),
      ),
    );
    const winners = runs.filter((r) => r.code === 0 && r.json.status === "ACQUIRED");
    const collisions = runs.filter((r) => r.code === 2 && r.json.status === "COLLISION");
    assert.equal(winners.length, 1, "exactly one process acquires the library lock");
    assert.equal(collisions.length, 9, "the other nine get COLLISION");
    assert.ok(collisions.every((r) => r.json.existing.agent === winners[0].json.record.agent));
    results.libraryRace = { winners: 1, collisions: 9 };
  }

  // 2. Shared-file read-modify-write: 10 concurrent writers, no lost updates.
  {
    const lockDir = path.join(tmpRoot, "rmw");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const board = path.join(tmpRoot, "agent-board.md");
    fs.writeFileSync(board, "# Board\n");
    let retries = 0;
    const writer = async (agent) => {
      for (;;) {
        const c = await runCli(["claim", "--library", "--agent", agent, "--op", "edit agent-board.md"], env);
        if (c.code === 0) break;
        assert.equal(c.json.status, "COLLISION");
        retries++;
        await sleep(20 + Math.random() * 60);
      }
      const a = await runCli(["append-line", "--agent", agent, "--file", board, "--line", `| ${agent} | claimed |`], env);
      assert.equal(a.code, 0, JSON.stringify(a.json));
      const r = await runCli(["release", "--library", "--agent", agent], env);
      assert.equal(r.code, 0);
    };
    await Promise.all(Array.from({ length: 10 }, (_, i) => writer(`writer-${i + 1}`)));
    const rows = fs.readFileSync(board, "utf8").trim().split("\n").slice(1);
    assert.equal(rows.length, 10, "all 10 updates survive");
    assert.equal(new Set(rows).size, 10);
    assert.equal(fs.existsSync(libraryLockPath(lockDir)), false, "lock released at the end");

    // Writing without holding the lock is refused.
    const denied = await runCli(["append-line", "--agent", "rogue", "--file", board, "--line", "x"], env);
    assert.equal(denied.code, 4);
    assert.equal(denied.json.status, "NOT_HELD");
    assert.equal(fs.readFileSync(board, "utf8").includes("\nx\n"), false);
    results.sharedFileRmw = { writers: 10, rowsKept: rows.length, collisionsRetried: retries, unlockedWriteRefused: true };
  }

  // 3. A process killed while holding the lock: the lock survives, is reported
  //    stale, is never auto-broken, and only an owner-authorized handoff recovers it.
  {
    const lockDir = path.join(tmpRoot, "crash");
    const moduleUrl = pathToFileURL(cliPath).href;
    const code = `
      import { claimLibraryLock } from ${JSON.stringify(moduleUrl)};
      const r = claimLibraryLock({ agent: "crashed-agent", op: "git merge origin/staging", ttlMinutes: 0, lockDir: process.env.LOCK_DIR });
      console.log(r.status);
      setInterval(() => {}, 1000);
    `;
    const child = spawn(process.execPath, ["--input-type=module", "-e", code], {
      env: { ...process.env, LOCK_DIR: lockDir },
      stdio: ["ignore", "pipe", "pipe"],
    });
    await new Promise((resolve, reject) => {
      child.stdout.on("data", (d) => (String(d).includes("ACQUIRED") ? resolve() : reject(new Error(String(d)))));
      child.stderr.on("data", (d) => reject(new Error(String(d))));
      child.on("error", reject);
      child.on("exit", (c) => reject(new Error(`child exited early (${c})`)));
    });
    const exited = new Promise((r) => child.on("exit", r));
    child.kill("SIGKILL");
    await exited;

    const after = claimLibraryLock({ agent: "claude", op: "git commit", lockDir });
    assert.equal(after.ok, false);
    assert.equal(after.status, "COLLISION");
    assert.equal(after.existing.agent, "crashed-agent");
    assert.equal(after.stale, true, "expired lock is reported stale");
    assert.match(after.message, /Do not break it/);
    assert.equal(listLocks(lockDir)[0].stale, true);

    assert.equal(releaseLibraryLock({ agent: "claude", lockDir }).status, "NOT_OWNER");
    assert.equal(
      handoffLibraryLock({ fromAgent: "someone-else", toAgent: "claude", authorizedBy: "owner", lockDir }).status,
      "OWNER_MISMATCH",
    );
    const recovered = handoffLibraryLock({ fromAgent: "crashed-agent", toAgent: "claude", authorizedBy: "owner", lockDir });
    assert.equal(recovered.ok, true);
    assert.equal(recovered.record.handoff.authorizedBy, "owner");
    assert.equal(releaseLibraryLock({ agent: "claude", lockDir }).status, "RELEASED");
    results.interruptedHolder = { lockSurvivedKill: true, reportedStale: true, autoBreak: false, ownerHandoffRecovered: true };
  }

  // 4. An interrupted earlier write left a temp file: the target stays intact
  //    and the next update is applied cleanly.
  {
    const lockDir = path.join(tmpRoot, "tmpfile");
    const file = path.join(tmpRoot, "work-split.md");
    fs.writeFileSync(file, "line 1\n");
    fs.writeFileSync(`${file}.99999.1.tmp`, "half-writ");
    assert.equal(claimLibraryLock({ agent: "codex", op: "edit work-split", lockDir }).ok, true);
    const u = updateSharedFile({ file, agent: "codex", lockDir, update: (c) => c + "line 2\n" });
    assert.equal(u.status, "UPDATED");
    assert.equal(fs.readFileSync(file, "utf8"), "line 1\nline 2\n");
    assert.equal(releaseLibraryLock({ agent: "codex", lockDir }).ok, true);
    results.interruptedWrite = { targetIntact: true };
  }

  // 5. Lock order: no task lock while holding the library lock.
  {
    const lockDir = path.join(tmpRoot, "order");
    const task = { branch: "fix/1", worktree: "active_workspace/_wt-1", lockDir };
    assert.equal(claimLibraryLock({ agent: "codex", op: "git pull", lockDir }).ok, true);
    const refused = claimLock({ taskId: "api#1", agent: "codex", ...task });
    assert.equal(refused.status, "LOCK_ORDER");
    const other = claimLock({ taskId: "api#2", agent: "claude", ...task });
    assert.equal(other.status, "ACQUIRED", "another agent's task claim is not blocked");
    assert.equal(releaseLibraryLock({ agent: "codex", lockDir }).ok, true);
    assert.equal(claimLock({ taskId: "api#1", agent: "codex", ...task }).status, "ACQUIRED");
    // Task-then-library order is allowed.
    assert.equal(claimLibraryLock({ agent: "codex", op: "checkpoint", lockDir }).ok, true);
    assert.equal(releaseLibraryLock({ agent: "codex", lockDir }).ok, true);
    assert.equal(releaseLock({ taskId: "api#1", agent: "codex", lockDir }).ok, true);
    results.lockOrder = { libraryThenTaskRefused: true, taskThenLibraryAllowed: true };
  }

  // 6. Holder assertion gates library Git writes.
  {
    const lockDir = path.join(tmpRoot, "assert");
    assert.equal(assertLibraryHolder({ agent: "codex", lockDir }).status, "NOT_HELD");
    assert.equal(claimLibraryLock({ agent: "codex", op: "git push", lockDir }).ok, true);
    assert.equal(assertLibraryHolder({ agent: "codex", lockDir }).status, "HOLDER");
    const cli = await runCli(["assert", "--library", "--agent", "claude"], { DEVLIB_LOCK_DIR: lockDir });
    assert.equal(cli.code, 4);
    assert.equal(cli.json.status, "NOT_OWNER");
    assert.equal(releaseLibraryLock({ agent: "codex", lockDir }).ok, true);
    results.holderAssert = true;
  }

  // 7. Path-scoped staging: only the agent's own paths may be committed.
  {
    const lockDir = path.join(tmpRoot, "staged");
    const repo = path.join(tmpRoot, "repo");
    fs.mkdirSync(path.join(repo, "ui-ux-research"), { recursive: true });
    fs.mkdirSync(path.join(repo, "tasks"), { recursive: true });
    execFileSync("git", ["init", "-q"], { cwd: repo });
    execFileSync("git", ["config", "core.autocrlf", "false"], { cwd: repo });
    fs.writeFileSync(path.join(repo, "ui-ux-research", "roadmap.md"), "mine\n");
    fs.writeFileSync(path.join(repo, "tasks", "engineering.md"), "theirs\n");
    execFileSync("git", ["add", "-A"], { cwd: repo });
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const allow = ["--allow", "ui-ux-research", "--allow", "agent-board.md"];

    const noLock = await runCli(["verify-staged", "--agent", "claude", ...allow], env, repo);
    assert.equal(noLock.json.status, "NOT_HELD");
    assert.equal(claimLibraryLock({ agent: "claude", op: "checkpoint", lockDir }).ok, true);
    const mixed = await runCli(["verify-staged", "--agent", "claude", ...allow], env, repo);
    assert.equal(mixed.code, 5);
    assert.equal(mixed.json.status, "OUTSIDE_SCOPE");
    assert.deepEqual(mixed.json.outside, ["tasks/engineering.md"]);
    execFileSync("git", ["rm", "--cached", "-q", "--", "tasks/engineering.md"], { cwd: repo });
    const clean = await runCli(["verify-staged", "--agent", "claude", ...allow], env, repo);
    assert.equal(clean.code, 0);
    assert.deepEqual(clean.json.staged, ["ui-ux-research/roadmap.md"]);
    execFileSync("git", ["rm", "--cached", "-q", "--", "ui-ux-research/roadmap.md"], { cwd: repo });
    assert.equal(verifyStaged({ agent: "claude", allow: ["ui-ux-research"], cwd: repo, lockDir }).status, "NOTHING_STAGED");
    assert.equal(releaseLibraryLock({ agent: "claude", lockDir }).ok, true);
    results.pathScopedStaging = { foreignPathBlocked: true, ownPathsPass: true };
  }

  console.log(JSON.stringify({ passed: true, checks: Object.keys(results).length, ...results }, null, 2));
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

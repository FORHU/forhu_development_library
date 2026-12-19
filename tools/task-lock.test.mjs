#!/usr/bin/env node
/**
 * Isolated concurrency and edge-case test suite for tools/task-lock.mjs.
 * Runs against temporary directories only — never touches active_workspace/.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  claimLock,
  handoffLock,
  listLocks,
  lockFileName,
  releaseLock,
  resolveLockDir,
} from "./task-lock.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.join(__dirname, "task-lock.mjs");

function runCli(args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cliPath, ...args], {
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
      } catch (e) {
        reject(new Error(`Invalid JSON output (exit ${code}): ${stdout}\n${stderr}`));
      }
    });
  });
}

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "devlib-task-lock-test-"));

try {
  // 1. Canonical lock dir resolution from nested worktree path
  const fakeLib = path.join(tmpRoot, "fake-library");
  const nestedWorktree = path.join(fakeLib, "active_workspace", "_wt-agy-792", "src", "modules");
  fs.mkdirSync(nestedWorktree, { recursive: true });
  fs.writeFileSync(path.join(fakeLib, "AGENTS.md"), "# test\n");
  const resolved = resolveLockDir(nestedWorktree, "");
  assert.equal(resolved, path.join(fakeLib, "active_workspace", ".locks"));

  // 2. Repository-qualified task ID validation
  assert.equal(lockFileName("fox-passport-republic-api#792"), "fox-passport-republic-api-792.lock");
  assert.throws(() => lockFileName("792"), /Invalid repository-qualified taskId/);

  // 3. Real CLI 10-process concurrent claim race
  const raceLockDir = path.join(tmpRoot, "race-locks");
  const agents = Array.from({ length: 10 }, (_, i) => `agent-${i + 1}`);
  const raceResults = await Promise.all(
    agents.map((agent) =>
      runCli(
        [
          "claim",
          "--task",
          "fox-passport-republic-api#792",
          "--agent",
          agent,
          "--branch",
          `fix/792-${agent}`,
          "--worktree",
          `active_workspace/_wt-${agent}-792`,
          "--github-synced",
          "true",
        ],
        { DEVLIB_LOCK_DIR: raceLockDir },
      ),
    ),
  );
  const winners = raceResults.filter((r) => r.code === 0 && r.json?.status === "ACQUIRED");
  const collisions = raceResults.filter((r) => r.code === 2 && r.json?.status === "COLLISION");
  assert.equal(winners.length, 1, "Exactly 1 concurrent process must win the lock");
  assert.equal(collisions.length, 9, "All other 9 concurrent processes must get COLLISION");
  const winnerAgent = winners[0].json.record.agent;

  // 4. Stale lock (backdated 72h) is NEVER auto-deleted by another agent
  const lockFile = winners[0].json.lockPath;
  const oldTime = new Date(Date.now() - 72 * 3600 * 1000);
  fs.utimesSync(lockFile, oldTime, oldTime);
  const staleClaim = claimLock({
    taskId: "fox-passport-republic-api#792",
    agent: "unauthorized-agent",
    branch: "fix/792-steal",
    worktree: "active_workspace/_wt-steal",
    lockDir: raceLockDir,
  });
  assert.equal(staleClaim.ok, false);
  assert.equal(staleClaim.status, "COLLISION");
  assert.equal(staleClaim.existing.agent, winnerAgent);

  // 5. Non-owner cannot release another agent's lock
  const badRelease = releaseLock({
    taskId: "fox-passport-republic-api#792",
    agent: "unauthorized-agent",
    lockDir: raceLockDir,
  });
  assert.equal(badRelease.ok, false);
  assert.equal(badRelease.status, "NOT_OWNER");

  // 6. Explicit owner-authorized handoff transfers lock safely
  const handoff = handoffLock({
    taskId: "fox-passport-republic-api#792",
    fromAgent: winnerAgent,
    toAgent: "antigravity",
    authorizedBy: "rmValdez",
    branch: "fix/792-handoff",
    worktree: "active_workspace/_wt-agy-792",
    note: "Explicit owner handoff after stale-lock check",
    lockDir: raceLockDir,
  });
  assert.equal(handoff.ok, true);
  assert.equal(handoff.status, "HANDED_OFF");
  assert.equal(handoff.record.agent, "antigravity");
  assert.equal(handoff.record.handoff.authorizedBy, "rmValdez");

  // 7. New owner can inspect via listLocks and release cleanly
  const listed = listLocks(raceLockDir);
  assert.equal(listed.length, 1);
  assert.equal(listed[0].agent, "antigravity");
  const released = releaseLock({
    taskId: "fox-passport-republic-api#792",
    agent: "antigravity",
    lockDir: raceLockDir,
  });
  assert.equal(released.ok, true);
  assert.equal(released.status, "RELEASED");
  assert.equal(listLocks(raceLockDir).length, 0);

  console.log(
    JSON.stringify(
      {
        passed: true,
        checks: 7,
        concurrentWorkers: agents.length,
        winner: winnerAgent,
        collisions: collisions.length,
        canonicalWorktreeResolution: true,
        staleLockPreserved: true,
        unauthorizedReleaseBlocked: true,
        authorizedHandoffVerified: true,
      },
      null,
      2,
    ),
  );
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

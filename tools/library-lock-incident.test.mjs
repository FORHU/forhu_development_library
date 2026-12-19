#!/usr/bin/env node
/**
 * Regression suite for the 2026-12-19 library-lock incident.
 *
 * What happened: agent A held the library lock and had an unsaved edit in a
 * shared board file. Agent B ran `claim && edit` on one line and
 * `git add <board> && git commit && git push; rm <lock>` on the next. The claim
 * failed, but the later lines still ran: B committed A's unsaved edit under its
 * own message and deleted A's lock.
 *
 * These tests drive two real competing processes through `task-lock.mjs run`
 * and check that the workflow now fails closed. Temporary directories only.
 * Run: node tools/library-lock-incident.test.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.join(__dirname, "task-lock.mjs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const gitEnv = {
  GIT_AUTHOR_NAME: "test",
  GIT_AUTHOR_EMAIL: "test@example.invalid",
  GIT_COMMITTER_NAME: "test",
  GIT_COMMITTER_EMAIL: "test@example.invalid",
};
const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", env: { ...process.env, ...gitEnv } });

function spawnNode(args, { cwd, env = {} } = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, args, {
      cwd,
      env: { ...process.env, ...gitEnv, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

function makeRepo(root, name) {
  const repo = path.join(root, name);
  fs.mkdirSync(repo, { recursive: true });
  git(repo, "init", "-q");
  git(repo, "config", "core.autocrlf", "false");
  fs.writeFileSync(path.join(repo, "board.md"), "| row |\n");
  fs.writeFileSync(path.join(repo, "notes.md"), "notes\n");
  git(repo, "add", "-A");
  git(repo, "commit", "-q", "-m", "init");
  return repo;
}

const log = (repo) => git(repo, "log", "--format=%s").trim().split("\n");

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "devlib-incident-test-"));
const results = {};

try {
  // 1. The incident, replayed with two competing processes.
  {
    const repo = makeRepo(tmpRoot, "incident");
    const lockDir = path.join(tmpRoot, "incident-locks");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const ready = path.join(tmpRoot, "a-ready");
    const bDone = path.join(tmpRoot, "b-done");

    // Agent A (codex): holds the lock, leaves an unsaved edit, waits for B, then commits and releases.
    const agentA = path.join(tmpRoot, "agent-a.mjs");
    fs.writeFileSync(
      agentA,
      `
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const [cli, repo, ready, bDone] = process.argv.slice(2);
const run = (args) => execFileSync(process.execPath, [cli, ...args], { cwd: repo, encoding: "utf8" });
JSON.parse(run(["claim", "--library", "--agent", "codex", "--op", "board edit"]));
fs.appendFileSync(repo + "/board.md", "| codex unsaved D5 row |\\n");
fs.writeFileSync(ready, "1");
const until = Date.now() + 20000;
while (!fs.existsSync(bDone) && Date.now() < until) await new Promise((r) => setTimeout(r, 50));
const held = JSON.parse(run(["assert", "--library", "--agent", "codex"]));
execFileSync("git", ["add", "--", "board.md"], { cwd: repo });
execFileSync("git", ["commit", "-q", "-m", "codex-board-edit"], { cwd: repo });
JSON.parse(run(["release", "--library", "--agent", "codex"]));
console.log(JSON.stringify({ lockIntactWhenBFinished: held.ok === true }));
`,
    );
    const aPromise = spawnNode([agentA, cliPath, repo, ready, bDone], { cwd: repo, env });
    const until = Date.now() + 10000;
    while (!fs.existsSync(ready) && Date.now() < until) await sleep(25);
    assert.ok(fs.existsSync(ready), "agent A never became ready");

    // Agent B (claude): the same protected operation, now through `run`.
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "records", "--allow", "board.md", "--",
        "git", "commit", "-q", "-am", "claude-records"],
      { cwd: repo, env },
    );
    fs.writeFileSync(bDone, "1");
    const a = await aPromise;
    const aOut = JSON.parse(a.stdout.trim().split("\n").pop());
    const subjects = log(repo);

    assert.equal(b.code, 2, `B must stop with LOCK_NOT_ACQUIRED (exit 2), got ${b.code}: ${b.stderr}`);
    assert.match(b.stderr, /LOCK_NOT_ACQUIRED/);
    assert.ok(!subjects.includes("claude-records"), "B must not commit anything");
    assert.equal(a.code, 0, a.stderr);
    assert.equal(aOut.lockIntactWhenBFinished, true, "A's lock must survive B's attempt");
    assert.equal(subjects[0], "codex-board-edit", "A's edit is committed by A, under A's message");
    assert.match(git(repo, "show", "HEAD", "--", "board.md"), /codex unsaved D5 row/);
    assert.ok(!fs.existsSync(path.join(lockDir, "library.lock")), "lock released by its owner at the end");
    results.incidentReplay = { bExit: b.code, bCommitted: false, aLockIntact: true, aCommittedOwnEdit: true };
  }

  // 2. Lock free, but a shared file has someone else's unsaved edit: refuse, commit nothing, release.
  {
    const repo = makeRepo(tmpRoot, "foreign");
    const lockDir = path.join(tmpRoot, "foreign-locks");
    fs.appendFileSync(path.join(repo, "board.md"), "| someone else's unsaved row |\n");
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "records", "--allow", "board.md", "--",
        "git", "commit", "-q", "-am", "claude-records"],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 6, `expected FOREIGN_CHANGES (exit 6), got ${b.code}: ${b.stderr}`);
    assert.match(b.stderr, /FOREIGN_CHANGES/);
    assert.ok(!log(repo).includes("claude-records"));
    assert.match(fs.readFileSync(path.join(repo, "board.md"), "utf8"), /someone else's unsaved row/, "the edit is left in place");
    assert.ok(!fs.existsSync(path.join(lockDir, "library.lock")), "lock released after refusing");
    results.foreignChangesRefused = true;
  }

  // 3. The protected command fails: its exit code is passed through and the lock is released.
  {
    const repo = makeRepo(tmpRoot, "failing");
    const lockDir = path.join(tmpRoot, "failing-locks");
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "x", "--", process.execPath, "-e", "process.exit(7)"],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 7);
    assert.ok(!fs.existsSync(path.join(lockDir, "library.lock")));
    results.commandFailureReleases = true;
  }

  // 4. A stale lock, even one naming the same agent, is never broken or reused: recovery needs a handoff.
  {
    const repo = makeRepo(tmpRoot, "stale");
    const lockDir = path.join(tmpRoot, "stale-locks");
    fs.mkdirSync(lockDir, { recursive: true });
    const stale = {
      target: "library",
      agent: "claude",
      op: "crashed",
      acquiredAt: "2026-01-01T00:00:00.000Z",
      expiresAt: "2026-01-01T00:10:00.000Z",
      status: "active",
    };
    const lockFile = path.join(lockDir, "library.lock");
    fs.writeFileSync(lockFile, JSON.stringify(stale));
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "x", "--", "git", "commit", "-q", "--allow-empty", "-m", "should-not-run"],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 2);
    assert.ok(!log(repo).includes("should-not-run"));
    assert.deepEqual(JSON.parse(fs.readFileSync(lockFile, "utf8")), stale, "stale lock left untouched");
    results.staleLockNotReused = true;
  }

  // 5. The happy path: edits made inside `run`, only the allowed path staged and committed, lock released.
  {
    const repo = makeRepo(tmpRoot, "happy");
    const lockDir = path.join(tmpRoot, "happy-locks");
    const script = path.join(tmpRoot, "edit-and-commit.mjs");
    fs.writeFileSync(
      script,
      `
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const cli = process.argv[2];
fs.appendFileSync("board.md", "| claude row |\\n");
execFileSync("git", ["add", "--", "board.md"]);
execFileSync(process.execPath, [cli, "verify-staged", "--agent", process.env.TASK_LOCK_AGENT, "--allow", "board.md"]);
execFileSync("git", ["commit", "-q", "-m", "claude-row"]);
`,
    );
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "row", "--allow", "board.md", "--", process.execPath, script, cliPath],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 0, b.stderr);
    assert.equal(log(repo)[0], "claude-row");
    assert.deepEqual(git(repo, "show", "--name-only", "--format=", "HEAD").trim().split("\n"), ["board.md"]);
    assert.ok(!fs.existsSync(path.join(lockDir, "library.lock")));
    results.happyPath = true;
  }

  // 6. A run never releases a lock it did not acquire (another holder after an authorized handoff).
  {
    const repo = makeRepo(tmpRoot, "handoff");
    const lockDir = path.join(tmpRoot, "handoff-locks");
    const script = path.join(tmpRoot, "handoff-mid-run.mjs");
    fs.writeFileSync(
      script,
      `
import { execFileSync } from "node:child_process";
const cli = process.argv[2];
execFileSync(process.execPath, [cli, "handoff", "--library", "--from", "claude", "--to", "codex", "--authorized-by", "owner"]);
`,
    );
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "x", "--", process.execPath, script, cliPath],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 0, b.stderr);
    const lock = JSON.parse(fs.readFileSync(path.join(lockDir, "library.lock"), "utf8"));
    assert.equal(lock.agent, "codex", "the new holder's lock survives the end of the run");
    results.neverReleasesOthersLock = true;
  }

  // 7. Interrupted: the `run` process is killed mid-command. The lock stays (stale, never auto-broken),
  //    nothing half-done is committed, the next run refuses, and only an authorized handoff recovers.
  {
    const repo = makeRepo(tmpRoot, "killed");
    const lockDir = path.join(tmpRoot, "killed-locks");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const slow = path.join(tmpRoot, "slow-edit.mjs");
    fs.writeFileSync(
      slow,
      `
import fs from "node:fs";
fs.appendFileSync("board.md", "| half-done row |\\n");
await new Promise((r) => setTimeout(r, 4000));
`,
    );
    const child = spawn(process.execPath, [cliPath, "run", "--library", "--agent", "claude", "--op", "slow", "--", process.execPath, slow], {
      cwd: repo,
      env: { ...process.env, ...gitEnv, ...env },
      stdio: "ignore",
    });
    const lockFile = path.join(lockDir, "library.lock");
    const until = Date.now() + 5000;
    while (!fs.existsSync(lockFile) && Date.now() < until) await sleep(25);
    await sleep(300);
    child.kill("SIGKILL");
    await new Promise((r) => child.on("close", r));
    await sleep(4500); // let the orphaned command finish if the OS left it running
    assert.ok(fs.existsSync(lockFile), "lock kept after the holder was killed");
    assert.equal(JSON.parse(fs.readFileSync(lockFile, "utf8")).agent, "claude");
    assert.deepEqual(log(repo), ["init"], "nothing committed");
    const other = await spawnNode(
      [cliPath, "run", "--library", "--agent", "codex", "--op", "x", "--", "git", "commit", "-q", "--allow-empty", "-m", "codex-after-kill"],
      { cwd: repo, env },
    );
    assert.equal(other.code, 2, "the next agent is refused while the dead holder's lock stands");
    const rel = await spawnNode([cliPath, "release", "--library", "--agent", "codex"], { cwd: repo, env });
    assert.equal(rel.code, 3, "another agent cannot release it");
    const noAuth = await spawnNode([cliPath, "handoff", "--library", "--from", "claude", "--to", "codex"], { cwd: repo, env });
    assert.notEqual(noAuth.code, 0, "handoff without --authorized-by is refused");
    const ho = await spawnNode(
      [cliPath, "handoff", "--library", "--from", "claude", "--to", "codex", "--authorized-by", "owner"],
      { cwd: repo, env },
    );
    assert.equal(ho.code, 0, ho.stderr);
    const back = await spawnNode([cliPath, "release", "--library", "--agent", "codex"], { cwd: repo, env });
    assert.equal(back.code, 0);
    results.interruptedHolderSafe = true;
  }

  // 8. Another agent's lock cannot be released, replaced or reused by `run`.
  {
    const repo = makeRepo(tmpRoot, "foreign-lock");
    const lockDir = path.join(tmpRoot, "foreign-lock-locks");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const claim = await spawnNode([cliPath, "claim", "--library", "--agent", "codex", "--op", "edit"], { cwd: repo, env });
    assert.equal(claim.code, 0);
    const lockFile = path.join(lockDir, "library.lock");
    const before = fs.readFileSync(lockFile, "utf8");
    const rel = await spawnNode([cliPath, "release", "--library", "--agent", "claude"], { cwd: repo, env });
    const reclaim = await spawnNode([cliPath, "claim", "--library", "--agent", "claude", "--op", "x"], { cwd: repo, env });
    const wrongFrom = await spawnNode(
      [cliPath, "handoff", "--library", "--from", "claude", "--to", "claude", "--authorized-by", "owner"],
      { cwd: repo, env },
    );
    const run = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "x", "--", "git", "commit", "-q", "--allow-empty", "-m", "nope"],
      { cwd: repo, env },
    );
    assert.equal(rel.code, 3);
    assert.equal(reclaim.code, 2);
    assert.equal(wrongFrom.code, 3);
    assert.equal(run.code, 2);
    assert.equal(fs.readFileSync(lockFile, "utf8"), before, "codex's lock is byte-for-byte unchanged");
    assert.ok(!log(repo).includes("nope"));
    results.foreignLockUntouchable = true;
  }

  // 9. Someone else's changes already staged (not just unsaved) also abort, and are left staged.
  {
    const repo = makeRepo(tmpRoot, "staged-foreign");
    const lockDir = path.join(tmpRoot, "staged-foreign-locks");
    fs.appendFileSync(path.join(repo, "board.md"), "| codex staged row |\n");
    git(repo, "add", "--", "board.md");
    fs.writeFileSync(path.join(repo, "new-shared.md"), "untracked\n");
    const b = await spawnNode(
      [cliPath, "run", "--library", "--agent", "claude", "--op", "x", "--allow", "board.md", "--allow", "new-shared.md", "--",
        "git", "commit", "-q", "-m", "claude-sweep"],
      { cwd: repo, env: { DEVLIB_LOCK_DIR: lockDir } },
    );
    assert.equal(b.code, 6, b.stderr);
    assert.ok(!log(repo).includes("claude-sweep"));
    assert.match(git(repo, "diff", "--cached", "--name-only"), /board\.md/, "the other agent's staged change is left staged");
    const dirty = JSON.parse(b.stderr.slice(b.stderr.indexOf("{"))).dirty.sort();
    assert.deepEqual(dirty, ["board.md", "new-shared.md"], "staged and untracked paths both reported");
    results.stagedAndUntrackedForeignAbort = true;
  }

  // 10. Two checkpoints start at the same moment and each edits the same shared file inside `run`:
  //     exactly one runs; every commit holds only its own author's line.
  {
    const repo = makeRepo(tmpRoot, "concurrent");
    const lockDir = path.join(tmpRoot, "concurrent-locks");
    const env = { DEVLIB_LOCK_DIR: lockDir };
    const cp = path.join(tmpRoot, "checkpoint.mjs");
    fs.writeFileSync(
      cp,
      `
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const [cli, who] = process.argv.slice(2);
fs.appendFileSync("board.md", "| " + who + " checkpoint row |\\n");
await new Promise((r) => setTimeout(r, 500));
execFileSync("git", ["add", "--", "board.md"]);
execFileSync(process.execPath, [cli, "verify-staged", "--agent", who, "--allow", "board.md"]);
execFileSync("git", ["commit", "-q", "-m", who + "-checkpoint"]);
`,
    );
    const start = (who) =>
      spawnNode([cliPath, "run", "--library", "--agent", who, "--op", "checkpoint", "--allow", "board.md", "--", process.execPath, cp, cliPath, who], {
        cwd: repo,
        env,
      });
    const [a, b] = await Promise.all([start("codex"), start("claude")]);
    const codes = [a.code, b.code].sort();
    assert.deepEqual(codes, [0, 2], `exactly one checkpoint runs, got ${a.code}/${b.code}`);
    const winner = a.code === 0 ? "codex" : "claude";
    const loser = winner === "codex" ? "claude" : "codex";
    const show = git(repo, "show", "HEAD", "--", "board.md");
    assert.equal(log(repo)[0], `${winner}-checkpoint`);
    assert.match(show, new RegExp(`${winner} checkpoint row`));
    assert.doesNotMatch(show, new RegExp(`${loser} checkpoint row`));
    assert.equal(git(repo, "status", "--porcelain"), "", "the loser left nothing behind");
    // The loser retries after the winner is done and commits only its own line.
    const retry = await start(loser);
    assert.equal(retry.code, 0, retry.stderr);
    const show2 = git(repo, "show", "HEAD", "--", "board.md");
    assert.match(show2, new RegExp(`\\+\\| ${loser} checkpoint row`));
    assert.doesNotMatch(show2, new RegExp(`\\+\\| ${winner} checkpoint row`));
    results.concurrentCheckpoints = { winner, loserRefused: true, retryCommitsOnlyOwnLine: true };
  }

  console.log(JSON.stringify({ ok: true, results }, null, 2));
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

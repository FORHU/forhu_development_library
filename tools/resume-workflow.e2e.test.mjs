import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync, execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cli = path.join(path.dirname(fileURLToPath(import.meta.url)), "resume-workflow.mjs");
function call(args, cwd) {
  const out = spawnSync(process.execPath, [cli, ...args], { cwd, env: process.env, encoding: "utf8", timeout: 20000, windowsHide: true });
  return { status: out.status, stdout: out.stdout, stderr: out.stderr, json: (() => { try { return JSON.parse(out.stdout); } catch { return null; } })() };
}
function git(where, args) { return execFileSync("git", ["-C", where, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); }
async function fixture(tail) {
  const base = await mkdtemp(path.join(os.tmpdir(), "resume-e2e-"));
  const root = path.join(base, "library"), remote = path.join(base, "app.git"), tasks = path.join(base, "tasks"), state = path.join(base, "state"), locks = path.join(base, "locks"), config = path.join(base, "agents.json");
  await mkdir(root); await mkdir(path.join(tasks, "rmValdez"), { recursive: true }); await mkdir(remote); await mkdir(locks);
  execFileSync("git", ["init", "--bare", remote], { stdio: "ignore" });
  git(root, ["init", "-b", "docs/e2e"]); git(root, ["config", "user.name", "test"]); git(root, ["config", "user.email", "test@example.invalid"]); git(root, ["config", "codex.resumeDeveloper", "rmValdez"]);
  await writeFile(path.join(root, "README.md"), "fixture\n"); git(root, ["add", "."]); git(root, ["commit", "-m", "initial"]); git(root, ["remote", "add", "origin", remote]); git(root, ["push", "-u", "origin", "docs/e2e"]);
  await writeFile(config, JSON.stringify({ project: "sample/app", agents: { Codex: { responsibilities: ["qa"] }, Claude: { responsibilities: ["implementation"] } } }));
  const taskDir = path.join(tasks, "rmValdez");
  await writeFile(path.join(taskDir, "implementation.md"), "---\nstatus: in progress\nassigned_agent: Claude\nresponsibilities: [implementation]\npriority: 10\nrepo: app\npaths: [src/feature]\nopen_pr: https://example.invalid/pr/11\n---\n");
  await writeFile(path.join(taskDir, "qa.md"), `---\nstatus: in progress\nassigned_agent: Codex\nresponsibilities: [qa]\npriority: 5\nrepo: app\npaths: [tests/feature]\nworktree: ${path.join(base, "missing-worktree")}\nbranch: docs/e2e\n---\n`);
  await writeFile(path.join(taskDir, "qa-next.md"), "---\nstatus: in progress\nassigned_agent: Codex\nresponsibilities: [qa]\npriority: 1\nrepo: app\npaths: [tests/next]\n---\n");
  return { base, root, remote, tasks, taskDir, state, locks, config, cleanup: () => rm(base, { recursive: true, force: true }) };
}
function common(fixture, agent = "Codex") { return ["run", "--root", fixture.root, "--project", "sample/app", "--agent", agent, "--developer", "rmValdez", "--responsibilities", fixture.config, "--tasks", fixture.tasks, "--checkpoint-dir", fixture.state, "--shared-checkpoint-dir", path.join(fixture.base, "project", "resume"), "--locks", fixture.locks, "--skip-github"]; }

test("end-to-end resume preserves an unpushed commit, picks Codex QA, continues after completion with an open implementation PR, and restores across CLI restart", async () => {
  const f = await fixture();
  try {
    await writeFile(path.join(f.root, "local-only.txt"), "keep me\n"); git(f.root, ["add", "."]); git(f.root, ["commit", "-m", "local unpushed work"]);
    const before = git(f.root, ["rev-parse", "HEAD"]).trim();
    const first = call(common(f), f.root);
    assert.equal(first.status, 0, first.stderr); assert.equal(first.json.mode, "OFFLINE"); assert.equal(first.json.selected, "qa"); assert.equal(first.json.localCheckpoint, true);
    const saved = JSON.parse(await readFile(first.json.checkpoint, "utf8"));
    assert.equal(saved.agent, "Codex"); assert.equal(saved.activeTask, "qa"); assert.equal(saved.repositories[0].branch, "docs/e2e"); assert.equal(saved.repositories[0].sha, before);
    assert.equal(git(f.root, ["rev-parse", "HEAD"]).trim(), before, "resume must preserve the unpushed commit");
    assert.equal(first.json.eligible.includes("qa-next"), true, "open implementation PR must not terminate the Codex queue");
    const concurrent = call(common(f), f.root);
    assert.equal(concurrent.json.reason, "session_already_active");
    await writeFile(path.join(f.taskDir, "qa.md"), "---\nstatus: done\nassigned_agent: Codex\nresponsibilities: [qa]\npriority: 5\nrepo: app\npaths: [tests/feature]\n---\n");
    const next = call([...common(f), "--session-token", first.json.sessionToken], f.root);
    assert.equal(next.status, 0, next.stderr); assert.equal(next.json.selected, "qa-next", "scheduler must select the next eligible task");
    const claude = call(common(f, "Claude"), f.root);
    assert.equal(claude.status, 0, claude.stderr); assert.equal(claude.json.selected, "implementation", "Claude must resume implementation");
    const releaseCodex = call(["session-release", "--dir", path.join(f.state, "sessions"), "--agent", "Codex", "--token", next.json.sessionToken], f.root);
    const releaseClaude = call(["session-release", "--dir", path.join(f.state, "sessions"), "--agent", "Claude", "--token", claude.json.sessionToken], f.root);
    assert.equal(releaseCodex.json.released, true); assert.equal(releaseClaude.json.released, true);
  } finally { await f.cleanup(); }
});

test("end-to-end fetch failure retries twice, records OFFLINE, and continues local QA without changing the branch", async () => {
  const f = await fixture();
  try {
    git(f.root, ["remote", "set-url", "origin", path.join(f.base, "missing-origin", "app.git")]);
    const head = git(f.root, ["rev-parse", "HEAD"]).trim();
    const result = call(common(f), f.root);
    assert.equal(result.status, 0, result.stderr); assert.equal(result.json.mode, "OFFLINE"); assert.equal(result.json.fetchAttempts, 2); assert.equal(result.json.selected, "qa");
    assert.equal(git(f.root, ["rev-parse", "HEAD"]).trim(), head);
    const checkpoint = JSON.parse(await readFile(result.json.checkpoint, "utf8"));
    assert.equal(checkpoint.executionMode, "OFFLINE"); assert.equal(checkpoint.githubVerified, false);
    const release = call(["session-release", "--dir", path.join(f.state, "sessions"), "--agent", "Codex", "--token", result.json.sessionToken], f.root);
    assert.equal(release.json.released, true);
  } finally { await f.cleanup(); }
});

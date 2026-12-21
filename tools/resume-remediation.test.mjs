/**
 * Regression tests for PR #171 review findings 1-8 (finding 9: resume-continuous.test.mjs).
 * Test names start with the finding number. Temp directories only; no network.
 */
import test, { describe } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, realpathSync } from "node:fs";
import { mkdir, readFile, readdir, rm, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as engine from "./resume-engine.mjs";
import { claimLock, handoffLock } from "./task-lock.mjs";
import { call, git, initRepo, library, tempDir } from "./resume-test-helpers.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const engineUrl = pathToFileURL(path.join(here, "resume-engine.mjs")).href;
const task = (extra = {}) => ({ id: "t", status: "in progress", owner: "rmValdez", assignedAgent: "Claude", responsibilities: ["implementation"], dependencies: [], scope: { repo: "app", paths: ["src/a"] }, ...extra });
const me = { agent: "Claude", developer: "rmValdez", responsibilities: ["implementation"] };
const lockOn = (paths, extra = {}) => ({ file: "held.lock", status: "readable", agent: "Codex", scope: { repo: "app", paths }, ...extra });
const blocked = (paths, lockPaths, context) => engine.lockConflict(task({ scope: { repo: "app", paths } }), [lockOn(lockPaths)], "Claude", context).blocked;
const leases = async (f) => (existsSync(f.sessions) ? (await readdir(f.sessions)).filter((n) => n.startsWith("session-")) : []);
const reasonFor = (extra) => { const r = engine.selectNextTask([task(extra)], me); return r.selected ? "selected" : r.skipped[0].reason; };
const runInline = (code) => spawnSync(process.execPath, ["--input-type=module", "-e", code], { encoding: "utf8", timeout: 15000 });

describe("resume remediation", { concurrency: 4 }, () => {
  test("1.1 same path, branch and SHA in a different repository is rejected", () => {
    const repo = (remote) => [{ root: "C:/w/app", remote, worktrees: [{ worktree: "C:/w/app", branch: "refs/heads/feat/x", HEAD: "abc" }] }];
    const recorded = task({ worktree: "C:/w/app", branch: "feat/x", verifiedSha: "abc", scope: { repo: "org/app", paths: ["src"] } });
    const ok = (remote) => engine.validateWorkspace(recorded, repo(remote)).ok;
    assert.equal(ok("https://example.invalid/org/app.git"), true);
    assert.equal(ok("git@example.invalid:org/app.git"), true, "scp-style remotes name the same repository");
    assert.equal(ok("https://example.invalid/org/other.git"), false);
    assert.equal(ok("https://example.invalid/fork/app.git"), false, "a fork is a different repository");
    assert.equal(ok(""), false, "an unknown identity is not a match");
  });

  test("1.2 a bare repository name matching two different repositories is ambiguous", () => {
    const repos = ["org", "fork"].map((o) => ({ root: `C:/w/${o}`, remote: `https://example.invalid/${o}/app.git`, worktrees: [{ worktree: `C:/w/${o}`, branch: "refs/heads/feat/x", HEAD: "abc" }] }));
    assert.equal(engine.validateWorkspace(task({ branch: "feat/x", verifiedSha: "abc" }), repos).ok, false);
  });

  test("1.3 the CLI does not select a task whose recorded worktree is another repository", async (t) => {
    const f = await library(t, "identity");
    await f.task("impl", { assigned_agent: "Claude", responsibilities: ["implementation"], repo: "website", worktree: f.app, branch: "feat/x", verified_sha: f.appSha });
    const out = await call(f.args());
    assert.equal(out.json.selected, null);
    assert.match(out.json.skipped[0].reason, /repository/);
  });

  test("2.1 READ_ONLY from an unverified developer returns no actionable work and persists no trust", async (t) => {
    const f = await library(t, "readonly");
    git(f.root, "config", "--unset", "codex.resumeDeveloper");
    for (const pass of [1, 2]) {
      const out = await call(f.args());
      assert.equal(out.json.mode, "READ_ONLY", `pass ${pass}: a READ_ONLY checkpoint must not verify the next pass`);
      assert.equal(out.json.selected, null);
      assert.deepEqual(out.json.eligible, []);
      assert.equal(out.json.capabilities.editRepository, false);
      assert.equal(JSON.parse(await readFile(out.json.checkpoint, "utf8")).activeTask, null);
      await rm(f.sessions, { recursive: true, force: true });
    }
    assert.equal(existsSync(f.shared), false, "no shared state is written");
  });

  test("2.2 protected mutations are refused by mode", () => {
    for (const operation of ["editRepository", "commit", "claimTaskLock", "updateTaskRecord", "writeSharedCheckpoint", "push", "createPR", "handoff"]) {
      assert.throws(() => engine.assertCapability("READ_ONLY", operation), /READ_ONLY/);
      assert.throws(() => engine.assertCapability("BLOCKED", operation), /BLOCKED/);
      engine.assertCapability("NORMAL", operation);
    }
    for (const operation of ["push", "createPR", "updateTaskRecord", "writeSharedCheckpoint", "handoff"]) assert.throws(() => engine.assertCapability("OFFLINE", operation), /OFFLINE/);
    for (const mode of engine.MODES) for (const operation of ["merge", "deploy", "unknownOperation"]) assert.throws(() => engine.assertCapability(mode, operation), /does not permit/);
    engine.assertCapability("OFFLINE", "editRepository");
    engine.assertCapability("READ_ONLY", "inspect");
  });

  test("2.3 uncertainty is reported as READ_ONLY even when it leaves no candidate", () => {
    assert.equal(engine.classifyMode({ localStateKnown: true, ownershipKnown: true, lockInventoryKnown: false, fetchOk: true, githubOk: true, actionableLocalWork: false }), "READ_ONLY");
  });

  test("3.1 nested clones and linked worktrees are discovered under a Git library root", async (t) => {
    const f = await library(t, "nested");
    await initRepo(path.join(f.root, "active_workspace", "group", "api"), { remote: "https://example.invalid/org/api.git" });
    git(f.app, "worktree", "add", "-q", "-b", "fix/y", path.join(f.root, "active_workspace", "_wt-y"));
    const found = await engine.discoverWorkspaces(f.root);
    const remotes = found.map((r) => r.remote);
    for (const name of ["development_library", "app", "api"]) assert.ok(remotes.includes(`https://example.invalid/org/${name}.git`), `${name} missing from ${remotes}`);
    assert.ok(found.some((r) => r.branch === "fix/y"));
    assert.equal(realpathSync.native(found[0].root), realpathSync.native(f.root), "the library root comes first");
  });

  test("4.1 a missing agent profile, bad config and a failed checkpoint write release the lease", async (t) => {
    const f = await library(t, "lease");
    await f.configure({ project: "sample/app", agents: {} });
    assert.equal((await call(f.args())).json.reason, "agent_profile_missing");
    assert.deepEqual(await leases(f), []);
    await writeFile(f.config, "{ not json");
    assert.equal((await call(f.args())).status, 1);
    assert.deepEqual(await leases(f), []);
    await f.configure({ project: "sample/app", agents: { Claude: { responsibilities: ["implementation"] } } });
    await rm(path.join(f.state, "local"), { recursive: true, force: true });
    await writeFile(path.join(f.state, "local"), "a file where a directory is needed");
    assert.equal((await call(f.args())).status, 1, "the write failure surfaces");
    assert.deepEqual(await leases(f), []);
  });

  test("4.2 a pass that selects nothing releases its own lease; a selecting pass keeps it", async (t) => {
    const f = await library(t, "lease2");
    const release = (token) => call(["session-release", "--dir", f.sessions, "--agent", "Claude", "--token", token]);
    const working = await call(f.args());
    assert.equal(working.json.selected, "impl");
    assert.equal((await leases(f)).length, 1);
    assert.equal((await call(f.args())).json.reason, "session_already_active", "a second session cannot take or clear the lease");
    assert.equal((await leases(f)).length, 1);
    assert.equal((await release("wrong")).json.released, false);
    assert.equal((await release(working.json.sessionToken)).json.released, true);
    await f.task("impl", { assigned_agent: "Claude", repo: "app" }, "done");
    const idle = await call(f.args());
    assert.equal(idle.status, 0);
    assert.equal(idle.json.mode, "BLOCKED");
    assert.equal(idle.json.sessionToken, null);
    assert.deepEqual(await leases(f), []);
  });

  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    test(`4.3 ${signal} releases only the interrupted session's lease`, async (t) => {
      const dir = await tempDir(t, "signal");
      const load = `const e = await import(${JSON.stringify(engineUrl)}); const dir = ${JSON.stringify(dir)};`;
      // Windows cannot deliver a catchable signal from another process, so the child raises it on itself.
      const out = runInline(`${load} const s = await e.acquireSession(dir, { agent: "Claude", developer: "rmValdez" });
        e.releaseSessionOnExit(dir, { agent: "Claude", token: s.token }); setInterval(() => {}, 1000); setTimeout(() => process.emit("${signal}", "${signal}"), 20);`);
      assert.ok(out.status > 128, `exit ${out.status} ${out.stderr}`);
      assert.equal(existsSync(path.join(dir, "session-Claude.json")), false);
      const holder = await engine.acquireSession(dir, { agent: "Claude", developer: "rmValdez" });
      runInline(`${load} e.releaseSessionOnExit(dir, { agent: "Claude", token: "stale" }); process.emit("${signal}", "${signal}");`);
      assert.equal(await engine.releaseSession(dir, { agent: "Claude", token: holder.token }), true, "a stale token leaves the holder's lease");
    });
  }

  test("4.4 a hard-killed session keeps its lease until the owner authorizes recovery", async (t) => {
    const dir = await tempDir(t, "killed");
    const code = `const e = await import(${JSON.stringify(engineUrl)}); const s = await e.acquireSession(${JSON.stringify(dir)}, { agent: "Claude", developer: "rmValdez" }); console.log(s.ok); setInterval(() => {}, 1000);`;
    const child = spawn(process.execPath, ["--input-type=module", "-e", code], { stdio: ["ignore", "pipe", "inherit"] });
    await new Promise((resolve) => child.stdout.once("data", resolve));
    const gone = new Promise((resolve) => child.once("exit", resolve));
    child.kill("SIGKILL");
    await gone;
    const ask = (extra) => engine.acquireSession(dir, { agent: "Claude", developer: "rmValdez", ...extra });
    assert.equal((await ask({})).reason, "session_already_active");
    assert.equal((await ask({ recover: true })).reason, "session_recovery_authorization_required");
    assert.equal((await ask({ recover: true, authorizedBy: "someone" })).reason, "session_recovery_authorization_required");
    assert.equal((await ask({ recover: true, authorizedBy: "rmValdez" })).ok, true);
  });

  test("4.5 an unreadable lease is refused, not thrown, during recovery", async (t) => {
    const dir = await tempDir(t, "corrupt");
    await writeFile(path.join(dir, "session-Claude.json"), "{");
    const out = await engine.acquireSession(dir, { agent: "Claude", developer: "rmValdez", recover: true, authorizedBy: "rmValdez" });
    assert.equal(out.ok, false);
    assert.equal(out.reason, "session_lease_unreadable");
  });

  test("5.1 an unreadable lock with an ambiguous filename blocks every repository", async (t) => {
    const dir = await tempDir(t, "ambiguous");
    // `fox-api#fix-12` and `fox-api-fix#12` both produce this name.
    await writeFile(path.join(dir, "fox-api-fix-12.lock"), "not json");
    const { records } = await engine.readLockInventory(dir);
    assert.equal(records[0].scope, null);
    for (const repo of ["fox-api", "fox-api-fix", "fox", "other"]) assert.equal(engine.lockConflict(task({ scope: { repo, paths: ["src"] } }), records, "Claude").blocked, true, repo);
  });

  test("5.2 an unreadable lock with only one possible repository stays scoped to it", async (t) => {
    const dir = await tempDir(t, "unambiguous");
    await writeFile(path.join(dir, "app-77.lock"), "not json");
    const { records } = await engine.readLockInventory(dir);
    assert.equal(engine.lockConflict(task(), records, "Claude").blocked, true);
    assert.equal(engine.lockConflict(task({ scope: { repo: "mobile", paths: ["src"] } }), records, "Claude").blocked, false);
  });

  test("6.1 dot, parent, separator, case, alias and glob spellings of a locked path conflict", () => {
    for (const spelling of ["./src/a", "src/./a", "src/b/../a", "src//a/", "src\\a", "SRC/A", "src/a/**", "src/a. ", "src/a::$DATA", ".", "", "../app/src/a", "src/../../app/src/a"]) assert.equal(blocked([spelling], ["src/a"]), true, JSON.stringify(spelling));
    for (const other of ["src/b", "./src/ab", "src/a/../b", "tests"]) assert.equal(blocked([other], ["src/a"]), false, other);
  });

  test("6.2 a link or junction to a locked directory conflicts", async (t) => {
    const f = await library(t, "links");
    await mkdir(path.join(f.app, "src", "a"), { recursive: true });
    await mkdir(path.join(f.app, "src", "b"));
    await symlink(path.join(f.app, "src", "a"), path.join(f.app, "alias"), "junction");
    await symlink(path.join(f.app, "missing-target"), path.join(f.app, "dangling"), "junction");
    const context = { repositories: await engine.discoverWorkspaces(f.root) };
    assert.equal(blocked(["alias/new-file.ts"], ["src/a"], context), true);
    assert.equal(blocked([path.join(f.app, "src", "a")], ["src/a"], context), true, "absolute path");
    assert.equal(blocked(["src/b"], ["src/a"], context), false);
    assert.equal(blocked(["dangling/x"], ["src/a"], context), true, "an unresolvable link is unknown scope");
  });

  test("6.3 a link into another repository conflicts with that repository's lock", async (t) => {
    const f = await library(t, "crosslink");
    const api = path.join(f.root, "active_workspace", "api");
    await initRepo(api, { remote: "https://example.invalid/org/api.git" });
    await mkdir(path.join(api, "src"));
    await symlink(path.join(api, "src"), path.join(f.app, "shared"), "junction");
    const context = { repositories: await engine.discoverWorkspaces(f.root) };
    const lock = lockOn([], { scope: { repo: "api", paths: ["src"] } });
    const hits = (paths) => engine.lockConflict(task({ scope: { repo: "app", paths } }), [lock], "Claude", context).blocked;
    assert.equal(hits(["shared/x"]), true);
    assert.equal(hits(["lib"]), false);
  });

  test("6.4 an unresolvable Windows 8.3 short name is unknown scope", () => {
    assert.equal(blocked(["LONGDI~1/x"], ["src/a"]), true);
  });

  test("6.5 repository spellings of the same lock scope conflict", () => {
    const against = (repo) => engine.lockConflict(task(), [lockOn([], { scope: { repo, paths: ["src/a"] } })], "Claude").blocked;
    for (const repo of ["app", "APP", "org/app", "https://example.invalid/org/app.git", "app.git"]) assert.equal(against(repo), true, repo);
    assert.equal(against("org/api"), false);
  });

  test("6.6 a missing or inaccessible lock inventory is unknown, not empty", async (t) => {
    const f = await library(t, "inventory");
    await writeFile(path.join(f.base, "file"), "");
    for (const where of ["nowhere", "file"]) assert.equal((await engine.readLockInventory(path.join(f.base, where))).known, false, where);
    await rm(f.locks, { recursive: true });
    const out = await call(f.args());
    assert.equal(out.json.mode, "READ_ONLY");
    assert.equal(out.json.selected, null);
    const lockTool = (command) => spawnSync(process.execPath, [path.join(here, "task-lock.mjs"), command, "--lock-dir", f.locks], { encoding: "utf8" });
    const listed = lockTool("list");
    assert.notEqual(listed.status, 0);
    assert.equal(JSON.parse(listed.stdout).known, false);
    lockTool("init");
    assert.equal((await call(f.args())).json.selected, "impl", "explicit initialization makes an empty inventory known");
  });

  test("6.7 excluded paths cannot be bypassed by another spelling", () => {
    assert.equal(engine.selectNextTask([task({ scope: { repo: "app", paths: ["./src/x/../secret"] } })], { ...me, excludedPaths: ["src/secret"] }).selected, null);
  });

  test("7.1 human owner, agent assignment and responsibility are separate checks", () => {
    assert.equal(reasonFor({}), "selected");
    assert.equal(reasonFor({ owner: "teammate" }), "owner_mismatch", "a matching agent does not grant another human's task");
    assert.equal(reasonFor({ owner: null }), "owner_missing");
    assert.equal(reasonFor({ assignedAgent: "Codex" }), "agent_mismatch", "a matching owner does not grant another agent's task");
    assert.equal(reasonFor({ responsibilities: ["qa"] }), "agent_mismatch");
  });

  test("7.2 only the human owner can delegate, to the named agent or developer, until expiry", () => {
    const toAgent = (delegation) => reasonFor({ assignedAgent: "Codex", delegation: { agent: "Claude", authorizedBy: "rmValdez", ...delegation } });
    assert.equal(toAgent({}), "selected");
    assert.equal(toAgent({ authorizedBy: "Codex" }), "delegation_unauthorized");
    assert.equal(toAgent({ authorizedBy: null }), "delegation_unauthorized");
    assert.equal(toAgent({ agent: "Gemini" }), "agent_mismatch");
    assert.equal(toAgent({ expires: "2020-01-01" }), "delegation_expired");
    assert.equal(toAgent({ expires: "whenever" }), "delegation_expired");
    const toHuman = (authorizedBy, extra = {}) => reasonFor({ owner: "teammate", delegation: { developer: "rmValdez", authorizedBy }, ...extra });
    assert.equal(toHuman("teammate"), "selected");
    assert.equal(toHuman("rmValdez"), "delegation_unauthorized", "no self-delegation");
    assert.equal(toHuman("teammate", { assignedAgent: "Codex" }), "agent_mismatch", "delegating the human role does not delegate the agent role");
  });

  test("7.3 the CLI skips a teammate's task and reads delegation from the record", async (t) => {
    const f = await library(t, "owner", { tasks: [
      ["lent", { assigned_agent: "Codex   # the usual agent", responsibilities: ["implementation"], delegated_agent: "Claude", delegation_authorized_by: "rmValdez", repo: "app" }],
      ["theirs", { owner: "teammate", assigned_agent: "Claude", responsibilities: ["implementation"], priority: 9, repo: "app" }],
    ] });
    const out = await call(f.args());
    assert.equal(out.json.selected, "lent");
    assert.deepEqual(out.json.skipped.map((s) => [s.id, s.reason]), [["theirs", "owner_mismatch"]]);
  });

  test("7.4 a task lock that records its owner accepts a handoff only from that owner", async (t) => {
    const lockDir = await tempDir(t, "handoff");
    claimLock({ taskId: "app#1", agent: "Claude", owner: "rmValdez", branch: "b", worktree: "w", lockDir });
    const by = (authorizedBy) => handoffLock({ taskId: "app#1", fromAgent: "Claude", toAgent: "Codex", authorizedBy, branch: "b", worktree: "w", lockDir });
    assert.equal(by("Codex").status, "NOT_AUTHORIZED");
    assert.equal(by("teammate").status, "NOT_AUTHORIZED");
    const done = by("rmValdez");
    assert.equal(done.status, "HANDED_OFF");
    assert.equal(done.record.owner, "rmValdez");
  });

  const cp = (activeTask, revision, day) => ({ project: "p", agent: "Claude", developer: "rmValdez", activeTask, ...(revision ? { revision, checkpointedAt: `2026-12-0${day}T00:00:00Z` } : {}) });
  const files = async (t, shared, local) => {
    const base = await tempDir(t, "cp");
    const at = { sharedPath: path.join(base, "shared.json"), localPath: path.join(base, "local.json") };
    for (const [file, value] of [[at.sharedPath, shared], [at.localPath, local]]) if (value) await writeFile(file, typeof value === "string" ? value : JSON.stringify(value));
    return at;
  };
  const read = (at) => engine.readCheckpoint(at.sharedPath, at.localPath);

  test("8.1 the newer revision and timestamp win on either side", async (t) => {
    for (const pair of [[cp("old", 1, 1), cp("new", 2, 2)], [cp("new", 2, 2), cp("old", 1, 1)]]) {
      const got = await read(await files(t, ...pair));
      assert.equal(got.data.activeTask, "new");
      assert.ok(!got.conflict);
    }
  });

  test("8.2 contradictory, equal-revision, undated or torn checkpoints are a conflict", async (t) => {
    for (const pair of [[cp("a", 3, 1), cp("b", 2, 2)], [cp("a", 2, 1), cp("b", 2, 2)], [cp("a"), cp("b")], ["{ torn", cp("b", 2, 2)]]) assert.ok((await read(await files(t, ...pair))).conflict, JSON.stringify(pair));
  });

  test("8.3 two machines that diverge offline conflict even when one has the higher revision", async (t) => {
    const at = await files(t);
    await engine.writeCheckpoint(cp("start"), at);
    const base = (await read(at)).data;
    await engine.writeCheckpoint(cp("offline-1"), { ...at, base, sharedWritable: false });
    await engine.writeCheckpoint(cp("offline-2"), { ...at, base: (await read(at)).data, sharedWritable: false });
    const descendant = await read(at);
    assert.equal(descendant.data.activeTask, "offline-2");
    assert.ok(!descendant.conflict, "a descendant is newer, not a conflict");
    await engine.writeCheckpoint(cp("other-machine"), { ...at, base });
    assert.ok((await read(at)).conflict);
  });

  test("8.4 a writer holding stale state cannot overwrite a newer checkpoint", async (t) => {
    const at = await files(t);
    await engine.writeCheckpoint(cp("one"), at);
    const base = (await read(at)).data;
    const names = ["x", "y", "z"];
    const writes = await Promise.all(names.map((id) => engine.writeCheckpoint(cp(id), { ...at, base })));
    assert.equal(writes.filter((w) => w.written).length, 1, "one of three concurrent writers from the same base wins");
    assert.equal(JSON.parse(await readFile(at.sharedPath, "utf8")).activeTask, names[writes.findIndex((w) => w.written)]);
    assert.equal((await engine.writeCheckpoint(cp("no-base"), at)).written, false);
  });

  test("8.5 the CLI reports a conflict, keeps both versions and still schedules", async (t) => {
    const f = await library(t, "cpconflict");
    const local = path.join(f.state, "local", "sample/app", "Claude.json"), shared = path.join(f.shared, "Claude.json");
    await mkdir(path.dirname(local), { recursive: true });
    await mkdir(f.shared);
    const a = JSON.stringify({ ...cp("a", 2, 1), project: "sample/app" }), b = JSON.stringify({ ...cp("b", 2, 2), project: "sample/app" });
    await writeFile(shared, a);
    await writeFile(local, b);
    const out = await call(f.args());
    assert.ok(out.json.checkpointConflict);
    assert.equal(out.json.selected, "impl");
    assert.equal(await readFile(shared, "utf8"), a);
    assert.equal(await readFile(local, "utf8"), b);
    const resolve = (by) => call(["checkpoint-resolve", "--agent", "Claude", "--project", "sample/app", "--developer", "rmValdez", "--checkpoint-dir", f.state, "--shared-checkpoint-dir", f.shared, "--keep", "local", "--authorized-by", by]);
    assert.equal((await resolve("Claude")).json.ok, false);
    const fixed = await resolve("rmValdez");
    assert.equal(fixed.json.ok, true);
    assert.equal(await readFile(fixed.json.archived, "utf8"), a, "the version not kept is archived");
    assert.ok(!(await read({ sharedPath: shared, localPath: local })).conflict);
  });
});

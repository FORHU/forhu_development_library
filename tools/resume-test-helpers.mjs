/** Shared fixtures for the resume regression suites. Everything lives in a temp directory. */
import { execFileSync, spawn } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const cli = path.join(path.dirname(fileURLToPath(import.meta.url)), "resume-workflow.mjs");
export const git = (cwd, ...args) => execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

export async function initRepo(dir, { branch = "feat/x", remote = null } = {}) {
  await mkdir(dir, { recursive: true });
  git(dir, "init", "-q", "-b", branch);
  for (const [key, value] of [["user.name", "test"], ["user.email", "test@example.invalid"], ["commit.gpgsign", "false"], ["core.autocrlf", "false"]]) git(dir, "config", key, value);
  if (remote) git(dir, "remote", "add", "origin", remote);
  await writeFile(path.join(dir, "README.md"), "fixture\n");
  git(dir, "add", ".");
  git(dir, "commit", "-qm", "initial");
  return git(dir, "rev-parse", "HEAD");
}

export async function tempDir(t, name) {
  const base = await mkdtemp(path.join(os.tmpdir(), `resume-${name}-`));
  t.after(() => rm(base, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }));
  return base;
}

export function taskText(fields, state = "in progress") {
  const all = { status: "active", owner: "rmValdez", ...fields };
  const lines = Object.entries(all).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`);
  return `---\n${lines.join("\n")}\n---\n\n## Status and resume point\n\n- **State:** ${state}\n`;
}

/** Library root (a Git repository) + nested clone `active_workspace/app` + one Claude task. */
export async function library(t, name, { tasks = null, config = null, appRemote = "https://example.invalid/org/app.git" } = {}) {
  const base = await tempDir(t, name);
  const root = path.join(base, "library");
  const f = {
    base, root,
    app: path.join(root, "active_workspace", "app"),
    locks: path.join(root, "active_workspace", ".locks"),
    state: path.join(base, "state"),
    sessions: path.join(base, "state", "sessions"),
    shared: path.join(base, "shared"),
    config: path.join(base, "agents.json"),
    tasks: path.join(base, "tasks"),
    taskDir: path.join(base, "tasks", "rmValdez"),
  };
  await initRepo(root, { branch: "docs/library", remote: "https://example.invalid/org/development_library.git" });
  await writeFile(path.join(root, ".git", "info", "exclude"), "active_workspace/\n");
  git(root, "config", "codex.resumeDeveloper", "rmValdez");
  f.appSha = await initRepo(f.app, { remote: appRemote });
  await mkdir(f.locks, { recursive: true });
  await mkdir(f.taskDir, { recursive: true });
  f.configure = (value) => writeFile(f.config, JSON.stringify(value));
  await f.configure(config ?? { project: "sample/app", agents: { Claude: { responsibilities: ["implementation"] }, Codex: { responsibilities: ["qa"] } } });
  f.task = (id, fields, state) => writeFile(path.join(f.taskDir, `${id}.md`), taskText(fields, state));
  for (const [id, fields, state] of tasks ?? [["impl", { assigned_agent: "Claude", responsibilities: ["implementation"], repo: "app", paths: ["src"] }]]) await f.task(id, fields, state);
  f.args = (agent = "Claude", ...extra) => ["run", "--root", root, "--project", "sample/app", "--agent", agent, "--developer", "rmValdez", "--responsibilities", f.config, "--tasks", f.tasks, "--checkpoint-dir", f.state, "--shared-checkpoint-dir", f.shared, "--locks", f.locks, "--skip-fetch", "--skip-github", ...extra];
  return f;
}

export function call(args, { env = process.env } = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [cli, ...args], { env, windowsHide: true });
    let stdout = "", stderr = "";
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    child.on("close", (status) => {
      let json = null;
      try { json = JSON.parse(stdout); } catch { }
      resolve({ status, stdout, stderr, json });
    });
  });
}

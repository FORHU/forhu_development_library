/**
 * Executor for `resume-workflow.mjs continuous` that hands one task to an agent CLI.
 *
 *   node tools/resume-agent-executor.mjs <claude|codex> [-- <command> [arguments...]]
 *
 * The agent only edits files, inside its CLI's normal limits. The scheduler validates and commits.
 * The part after `--` replaces the default command, for example with a full path or a model option.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const [kind, separator, ...custom] = process.argv.slice(2);
const temp = mkdtempSync(path.join(os.tmpdir(), "resume-agent-"));
const reply = path.join(temp, "reply.txt");
const limits = {
  claude: ["-p", "--output-format", "text", "--permission-mode", "acceptEdits", "--tools", "Read,Edit,Write,Glob,Grep", "--strict-mcp-config", "--no-session-persistence"],
  codex: ["exec", "--sandbox", "workspace-write", "--ephemeral", "--output-last-message", reply, "-"],
}[kind];

const prompt = () => `Complete the task below in the current directory (task ${process.env.DEVLIB_TASK_ID}, repository ${process.env.DEVLIB_REPO}).

- Change only files inside the task's "paths". If there are none, any file in this repository.
- Do not run git commands that change anything, and do not edit the task record. The scheduler validates your edits, commits them and updates the record.
- If the task asks for review or QA, change nothing and report what you checked.
- If you cannot finish without a decision or access you do not have, stop and report "blocked".

End your reply with exactly one line of JSON:
{"outcome":"completed","evidence":["what you did or checked"]}
or {"outcome":"blocked","reason":"..."} or {"outcome":"failed","reason":"..."}

Task record:

${readFileSync(process.env.DEVLIB_TASK_FILE, "utf8")}`;

function lastResult(text) {
  for (const line of text.split(/\r?\n/).reverse()) {
    try { const value = JSON.parse(line.trim()); if (value?.outcome) return value; } catch { /* prose */ }
  }
  return null;
}

function main() {
  if (!limits || (separator !== undefined && (separator !== "--" || !custom.length))) return { outcome: "failed", reason: "usage: resume-agent-executor.mjs <claude|codex> [-- <command> [arguments...]]" };
  const [command, ...args] = custom.length ? custom : [kind];
  const run = spawnSync(command, [...args, ...limits], { input: prompt(), encoding: "utf8", windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
  if (run.error || run.status !== 0) return { outcome: "failed", reason: `${kind} CLI: ${run.error?.message ?? `exit ${run.status}: ${(run.stderr || run.stdout).trim().slice(-500)}`}` };
  let text = run.stdout;
  if (kind === "codex") try { text = readFileSync(reply, "utf8"); } catch { text = ""; }
  return lastResult(text) ?? { outcome: "failed", reason: `the agent gave no result line: ${text.trim().slice(-300)}` };
}

try { console.log(JSON.stringify(main())); } finally { rmSync(temp, { recursive: true, force: true }); }

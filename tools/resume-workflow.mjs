/** Command line for the resume scheduler. See .claude/skills/resume/SKILL.md. */
import path from "node:path";
import { acquireSession, releaseSession, resolveCheckpoint } from "./resume-engine.mjs";
import { runContinuous, runPass } from "./resume-scheduler.mjs";

const FLAGS = new Set(["recover-session", "skip-fetch", "skip-github"]);
const USAGE = `usage: node tools/resume-workflow.mjs <command> [options]
  run | continuous    --root <library> --project <group/project> --agent <agent> --developer <login> --responsibilities <json>
                      --tasks <dir> --checkpoint-dir <dir> --shared-checkpoint-dir <dir> --locks <dir>
                      [--skip-fetch] [--skip-github] [--session-token <token>] [--recover-session --authorized-by <login>]
  continuous          [--pr-mode defer|create|simulate] [--authorized-by <login>] [--max-passes <n>]
  checkpoint-resolve  --project <p> --agent <a> --developer <login> --checkpoint-dir <dir> --shared-checkpoint-dir <dir>
                      --keep shared|local --authorized-by <login>
  session-acquire | session-release  --dir <dir> --agent <agent> [--developer <login>] [--token <token>]`;

function argsOf([command, ...rest]) {
  const args = { command };
  for (let i = 0; i < rest.length; i += 1) {
    if (!rest[i].startsWith("--")) throw new Error(`unexpected argument: ${rest[i]}`);
    const key = rest[i].slice(2);
    if (FLAGS.has(key)) args[key] = true;
    else if (rest[i + 1] === undefined) throw new Error(`--${key} needs a value`);
    else args[key] = rest[++i];
  }
  return args;
}

const need = (args, ...keys) => { for (const key of keys) if (!args[key]) throw new Error(`${args.command} requires --${key}`); };

const commands = {
  run: (args) => runPass(args),
  continuous: (args) => runContinuous(args),
  "checkpoint-resolve": (args) => {
    need(args, "project", "agent", "developer", "checkpoint-dir", "shared-checkpoint-dir", "keep");
    return resolveCheckpoint({
      sharedPath: path.resolve(args["shared-checkpoint-dir"], `${args.agent}.json`),
      localPath: path.resolve(args["checkpoint-dir"], "local", args.project, `${args.agent}.json`),
      keep: args.keep, developer: args.developer, authorizedBy: args["authorized-by"],
    });
  },
  "session-acquire": (args) => {
    need(args, "dir", "agent", "developer");
    return acquireSession(path.resolve(args.dir), { agent: args.agent, developer: args.developer, token: args.token ?? null, recover: Boolean(args["recover-session"]), authorizedBy: args["authorized-by"] ?? null });
  },
  "session-release": async (args) => {
    need(args, "dir", "agent", "token");
    return { released: await releaseSession(path.resolve(args.dir), { agent: args.agent, token: args.token }) };
  },
};

async function main() {
  const args = argsOf(process.argv.slice(2));
  if (!Object.hasOwn(commands, args.command ?? "")) throw new Error(USAGE);
  console.log(JSON.stringify(await commands[args.command](args), null, 2));
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });

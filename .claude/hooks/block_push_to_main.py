"""Claude Code PreToolUse hook: block pushes to protected branches, PR merges, and branch deletion.

Reads the hook payload on stdin and exits 2 (blocking the command) when a Bash or
PowerShell command pushes to `main`, `master`, or `staging`, in the library or in any code
clone, merges a pull request with `gh` (the user merges manually on GitHub), or deletes a
branch, local or remote (branches are kept for audit and rollback). Commands are found
wherever they run, including PowerShell forms such as `if ($?) { git push ... }` and
`& git push ...`. Feature-branch pushes pass. This is a Claude Code safeguard only; other
tools ignore it.
"""
import json
import re
import shlex
import subprocess
import sys

# main/master: production; staging: the integration branch, where a push can deploy
PROTECTED = {"main", "master", "staging"}
# a token that runs the next token as a command (PowerShell `&`, shell keywords, wrappers)
COMMAND_LEADERS = {"&", "sudo", "command", "exec", "then", "do", "else", "time", "/c"}
# git push options that take a separate value
PUSH_OPTS_WITH_VALUE = {"--repo", "-o", "--push-option", "--receive-pack", "--exec"}
# git global options that take a separate value
GIT_OPTS_WITH_VALUE = {"-C", "-c", "--git-dir", "--work-tree", "--namespace"}


def current_branch(repo_dir):
    cmd = ["git"] + (["-C", repo_dir] if repo_dir else []) + ["rev-parse", "--abbrev-ref", "HEAD"]
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=10).stdout.strip()
    except Exception:
        return ""


def branch_name(ref):
    return ref[len("refs/heads/"):] if ref.startswith("refs/heads/") else ref


def git_problem(tokens):
    """Return a reason string if this git command pushes to a protected branch or deletes one."""
    i, repo_dir = 1, None
    while i < len(tokens) and tokens[i].startswith("-"):
        if tokens[i] in GIT_OPTS_WITH_VALUE and i + 1 < len(tokens):
            if tokens[i] == "-C":
                repo_dir = tokens[i + 1]
            i += 2
        else:
            i += 1
    if i >= len(tokens):
        return None
    if tokens[i] == "branch":
        for arg in tokens[i + 1:]:
            if arg == "--delete" or re.fullmatch(r"-[a-zA-Z]*[dD][a-zA-Z]*", arg):
                return f"`git branch {arg}` deletes a branch"
        return None
    if tokens[i] != "push":
        return None

    positional, args = [], tokens[i + 1:]
    j = 0
    while j < len(args):
        arg = args[j]
        if arg in ("--delete", "-d"):
            return f"`git push {arg}` deletes a remote branch"
        if arg in ("--all", "--mirror"):
            return f"`{arg}` pushes every branch, including main"
        if arg in PUSH_OPTS_WITH_VALUE:
            j += 2
            continue
        if not arg.startswith("-"):
            positional.append(arg)
        j += 1

    refspecs = positional[1:]  # positional[0] is the remote
    if not refspecs:
        branch = current_branch(repo_dir)
        if branch in PROTECTED:
            return f"the current branch is `{branch}`, so a bare push updates it"
        return None
    for spec in refspecs:
        spec = spec.lstrip("+")
        src, _, dst = spec.partition(":")
        if spec.startswith(":") and dst:
            return f"`{spec}` deletes the remote branch `{branch_name(dst)}`"
        target = dst if dst else src
        if target == "HEAD":
            target = current_branch(repo_dir)
        if branch_name(target) in PROTECTED:
            return f"`{spec}` updates `{branch_name(target)}`"
    return None


def merge_problem(tokens):
    """Return a reason string if this gh command merges a pull request."""
    if any(tokens[k:k + 2] == ["pr", "merge"] for k in range(1, len(tokens) - 1)):
        return "`gh pr merge` merges a pull request"
    if "api" in tokens and any(re.search(r"/pulls/\d+/merge\b", t) for t in tokens):
        return "the GitHub API call merges a pull request"
    return None


def strip_heredocs(command):
    """Drop heredoc bodies (`<<'EOF'` ... `EOF`): they are data, such as commit messages."""
    lines, out, delimiter = command.split("\n"), [], None
    for line in lines:
        if delimiter is not None:
            if line.strip() == delimiter:
                delimiter = None
            continue
        out.append(line)
        match = re.search(r"<<-?\s*(['\"]?)([A-Za-z_]\w*)\1", line)
        if match:
            delimiter = match.group(2)
    return "\n".join(out)


def commands(segment):
    """Yield the tokens of each command run in a segment, from its program name onward."""
    try:
        raw = shlex.split(segment, posix=True)
    except ValueError:
        return
    tokens = [t.strip("{}()") for t in raw]  # PowerShell blocks: `{ git ...}`, `{git`
    first = next((k for k, t in enumerate(tokens) if t), None)
    for k, tok in enumerate(tokens):
        if not tok:
            continue
        prev_raw, prev = (raw[k - 1], tokens[k - 1]) if k else ("", "")
        if (
            k == first
            or raw[k].startswith(("{", "("))
            or prev_raw.endswith(("{", "(", ")"))
            or prev_raw in COMMAND_LEADERS
            or re.match(r"^[A-Za-z_]\w*=", prev)  # VAR=value git ...
        ):
            program = re.split(r"[\\/]", tok)[-1].lower()  # also C:\...\git.exe
            yield program, tokens[k:]


def main():
    try:
        payload = json.load(sys.stdin)
    except Exception:
        return 0
    command = strip_heredocs((payload.get("tool_input") or {}).get("command") or "")
    for segment in re.split(r"&&|\|\||[;|\n]", command):
        for program, tokens in commands(segment):
            if program in ("gh", "gh.exe"):
                reason = merge_problem(tokens)
                if reason:
                    print(
                        f"Blocked: {reason}. Agents never merge pull requests; "
                        "report the pull request link and the user merges it manually on GitHub.",
                        file=sys.stderr,
                    )
                    return 2
                continue
            if program not in ("git", "git.exe"):
                continue
            reason = git_problem(tokens)
            if reason and "delete" in reason:
                print(
                    f"Blocked: {reason}. Agents never delete branches; "
                    "the user deletes one manually if wanted.",
                    file=sys.stderr,
                )
                return 2
            if reason:
                print(
                    f"Blocked: direct push to a protected branch ({reason}). "
                    "Push a task branch and open a pull request instead. "
                    "The user merges pull requests manually on GitHub.",
                    file=sys.stderr,
                )
                return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())

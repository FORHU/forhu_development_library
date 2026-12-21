/**
 * Repository identity and lock-scope comparison. Every uncertain answer is "overlaps":
 * a path or repository that cannot be resolved must never look independent.
 */
import { lstatSync, realpathSync } from "node:fs";
import path from "node:path";

/** Remote URL without credentials, query or fragment. */
export function sanitizeRemoteIdentity(remote) {
  const value = String(remote ?? "").trim();
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      return `${url.protocol}//${url.host}${url.pathname}`;
    } catch {
      return value.replace(/^([^/]*:\/\/)[^/]*@/, "$1").split("?")[0].split("#")[0];
    }
  }
  return value.split("?")[0].split("#")[0];
}

/** `{ host, owner, name }` from a URL, scp-style remote, local path, `owner/name` or `name`. */
export function repositoryIdentity(value) {
  let text = sanitizeRemoteIdentity(value).replaceAll("\\", "/").replace(/\/+$/, "").replace(/\.git$/i, "").toLowerCase();
  let host = "";
  const url = text.match(/^[a-z][a-z0-9+.-]*:\/\/([^/]*)\/*(.*)$/);
  const scp = url ? null : text.match(/^(?:[^/@]+@)?([^/:]{2,}):(.+)$/);
  if (url ?? scp) [, host, text] = url ?? scp;
  const segments = text.split("/").filter(Boolean);
  const name = segments.pop() ?? "";
  return name ? { host, owner: segments.join("/"), name } : null;
}

/** Fail-closed: true unless the two names provably denote different repositories. */
export function sameRepository(a, b) {
  if (!a || !b) return true;
  if (a.name !== b.name) return false;
  return !a.owner || !b.owner || `/${a.owner}`.endsWith(`/${b.owner}`) || `/${b.owner}`.endsWith(`/${a.owner}`);
}

/** Strict: true only when `actual` (a discovered remote) is proven to be the declared repository. */
function isDeclaredRepository(declared, actual) {
  if (!declared || !actual || declared.name !== actual.name) return false;
  if (declared.host && declared.host !== actual.host) return false;
  if (!declared.owner || declared.owner === actual.owner) return true;
  return !actual.host && `/${actual.owner}`.endsWith(`/${declared.owner}`);
}

/** Discovered repositories matching a declared name. `library` names the library root itself. */
export function repositoriesFor(name, repositories = []) {
  const root = repositories.find((repo) => repo.libraryRoot);
  if (root && String(name).toLowerCase() === "library") return [root];
  const declared = repositoryIdentity(name);
  return repositories.filter((repo) => isDeclaredRepository(declared, repositoryIdentity(repo.remote)));
}

/** Resolve links and Windows aliases for the deepest existing ancestor; null when unresolvable. */
export function realPath(value) {
  const rest = [];
  for (let current = path.resolve(value); ; current = path.dirname(current)) {
    try {
      const resolved = path.join(realpathSync.native(current), ...rest);
      return rest.some((segment) => /~\d/.test(segment)) ? null : resolved;
    } catch (error) {
      if (!["ENOENT", "ENOTDIR"].includes(error.code)) return null;
      try { lstatSync(current); return null; } catch { /* does not exist: resolve its parent */ }
      if (path.dirname(current) === current) return path.resolve(value);
      rest.unshift(path.basename(current));
    }
  }
}

const key = (value) => value.replaceAll("\\", "/").replace(/\/+$/, "").toLowerCase();
export const pathKey = (value) => key(realPath(value) ?? path.resolve(value));
const within = (child, parent) => parent === "" || child === parent || child.startsWith(`${parent}/`);
const isLink = (value) => { try { return lstatSync(value).isSymbolicLink(); } catch { return false; } };
const UNKNOWN = Object.freeze({ unknown: true });

/**
 * Canonical form of one scope path. `rel` is relative to the repository (null when outside it),
 * `abs` is the resolved location (null when the repository is not on this machine).
 * `roots` are the repository's checkouts, preferred first; `allRoots` every discovered checkout.
 */
export function canonicalPath(value, roots = [], allRoots = roots) {
  if (typeof value !== "string" || value.includes("\0")) return UNKNOWN;
  let text = value.normalize("NFC").replaceAll("\\", "/").replace(/^\/\/[?.]\//, "");
  if (process.platform === "win32") text = text.replace(/^\/([a-z])(?=\/|$)/i, "$1:");
  const drive = text.match(/^[a-z]:/i)?.[0] ?? "";
  if (drive && text.length > 2 && text[2] !== "/") return UNKNOWN; // drive-relative
  const absolute = Boolean(drive) || text.startsWith("/");
  const prefix = drive ? `${drive}/` : text.startsWith("//") ? "//" : "/";
  const base = absolute ? prefix : roots[0];
  const segments = [];
  let escaped = 0;
  for (const raw of text.slice(drive.length).split("/")) {
    if (raw === "" || raw === ".") continue;
    if (/[*?{]/.test(raw)) break; // a glob covers its whole parent directory
    if (raw === "..") {
      if (base && isLink(path.join(base, ...segments))) return UNKNOWN;
      if (segments.length) segments.pop(); else escaped += 1;
      continue;
    }
    const clean = raw.replace(/:.*$/, "").replace(/[. ]+$/, ""); // NTFS streams, trailing dots and spaces
    if (!clean) return UNKNOWN;
    segments.push(clean);
  }
  if (!base) {
    if (escaped || segments.some((segment) => /~\d/.test(segment))) return UNKNOWN;
    return { rel: key(segments.join("/")), abs: null };
  }
  const resolved = realPath(path.join(base, ...Array(absolute ? 0 : escaped).fill(".."), ...segments));
  if (!resolved) return UNKNOWN;
  const abs = key(resolved);
  // The deepest checkout containing the path owns it: a nested clone is not part of its parent.
  const owner = allRoots.map(pathKey).filter((root) => within(abs, root)).sort((a, b) => b.length - a.length)[0];
  const inside = owner !== undefined && roots.some((root) => pathKey(root) === owner);
  return { rel: inside ? abs.slice(owner.length + 1) : null, abs };
}

export function pathsOverlap(a, b, sameRepo = true) {
  if (a.unknown || b.unknown) return true;
  const meet = (x, y) => within(x, y) || within(y, x);
  if (a.rel !== null && b.rel !== null) return sameRepo && meet(a.rel, b.rel);
  return a.abs && b.abs ? meet(a.abs, b.abs) : true;
}

/** Files not inside any allowed path, or inside an excluded one. No allowed paths means the whole checkout. */
export function filesOutsideScope(files, { allowed = [], excluded = [], checkout }) {
  const canonical = (list) => list.map((item) => canonicalPath(item, [checkout]));
  const inside = (file, scopes) => scopes.some((scope) => !scope.unknown && scope.rel !== null && within(file.rel, scope.rel));
  const [allow, deny] = [canonical(allowed.length ? allowed : [""]), canonical(excluded)];
  return files.filter((name) => { const [file] = canonical([name]); return file.unknown || file.rel === null || !inside(file, allow) || inside(file, deny); });
}

const checkouts = (repo) => [repo.root, ...(repo.worktrees ?? []).map((item) => item.worktree)].filter(Boolean);

/** All canonical paths of a scope; no paths means the whole repository. */
export function canonicalScope(scope, { repositories = [], checkout = null } = {}) {
  const matches = repositoriesFor(scope.repo, repositories);
  const roots = [...new Set([...(checkout ? [checkout] : []), ...matches.flatMap(checkouts)])];
  const allRoots = [...new Set([...roots, ...repositories.flatMap(checkouts)])];
  const paths = Array.isArray(scope.paths) && scope.paths.length ? scope.paths : [""];
  return { identity: repositoryIdentity(matches[0]?.remote || scope.repo), paths: paths.map((item) => canonicalPath(item, roots, allRoots)) };
}

export function scopesOverlap(a, b, context = {}) {
  if (!a?.repo || !b?.repo) return true;
  const left = canonicalScope(a, { ...context, checkout: context.checkout });
  const right = canonicalScope(b, { ...context, checkout: null });
  const same = sameRepository(left.identity, right.identity);
  return left.paths.some((x) => right.paths.some((y) => pathsOverlap(x, y, same)));
}

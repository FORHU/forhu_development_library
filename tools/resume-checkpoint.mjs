/**
 * Versioned checkpoints. Each write records an id, a revision, a timestamp and the ids it descends
 * from, so a reader can tell "newer" from "diverged" and a writer cannot replace state it never saw.
 */
import { createHash, randomUUID } from "node:crypto";
import { copyFile, mkdir, open, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_ANCESTORS = 200;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Rename over a target; Windows refuses briefly while another process has it open. */
export async function replaceFile(temp, target) {
  for (let attempt = 1; ; attempt += 1) {
    try { return await rename(temp, target); }
    catch (error) {
      if (attempt === 10 || !["EPERM", "EACCES", "EBUSY"].includes(error.code)) { await rm(temp, { force: true }); throw error; }
      await pause(20 * attempt);
    }
  }
}

export async function writeAtomic(target, text) {
  await mkdir(path.dirname(target), { recursive: true });
  const temp = `${target}.${process.pid}.${randomUUID()}.tmp`;
  await writeFile(temp, text, { flag: "wx" });
  await replaceFile(temp, target);
}

async function load(file) {
  if (!file) return { status: "missing", data: null };
  let raw;
  try { raw = await readFile(file, "utf8"); }
  catch (error) { return { status: error.code === "ENOENT" ? "missing" : "unreadable", data: null }; }
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not an object");
    // Checkpoints written before revisions existed are identified by their content.
    data.checkpointId ??= `legacy:${createHash("sha256").update(raw).digest("hex")}`;
    return { status: "ok", data };
  } catch { return { status: "unreadable", data: null }; }
}

/** "a", "b", "same" or "conflict". Lineage decides; without it revision and time must agree. */
function newer(a, b, now = Date.now()) {
  if (a.checkpointId === b.checkpointId) return "same";
  if (a.ancestors?.includes(b.checkpointId)) return "a";
  if (b.ancestors?.includes(a.checkpointId)) return "b";
  if (a.ancestors && b.ancestors) return "conflict";
  const time = [a, b].map((item) => Date.parse(item.checkpointedAt));
  if (!time.every((value) => value <= now + 300_000)) return "conflict"; // missing, invalid or in the future
  const byTime = Math.sign(time[0] - time[1]);
  const revisions = [a.revision, b.revision];
  const byRevision = revisions.every((value) => value === undefined) ? byTime : revisions.every(Number.isInteger) ? Math.sign(a.revision - b.revision) : 0;
  return byRevision === 0 || byRevision !== byTime ? "conflict" : byRevision > 0 ? "a" : "b";
}

/** Reconcile the shared and local copies. On a conflict `data` is null and both files are left alone. */
export async function readCheckpoint(sharedPath, localPath, { expect = null } = {}) {
  const [shared, local] = await Promise.all([load(sharedPath), load(localPath)]);
  const conflict = (reason) => ({ data: null, source: null, conflict: { reason, shared: summary(sharedPath, shared), local: summary(localPath, local) }, local: local.data });
  if (shared.status === "unreadable" || local.status === "unreadable") return conflict("checkpoint_unreadable");
  const present = [shared, local].filter((item) => item.data);
  if (expect && present.some(({ data }) => Object.entries(expect).some(([field, value]) => String(data[field]).toLowerCase() !== String(value).toLowerCase()))) return conflict("checkpoint_identity_mismatch");
  if (present.length === 2) {
    const winner = newer(shared.data, local.data);
    if (winner === "conflict") return conflict("checkpoint_diverged");
    return winner === "b" ? { data: local.data, source: localPath, local: local.data } : { data: shared.data, source: sharedPath, local: local.data };
  }
  return { data: present[0]?.data ?? null, source: shared.data ? sharedPath : local.data ? localPath : null, local: local.data };
}

const summary = (file, { status, data }) => ({ file, status, revision: data?.revision ?? null, checkpointedAt: data?.checkpointedAt ?? null, activeTask: data?.activeTask ?? null });

async function withGuard(target, action) {
  const guard = `${target}.guard`;
  await mkdir(path.dirname(target), { recursive: true });
  for (let attempt = 0; ; attempt += 1) {
    try { await (await open(guard, "wx")).close(); break; }
    catch (error) {
      if (!["EEXIST", "EPERM", "EACCES", "EBUSY"].includes(error.code)) throw error;
      // The guarded section takes milliseconds, so an old guard was left by a killed process.
      const age = await stat(guard).then((info) => Date.now() - info.mtimeMs, () => 0);
      if (age > 30_000) await rm(guard, { force: true });
      if (attempt === 100) return { written: false, reason: "checkpoint_busy", path: target };
      await pause(20);
    }
  }
  try { return await action(); } finally { await rm(guard, { force: true, maxRetries: 5 }); }
}

/** Write `data` as the successor of `base`. Refused when the target holds anything `base` has not seen. */
export async function writeCheckpoint(data, { sharedPath, localPath, sharedWritable = true, base = null, overwrite = false }) {
  const target = sharedWritable ? sharedPath : localPath;
  if (!target) throw new Error("checkpoint target is unavailable");
  return withGuard(target, async () => {
    const current = await load(target);
    const seen = base ? [base.checkpointId, ...(base.ancestors ?? [])] : [];
    if (!overwrite && current.status === "unreadable") return { written: false, reason: "checkpoint_unreadable", path: target };
    if (!overwrite && current.data && !seen.includes(current.data.checkpointId)) return { written: false, reason: "checkpoint_newer_exists", path: target };
    const revision = Math.max(0, ...[base?.revision, current.data?.revision].filter(Number.isInteger)) + 1;
    const record = { ...data, checkpointId: randomUUID(), revision, ancestors: seen.slice(0, MAX_ANCESTORS), checkpointedAt: new Date().toISOString() };
    await writeAtomic(target, `${JSON.stringify(record, null, 2)}\n`);
    return { written: true, path: target, local: !sharedWritable, data: record };
  });
}

/** Owner-authorized conflict resolution: archive the other version, then supersede both. */
export async function resolveCheckpoint({ sharedPath, localPath, keep, developer, authorizedBy }) {
  if (!developer || authorizedBy !== developer) return { ok: false, reason: "checkpoint_resolution_authorization_required" };
  if (!["shared", "local"].includes(keep)) return { ok: false, reason: "keep_must_be_shared_or_local" };
  const [keptPath, otherPath] = keep === "shared" ? [sharedPath, localPath] : [localPath, sharedPath];
  const [kept, other] = await Promise.all([load(keptPath), load(otherPath)]);
  if (!kept.data) return { ok: false, reason: `kept_checkpoint_${kept.status}` };
  if (other.status === "missing") return { ok: false, reason: "no_conflict" };
  const archived = path.join(path.dirname(localPath), "archive", `${path.basename(otherPath, ".json")}-${randomUUID()}.json`);
  await mkdir(path.dirname(archived), { recursive: true });
  await copyFile(otherPath, archived);
  const base = { ...kept.data, revision: Math.max(kept.data.revision ?? 0, other.data?.revision ?? 0), ancestors: [...(kept.data.ancestors ?? []), ...(other.data ? [other.data.checkpointId, ...(other.data.ancestors ?? [])] : [])] };
  const saved = await writeCheckpoint({ ...kept.data, developer }, { localPath: keptPath, sharedWritable: false, base });
  if (!saved.written) return { ok: false, reason: saved.reason };
  if (!other.data) await rm(otherPath); // unreadable, already archived
  return { ok: true, kept: keptPath, archived };
}

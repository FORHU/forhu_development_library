#!/usr/bin/env node
/**
 * Developer Awareness & Library Update Verification Utility
 *
 * Checks active library updates in `library_updates/` against developer acknowledgment
 * records in `library_updates/applied_by/<developer>.md` and the update file's front matter.
 *
 * Usage:
 *   node tools/check-library-updates.mjs [--user <username>] [--project <project>]
 *   node tools/check-library-updates.mjs --acknowledge <update-id> [--user <username>]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const UPDATES_DIR = path.join(ROOT_DIR, 'library_updates');
const APPLIED_BY_DIR = path.join(UPDATES_DIR, 'applied_by');

// Role-specific task matrix for FoxPassport Gamification
const DEVELOPER_ROLES = {
  rmValdez: {
    area: 'API',
    tasks: 'Issue #238 (Foundation - In Progress/PR #241), Issue #239 (Redemption & Wallet Endpoints), Issue #240 (Progression & Ranks)',
    repos: 'fox-passport-republic-api',
  },
  As3l: {
    name: 'Jahzel (Jahz)',
    area: 'Web & Mobile Frontend Lead',
    tasks: 'Web: Issue #220 (Citizen Wallet & Checkout), Issue #221 (Ranks & Badges) | Mobile: Issue #326 (Rewards Wallet & Coins Chip), Issue #327 (9-Rank Badges)',
    repos: 'fox-passport-republic-app, fox-passport-republic-mobile',
  },
  Jahzel: {
    aliasOf: 'As3l',
    name: 'Jahzel (Jahz)',
    area: 'Web & Mobile Frontend Lead',
    tasks: 'Web: Issue #220 (Citizen Wallet & Checkout), Issue #221 (Ranks & Badges) | Mobile: Issue #326 (Rewards Wallet & Coins Chip), Issue #327 (9-Rank Badges)',
    repos: 'fox-passport-republic-app, fox-passport-republic-mobile',
  },
  eyyannnn: {
    area: 'Full-Stack / Core Support',
    tasks: 'Issue #220, #221, #326, #327 (Available on Project Board #29)',
    repos: 'fox-passport-republic-api, fox-passport-republic-app, fox-passport-republic-mobile',
  },
};

function getActiveDeveloper() {
  try {
    const login = execSync('gh api user --jq .login', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (login) return login;
  } catch {}

  try {
    const gitUser = execSync('git config user.name', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (gitUser) return gitUser;
  } catch {}

  return 'unknown';
}

function parseFrontMatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const yaml = match[1];
  const result = {};

  for (const line of yaml.split(/\r?\n/)) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      result[key] = val.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
    } else {
      result[key] = val;
    }
  }
  return result;
}

function getActiveUpdates() {
  if (!fs.existsSync(UPDATES_DIR)) return [];
  const entries = fs.readdirSync(UPDATES_DIR, { withFileTypes: true });
  const updates = [];

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.md') || entry.name.toLowerCase() === 'readme.md') {
      continue;
    }

    const filePath = path.join(UPDATES_DIR, entry.name);
    const content = fs.readFileSync(filePath, 'utf8');
    const meta = parseFrontMatter(content);
    const updateId = entry.name.replace(/\.md$/, '');

    updates.push({
      id: updateId,
      fileName: entry.name,
      filePath,
      title: meta.title || updateId,
      date: meta.updated || meta.date || 'unknown',
      createdBy: meta.created_by || 'unknown',
      appliedBy: Array.isArray(meta.applied_by) ? meta.applied_by : [],
      content,
    });
  }

  return updates;
}

function getDeveloperAcknowledgments(developer) {
  const filePath = path.join(APPLIED_BY_DIR, `${developer}.md`);
  if (!fs.existsSync(filePath)) return new Set();

  const content = fs.readFileSync(filePath, 'utf8');
  const acknowledged = new Set();

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && !trimmed.includes('---') && !trimmed.toLowerCase().includes('update id')) {
      const parts = trimmed.split('|').map(s => s.trim()).filter(Boolean);
      if (parts.length >= 1) {
        const updateId = parts[0];
        const status = parts[3] ? parts[3].toLowerCase() : 'acknowledged';
        if (status === 'acknowledged') {
          acknowledged.add(updateId);
        }
      }
    }
  }

  return acknowledged;
}

function recordAcknowledgment(developer, updateId, project = 'foxpassport') {
  if (!fs.existsSync(APPLIED_BY_DIR)) {
    fs.mkdirSync(APPLIED_BY_DIR, { recursive: true });
  }

  const devFile = path.join(APPLIED_BY_DIR, `${developer}.md`);
  const today = new Date().toISOString().split('T')[0];

  let content = '';
  if (fs.existsSync(devFile)) {
    content = fs.readFileSync(devFile, 'utf8');
  } else {
    content = `---\ndeveloper: ${developer}\nupdated: ${today}\n---\n\n# Library Update Acknowledgments — ${developer}\n\n| Update ID | Project | Acknowledged Date | Status |\n|---|---|---|---|\n`;
  }

  const acknowledged = getDeveloperAcknowledgments(developer);
  if (!acknowledged.has(updateId)) {
    content = content.trimEnd() + `\n| ${updateId} | ${project} | ${today} | acknowledged |\n`;
    fs.writeFileSync(devFile, content, 'utf8');
  }

  // Also update applied_by in update file
  const updateFile = path.join(UPDATES_DIR, `${updateId}.md`);
  if (fs.existsSync(updateFile)) {
    let updateContent = fs.readFileSync(updateFile, 'utf8');
    const meta = parseFrontMatter(updateContent);
    const list = Array.isArray(meta.applied_by) ? meta.applied_by : [];
    if (!list.includes(developer)) {
      list.push(developer);
      const replacement = `applied_by: [${list.join(', ')}]`;
      updateContent = updateContent.replace(/applied_by:\s*\[.*?\]/, replacement);
      fs.writeFileSync(updateFile, updateContent, 'utf8');
    }
  }
}

// CLI argument parsing
const args = process.argv.slice(2);
let targetUser = getActiveDeveloper();
let ackUpdateId = null;
let targetProject = 'foxpassport';

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--user' && args[i + 1]) {
    targetUser = args[i + 1];
    i++;
  } else if (args[i] === '--acknowledge' && args[i + 1]) {
    ackUpdateId = args[i + 1];
    i++;
  } else if (args[i] === '--project' && args[i + 1]) {
    targetProject = args[i + 1];
    i++;
  }
}

if (ackUpdateId) {
  recordAcknowledgment(targetUser, ackUpdateId, targetProject);
  console.log(`✅ Acknowledgment recorded for ${targetUser} on update ${ackUpdateId}`);
  process.exit(0);
}

const updates = getActiveUpdates();
const acknowledged = getDeveloperAcknowledgments(targetUser);

const pending = updates.filter(u => {
  const inLedger = acknowledged.has(u.id);
  const inFrontMatter = u.appliedBy.includes(targetUser);
  return !inLedger || !inFrontMatter;
});

if (pending.length === 0) {
  console.log(`✅ All library updates acknowledged for developer: ${targetUser}`);
  process.exit(0);
}

console.log(`\n⚠️  FOUND ${pending.length} UNACKNOWLEDGED LIBRARY UPDATE(S) FOR DEVELOPER: ${targetUser}\n`);

const roleInfo = DEVELOPER_ROLES[targetUser] || {
  area: 'General',
  tasks: 'Check Board #29 ("FoxPassport") for available unassigned issues',
  repos: 'API, Web, Mobile',
};

for (const update of pending) {
  console.log(`================================================================================`);
  console.log(`📢 NEW PROJECT UPDATE — FOXPASSPORT: ${update.title.toUpperCase()}`);
  console.log(`================================================================================`);
  console.log(`A new approved development initiative has been published.\n`);
  console.log(`- Project: FoxPassport (FORHU)`);
  console.log(`- Update ID: ${update.id}`);
  console.log(`- Date Published: ${update.date}`);
  console.log(`- Author: ${update.createdBy}`);
  console.log(`- Canonical Specification: workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md\n`);
  console.log(`Your Role-Specific Development Tasks (${roleInfo.area}):`);
  console.log(`- Assigned / Available Work: ${roleInfo.tasks}`);
  console.log(`- Relevant Repositories: ${roleInfo.repos}`);
  console.log(`- Dependencies: Frontend work (Web/Mobile) can proceed with UI scaffolding, mock data, and SVG badge rendering immediately. Backend Foundation (Issue #238) PR #241 is open targeting staging.`);
  console.log(`\nRequired Action:`);
  console.log(`  1. Review the updated specification (workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md).`);
  console.log(`  2. Review the relevant GitHub issues on Board #29.`);
  console.log(`  3. Understand dependencies and implementation requirements.`);
  console.log(`  4. Confirm your assigned work or coordinate with the project owner.`);
  console.log(`  5. Explicitly acknowledge this update to proceed.`);
  console.log(`================================================================================\n`);
}

process.exit(1);


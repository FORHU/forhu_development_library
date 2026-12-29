---
title: Private document storage — infrastructure verification checklist
status: in progress
created: 2026-12-12
updated: 2026-12-29
created_by: rmValdez
updated_by: [rmValdez]
---

# Private document storage: what the infrastructure administrator needs to check

**For:** the person who administers FoxPassport's AWS accounts and deployed servers (likely Clyde, `maegju`).
**Why:** api#679 / PR #700 moves identity documents to a private bucket in **code**. Nobody has yet confirmed what the **deployed** environments use, or where documents uploaded before the fix are stored. The code fix does not move documents already uploaded.

**Rules for this check:** read-only. Don't change any setting, bucket policy or object. Don't download or open any document. Report counts and settings only, never file names or contents. If any identity document turns out to be publicly readable, **stop and escalate it as a security incident** (step 5) before anything else.

## CURRENT (owner, 2026-12-14, latest): one bucket, documents restored

Owner decision D10, revised: "Retain the existing AWS S3 bucket. The dedicated private bucket initiative is deferred. Align document storage with the existing infrastructure while preserving ownership, authorization, audit logging, and appropriate object-level access protection." This replaces the earlier "nothing for Clyde" hold.

**Code:** [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771), revised to the minimum. The only behaviour change: `AWS_S3_PRIVATE_BUCKET` may now name the media bucket. Keys (`users/<id>/private/`), authorization, 5-minute links and audit are unchanged. The runtime probe from the first version was removed: the bucket policy is what protects the documents.

**Code merged into `staging` (2026-12-14):** [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771) `ba77d2f0` and admin web [app#566](https://github.com/FORHU/fox-passport-republic-app/pull/566) `a936ce73`. Not on dev until the owner releases `staging` to `main`.

**Final (owner, 2026-12-14, latest): one bucket, one bucket setting.** `AWS_S3_PRIVATE_BUCKET` is removed entirely (API PR on branch `fix/737-one-bucket-setting`); documents always use `AWS_S3_BUCKET` under `users/<id>/private/`. Clyde sets **no variable**. **Once that change is released, document uploads switch on by themselves, so the rule below must be applied and verified before `staging` with that change is released to `main`.**

**API fail-closed stopgap (2026-12-29):** branch `fix/737-private-docs-default-off` adds `PRIVATE_DOCUMENTS_ACCESS_VERIFIED`. The API returns 503 for private uploads and signed reads unless this value is exactly `true`. `.env.example` defaults it to `false`; the dev deployment workflow forwards the GitHub `staging` environment variable of the same name. Keep it unset or false until every applicable check below passes. After the AWS policy deny, CDN deny/invalidation, and header-only checks pass, the infrastructure/owner may set it true in the `staging` environment. Production needs its own successful verification and explicit setting. This API gate does not block direct CDN access, revoke an already-issued link before expiry, or remediate objects already stored. API PR [#986](https://github.com/FORHU/fox-passport-republic-api/pull/986) is open to staging; local full suite and CI passed; implementation lock released for review. No AWS changes or live verification were made.

**For Clyde, in this order** (**authorized by the owner, 2026-12-14**). If any check fails, stop and report the blocker; the release then waits:

1. Review who legitimately reads the media bucket today: the dev API's instance role ARN, and any backup, replication, analytics or console principals.
2. Add the Deny statement below to the media bucket's policy for `users/*/private/*`, excepting the API's instance role (and any principal from step 1 that must keep reading).
3. Anonymous S3 access denied: `HEAD` of an existing `users/*/private/*` object by S3 URL returns 403.
4. Anonymous CDN access denied, including cached copies: the same object by CDN URL returns 403. If CloudFront still serves a cached copy, invalidate `/users/*/private/*` and check again.
5. The API's role can still read the prefix (`GetObject` as the instance role succeeds). After the release, Claude Code checks a real signed link with a synthetic document.
6. Public media and other storage operations unaffected: a public listing photo returns 200; uploads and other services keep working.

Optional, read-only, any time: count the identity documents uploaded before 2026-10-01 under `users/<id>/uploads/` (not covered by the rule; A6, deferred).

**Compatibility with the real setup:** the API signs its links with the instance role, so `aws:PrincipalArn` matches and its links keep working. CloudFront (OAC as the `cloudfront.amazonaws.com` service, or an OAI user) never matches the role, so the CDN is denied for the private prefix only.

**Scope, checked against the code (2026-12-14):**
- The API writes only two prefixes to the media bucket: `users/<id>/uploads/` (all public media: avatars, event, venue, package and gear images) and `users/<id>/private/` (documents). Videos use their own bucket. The rule matches only `users/*/private/*`, so public media is untouched.
- The rule denies reads (`s3:GetObject`) only. Uploads, deletes and the API's own reads (signed links, signature checks) keep working through the instance role.
- Existing documents under `users/*/private/` are covered where they are: nothing is moved, and their database references are unchanged.
- Before applying, Clyde confirms: the dev API's instance role ARN; any other principal that legitimately reads the bucket (backup, replication, analytics, console users), to add to the exception list or knowingly exclude; and the CloudFront origin setup.
- **Existing limitation (owner-acknowledged, future hardening, not in this task):** the dev EC2 instance runs every project's dev environment under one shared instance role, so other services using that role keep the read access they already have. The rule blocks the public and the CDN, not services sharing the role. Separating roles per project is a later security-hardening item.

**Verified on an isolated copy (2026-12-14):** documents in the media bucket on a local MinIO that enforces bucket policies, with the Deny in place: every row of the verification table below passed, including link expiry. The CDN rows can only be checked on dev.

## Revised design (owner decision D10, 2026-12-14)

**The dedicated private bucket is deferred.** Identity documents stay in the existing media bucket. The 2026-12-12 design below is kept for history; where they differ, this section wins. Section 2 (the private bucket itself) is not needed for this release.

**What api#700 (merged, on `main` since 2026-12-13) already does** (reviewed on `staging` 273daf3):

| Requirement | Status in code |
|---|---|
| Document tied to its owner | The API writes it to `users/<session user id>/private/<random id>` and records `isPrivate`, `storageKey` and `userId` on the File row. The key comes from the session, never from the request |
| Clients can't reach the key | The key is removed from every response. Client uploads can only register keys under `users/<own id>/uploads/`; the old route that minted a CDN link for any key is gone (a request for another user's private key returns 404) |
| Only authorized admins read documents | Role-application and identity-review endpoints need a session plus the role-request or user-management permission; only those responses carry links |
| Short-lived links | Presigned `GetObject`, 5 minutes, minted per request |
| Audit | Every link issued is audited (file id and type); decisions are audited once api#757 merges |
| Public media unaffected | Listing photos, avatars and post media keep using `users/<id>/uploads/` and the CDN |

**Two gaps against D10:**

1. **The code refuses to use the media bucket for documents.** `readPrivateBucketEnv` throws when `AWS_S3_PRIVATE_BUCKET` equals `AWS_S3_BUCKET`, and dev starts with `ALLOW_MISSING_PRIVATE_BUCKET=true` and no private bucket, so **identity-document uploads are switched off on dev today** (they fail closed).
2. **Tying a document to a `user_id` doesn't stop direct reads.** The media bucket is served publicly (CDN, and in local setups an anonymous-read policy). Anyone holding a document's object URL could read it without going through the API. Documents uploaded before api#700 already sit at this same prefix in this bucket (when no private bucket was set, which is the case on dev); their rows hold only the key, but the route removed by api#700 could mint a CDN link for any key.

**Smallest changes (owner-approved 2026-12-14; code PR [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771), which keeps `ALLOW_MISSING_PRIVATE_BUCKET` in the dev deploy until the variable is set; the policy, not the code, protects the prefix):**

- **Code (one small API PR):** accept `AWS_S3_PRIVATE_BUCKET` set to the media bucket's name (keep the production refusal when it's unset); remove `ALLOW_MISSING_PRIVATE_BUCKET=true` from the dev deploy; update the two env tests. No change to keys, authorization, links or audit.
- **Configuration (Clyde, or whoever has AWS access):**
  1. Set the dev GitHub variable `AWS_S3_PRIVATE_BUCKET` to the same value as `AWS_S3_BUCKET` (staging environment), and the same on production when it exists.
  2. Add one statement to the media bucket's policy, so only the API's role can read the private prefix. It blocks anonymous S3 reads and CloudFront reads of that prefix, including any CDN link handed out by the old route, while the API's 5-minute links keep working:

```json
{
  "Sid": "DenyPrivateDocumentsExceptApi",
  "Effect": "Deny",
  "Principal": "*",
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::<media bucket>/users/*/private/*",
  "Condition": { "ArnNotEquals": { "aws:PrincipalArn": "<API instance role ARN>" } }
}
```

  Add a break-glass admin role ARN to the condition list if someone must read documents from the console.

**Verification once both are in place (on dev, read-only, no document opened):**

| Check | Expected |
|---|---|
| Anonymous `HEAD` of one existing private object, by S3 URL and by CDN URL | 403 |
| Anonymous `HEAD` of a public listing photo | 200 |
| Admin opens a Foxer application's documents in the admin app | Loads; link stops working after 5 minutes |
| A Citizen or another applicant requests those documents | 403 or 404 |
| A new Foxer application with all five documents | Accepted; object lands under `users/<id>/private/` |
| Audit log | One entry per link issued |

Until this passes, the security audit is **not fully verified**.

## Approved design (owner, 2026-12-12)

- Same storage provider as today (AWS S3).
- Public bucket for marketplace assets only (listing photos, avatars).
- Private bucket for confidential documents: IDs, selfies, NBI and police clearances, TIN and BIR documents, proof of funds.
- Documents are read only through short-lived presigned URLs, generated by the API after it has checked the requester's authorisation.
- No direct public access to any confidential object.

## 1. Configuration, per environment (dev, staging, production)

| Check | How | Expected |
|---|---|---|
| `AWS_S3_PRIVATE_BUCKET` is set on the API server | The server's env file or secret store. Report only whether it is set, and whether it differs from `AWS_S3_BUCKET_NAME` | Set, and a different bucket |
| `NODE_ENV=production` on deployed API servers | Same | `production`. With PR #700 the API refuses to start in production without a private bucket; with anything else it falls back to the public bucket |
| The GitHub deploy workflow passes the private bucket | `.github/workflows/*` and its environment secrets | The variable is present. On 2026-12-12 the **dev** workflow did not pass it |

## 2. The private bucket itself

| Check | Expected |
|---|---|
| S3 *Block Public Access*: all four settings on | On |
| Bucket policy | No `Principal: "*"` allow, and no public ACL grants |
| Object ownership | "Bucket owner enforced" (ACLs disabled) |
| Encryption at rest | SSE-S3 or SSE-KMS on |
| Access | Only the API's IAM role or user can `GetObject`/`PutObject`. No CloudFront distribution in front of it |

## 3. The public bucket: documents uploaded before the fix

Before PR #700, a private document was stored in the **public** bucket whenever `AWS_S3_PRIVATE_BUCKET` was unset.

1. Count private-document rows per environment: `SELECT count(*) FROM files WHERE "isPrivate" = true;` plus the files referenced by `identity_verifications."idFileId"` / `"selfieFileId"` and by role-request document fields. Read-only; report counts only.
2. For those rows, count how many `storageKey`s exist in the **public** bucket (`aws s3api head-object` per key, or one inventory report). Report counts only.
3. For a single such key, check whether it can be fetched **anonymously**: an unauthenticated `HEAD` request to the bucket's public URL or the CloudFront URL. Report the HTTP status only, and do **not** download the body.

## 4. Report back

For each environment:
- the status of each check above (yes / no / unknown);
- the count of private documents found in the public bucket;
- whether anonymous access returned 200 or 403.

Record the result in this file and on api#679.

## 5. If a document is publicly readable

Treat it as a security incident (owner decision 1d):
1. Tell the owner immediately.
2. Get the owner's approval before changing anything. The likely containment is turning on *Block Public Access* on that bucket, or restricting the CloudFront path, but both affect listing images if the bucket is shared, so they need a decision.
3. Plan moving the affected objects to the private bucket, updating `storageKey`, and deleting the public copies. This is a reviewed one-off migration, not a manual edit.
4. Assess notification duties under the Philippine Data Privacy Act (NPC breach notification) with the owner.

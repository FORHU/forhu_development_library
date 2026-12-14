---
title: Private document storage — infrastructure verification checklist
status: deferred
created: 2026-12-12
updated: 2026-12-14
created_by: rmValdez
updated_by: [rmValdez]
---

# Private document storage: what the infrastructure administrator needs to check

**For:** the person who administers FoxPassport's AWS accounts and deployed servers (likely Clyde, `maegju`).
**Why:** api#679 / PR #700 moves identity documents to a private bucket in **code**. Nobody has yet confirmed what the **deployed** environments use, or where documents uploaded before the fix are stored. The code fix does not move documents already uploaded.

**Rules for this check:** read-only. Don't change any setting, bucket policy or object. Don't download or open any document. Report counts and settings only, never file names or contents. If any identity document turns out to be publicly readable, **stop and escalate it as a security incident** (step 5) before anything else.

## DEFERRED (owner, 2026-12-14): nothing for Clyde to do

The owner deferred the private storage initiative: "Private storage initiative deferred. Existing storage infrastructure retained. Proposed dedicated and shared-bucket protection implementations are not proceeding at this time. Existing compatibility and security risks remain subject to review."

- **Clyde: hold everything below.** No bucket, no policy change, no new variable, no document count for now.
- The sections below are kept for when the initiative resumes; they are not current instructions.
- Still open: documents uploaded before 2026-10-01 are publicly reachable through their saved links. This is an **open security risk**, deferred, not resolved (register A6).
- Current behaviour on dev (identity uploads off, admin application list failing) and the compatibility options: [storage task](../../repositories/fox-passport-republic-api/tasks/rmValdez/private-document-storage-security.md), register A7.

## (Deferred) For Clyde: what was left (2026-12-14)

No new bucket. Three things, in any order (until all three are done, document uploads and links on dev fail closed, so nothing is exposed):

1. Set the GitHub variable `AWS_S3_PRIVATE_BUCKET` (environment `staging`) to the same value as `AWS_S3_BUCKET`.
2. Add the Deny statement below to the media bucket's policy, with the API's **instance role ARN** (not a session ARN). Public media paths are untouched.
3. Count, read-only, the identity documents uploaded **before 2026-10-01**. They were stored as ordinary media (`users/<id>/uploads/…`, public link saved, `isPrivate` false) and never moved, so the Deny doesn't cover them. Report counts only; moving them waits for the owner's approval (register A6, details on api#737).

**Compatibility with the real setup:** the API signs its links with the instance role, so `aws:PrincipalArn` matches and its links keep working. CloudFront (OAC as the `cloudfront.amazonaws.com` service, or an OAI user) never matches the role, so the CDN is denied for the private prefix only. The API needs `s3:PutObject` on `users/_storage-check/private/probe.txt`, which it already has. Once the D10 code is deployed, it reads that probe without a signature over S3 and the CDN, and refuses all document handling unless both answer 4xx.

**Check after applying:** anonymous `HEAD` of `users/_storage-check/private/probe.txt` by S3 URL and by CDN URL → 403; a public listing photo → 200. Then Claude Code runs the verification table below on dev, after the owner releases to `main`.

**Already verified on an isolated copy (2026-12-14):** the D10 branch against a local MinIO that enforces bucket policies, with documents in the media bucket. With the bucket readable by anyone, a Foxer application with all five documents was refused, and no object or application was stored. With the Deny in place, every row of the verification table passed, including link expiry: a link 334 s old was refused (403). The CDN rows can only be checked on dev (no CDN locally).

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

**Smallest changes (owner-approved 2026-12-14; code PR opened [api#771](https://github.com/FORHU/fox-passport-republic-api/pull/771), which keeps `ALLOW_MISSING_PRIVATE_BUCKET` in the dev deploy until the variable is set, and checks the prefix at runtime instead of trusting the setting):**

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

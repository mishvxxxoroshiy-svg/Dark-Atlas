# DARK ATLAS — JSON to PostgreSQL migration map

Status: source inventory and cutover plan; no production data has been moved.

## Current source of truth

The active runtime store is `src/lib/store.ts`. It synchronously reads and writes `data/db.json` and currently contains four collections:

- `users`
- `threads` (with nested `replies`, `reactors`, and reports)
- `contentStatus`
- `aiLog`

The map, articles, investigations, categories, and graph seed data are currently TypeScript modules, not part of `db.json`. They must be imported through a separate, deterministic content-seed process, not confused with user-generated JSON data.

## Exact mapping

| JSON field | PostgreSQL target | Transformation |
|---|---|---|
| `users[].id` | `legacy_id_mappings` + `accounts.id` | Generate UUID once; preserve old string ID in mapping |
| `users[].username` | `accounts.username`, `auth_identities` | Normalize with case-insensitive uniqueness; provider subject is a stable legacy key |
| `users[].role` | `account_roles` | Insert exactly one corresponding role; default member is created by DB trigger |
| `users[].passwordHash` | `password_credentials.password_hash` | Preserve existing scrypt encoding; do not re-hash or expose it |
| `users[].createdAt` | `accounts.created_at` | Parse ISO timestamp; retain original in migration audit |
| `users[].banned` | `accounts.status` | true → suspended; false/missing → active |
| `threads[]` | `community_branches` | One branch per thread; category, title, visibility/status and author mapping |
| thread body | root `community_posts` row | Create root post in branch; body remains user-generated content |
| `threads[].replies[]` | `community_posts` | Parent references resolved after all post IDs are mapped |
| `replies[].reactors` | `community_reactions` | One row per user and reply, preserving up/down |
| thread/reply reports | `moderation_reports` | Map report target to branch or post; preserve reporter, reason, status and timestamp |
| `contentStatus[slug]` | `editorial_content_status` | Key by content type + stable slug; default published state may be omitted |
| `aiLog[]` | `ai_operation_logs` | Keep operational metadata only; never add prompts or user conversation text |

The required compatibility structures are now present in migration `0007_json_import_compatibility.sql`: branch category/pinned fields, stable legacy ID mappings, editorial content status, and AI operation logs. The importer itself is still not implemented.

## ID and role compatibility

Legacy IDs such as `u-...`, `t-...`, and `r-...` are not UUIDs. Never cast or hash them into UUIDs. Create an explicit mapping table with a unique constraint on (entity_type, legacy_id) and a foreign key to the new UUID. The importer must upsert the mapping first and use the mapped UUID for every dependent row.

The account trigger inserts `member` by default. When migrating a legacy administrator/researcher/editor/moderator, retain the default member role and insert the elevated role separately. This avoids accidentally removing baseline membership.

## Importer requirements

1. Acquire a migration lock and refuse to run against an unexpected schema version.
2. Read and checksum the source JSON; never mutate the original file.
3. Create a timestamped, encrypted, access-restricted backup before the first write.
4. Validate the complete source shape and reject malformed records before opening the write transaction.
5. Import accounts and ID mappings first, then branches, root posts, replies, reactions, reports, publication states, and AI logs.
6. Use stable source IDs and deterministic upserts so a retry cannot duplicate rows.
7. Preserve source timestamps, moderation state, pinned/locked flags, and reply parent relationships.
8. Write a migration ledger row with source checksum, counts by entity, start/end time, and outcome.
9. Run post-import invariants: row counts, orphan checks, role checks, report ownership, reply trees, and reaction totals.
10. Keep the original JSON backup read-only until the new runtime passes the cutover gates.

## Cutover and rollback

- **Inventory:** capture current JSON file size, checksum, record counts, and current runtime head.
- **Backup:** copy and encrypt the source file; verify restore before migration.
- **Dry run:** import into an isolated PostgreSQL database and compare counts and normalized record digests.
- **Freeze writes:** place the application in maintenance/read-only mode for the final import; do not dual-write to two stores without a transactional outbox.
- **Final import:** run the idempotent importer, verify invariants, then deploy the PostgreSQL repository adapter.
- **Canary:** test registration/login, session renewal/revocation, forum create/reply/react/report, moderation, publication status, and admin role changes.
- **Rollback:** if any invariant or canary fails, switch the deployment back to the preserved JSON snapshot and discard the failed target database. Never attempt an unverified reverse sync.
- **Retire JSON:** only after a monitored stability window and a verified restore drill.

## Runtime call-site inventory (2026-12-03)

The current route inventory confirms that the JSON adapter is not isolated behind a
repository interface yet. These API handlers directly import and mutate the JSON
store and must be moved to asynchronous domain repositories before PostgreSQL can
become the runtime source of truth:

- `src/app/api/admin/content-status/route.ts`
- `src/app/api/admin/users/route.ts`
- `src/app/api/ai/ask/route.ts` (operational AI log only)
- `src/app/api/forum/moderate/route.ts`
- `src/app/api/forum/reactions/route.ts`
- `src/app/api/forum/replies/route.ts`
- `src/app/api/forum/reports/route.ts`
- `src/app/api/forum/threads/route.ts`

Authentication is also coupled to JSON storage in `src/lib/auth.ts`: registration,
login, current-session lookup, user lookup, role checks, and session issuance all
read or mutate `db.json`. `src/lib/store.ts` is therefore a compatibility adapter,
not a replaceable backend with the same synchronous API. The new repository layer
must be asynchronous and transaction-aware; route handlers and authentication
services must be migrated together.

The first migration slice should be identity and sessions (accounts, password
credentials, roles, hashed session tokens), followed by forum branches/posts,
reactions/reports/moderation, editorial status, and finally operational AI logs.
Do not migrate the AI log's prompts or response bodies: the existing log contract is
metadata-only. Preserve role semantics and the bootstrap-admin guard during the
identity cutover.

## Release gates

Do not switch the production runtime to PostgreSQL until:

- a production migration ledger and advisory-lock runner exist;
- least-privilege runtime credentials are configured;
- password and role mappings are verified;
- RLS and cross-account isolation are tested as a non-owner role;
- rate limits are wired to real endpoints;
- backups have been restored successfully in a separate environment;
- every route no longer imports `db()` or `save()` from the JSON store.

## Current limitation

This document is a verified map of the current source types and a required cutover plan. It is not an importer, a production migration, or proof that PostgreSQL is connected. The application continues to use the JSON store until the release gates above pass.

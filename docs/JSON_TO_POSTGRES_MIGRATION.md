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

The current relational schema does not yet have all compatibility columns/tables needed for this exact mapping. Add them in a new forward-only migration before writing the importer. In particular, preserve branch category and pinned state, provide stable legacy ID mappings, and create editorial status and AI operation log tables.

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

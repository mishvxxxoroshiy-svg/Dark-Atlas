# DARK ATLAS — Durable data model

## Purpose

The PostgreSQL schema in \`db/migrations/0001_core_identity_research.sql\` establishes the first durable domain boundary. It is a target schema, not a claim that the application has already switched away from the JSON prototype.

PostgreSQL is the system of record. Object storage is reserved for large media and immutable source captures; the database stores metadata, hashes, provenance, access rules and object keys. Background jobs handle crawling, extraction, AI analysis, media processing and retention work.

## Domains

| Domain | Core records | Boundary |
|---|---|---|
| Accounts | accounts, account_roles, auth_identities, password_credentials | One account can have several explicitly linked sign-in methods |
| Sessions | auth_sessions, auth_transactions | Opaque, revocable, hashed server-side session tokens |
| Registration abuse controls | registration_verifications, rate_limit_counters, audit_events | Single-use challenge verification, distributed throttles and auditable actions |
| Investigations | investigations, investigation_revisions, research_claims, research_claim_revisions, hypotheses, hypothesis_revisions, contradictions | Editorial evidence and hypotheses remain distinct; prior investigation snapshots are retained |
| Sources | source_records, source_snapshots, claim_source_assessments, claim_source_assessment_history, evidence_items, claim_evidence_links | Source ≠ evidence ≠ claim; prior assessments remain auditable |
| Knowledge graph | graph_entities, graph_relationships, investigation_entities | Relationships retain provenance and confidence |
| Community | community_branches, community_posts, community_reactions, moderation_reports | User theories remain attributed and never become editorial facts by popularity |
| VANTA private | vanta_conversations, vanta_messages, vanta_private_memories, vanta_learning_consents | Strictly account-owned and row-level protected |
| VANTA global | vanta_persona_versions, shared_knowledge_items | Versioned shared persona and separately reviewed public knowledge |

## Non-negotiable invariants

1. A source record is not proof. A claim-to-source assessment must explicitly state whether the source supports, refutes, contextualizes or merely mentions the claim.
2. Hypotheses are not facts. They have their own lifecycle and revision history.
3. Contradictions are retained as first-class records. The AI must not silently reconcile them.
4. Community votes and reactions do not change editorial confidence or publication status.
5. VANTA's private memory is keyed to one account and encrypted at rest. It is never queried as global research context.
6. Shared knowledge is stored in separate tables and requires provenance and review. A private conversation is never copied there.
7. Account linking is an explicit authenticated action. Matching email addresses alone never merge identities.
8. Provider access tokens and raw OAuth codes are not retained after identity verification unless a separately justified integration requires them.
9. Session cookies contain random opaque tokens; only a cryptographic digest is stored in the database.
10. Every sensitive administrative, identity-linking, moderation and editorial action creates an audit event.

## Isolation and row-level security

Private VANTA and session tables enable PostgreSQL row-level security. Every authenticated database transaction must set the verified account context with a transaction-local setting:

\`\`\`sql
BEGIN;
SET LOCAL app.account_id = 'authenticated-account-uuid';
-- account-scoped queries
COMMIT;
\`\`\`

The value must come from the server-verified session, never from a request body or client-controlled header. The application database role must not own protected tables and must not have BYPASSRLS. Migration and maintenance credentials are separate from runtime credentials.

RLS is defense in depth, not a replacement for service-layer authorization. Background jobs use narrowly scoped service identities and explicit audit context.

## Scale and operations

- Use UUID primary keys and indexes on foreign keys, ownership columns, status, and chronological access paths.
- Keep high-volume event streams partitionable by time when measured volume justifies it.
- Use a transactional outbox for reliable background job dispatch; do not make external network calls inside database transactions.
- Use object storage for binary files and source snapshots, with content hashes and lifecycle policies. Rate-limit subjects must be HMAC-SHA-256 digests made with a server-only pepper; never store raw IP addresses or use an unkeyed hash of an IP as the rate-limit key.
- Use connection pooling appropriate to the host (for example, a managed pooler); never open an unbounded connection per request.
- Apply additive migrations first, backfill, dual-read/dual-write only when required, verify parity, then switch reads and remove legacy code in a later migration.
- Backups must be encrypted, automated, and tested through restore drills. A backup that has never been restored is not a verified recovery plan.

## Migration sequence

1. Provision managed PostgreSQL and separate runtime/migration credentials.
2. Apply migration 0001 to a disposable staging database; validate all constraints and RLS behavior.
3. Add a typed repository layer. Do not let route handlers issue arbitrary SQL.
4. Migrate accounts and roles with a deterministic mapping from current JSON IDs; preserve password hashes only after validating the current hash format and security parameters.
5. Migrate forum content and moderation state; reconcile IDs and foreign keys.
6. Migrate editorial seed content into investigations, claims, sources and graph records with human review. Do not manufacture source assessments for old content.
7. Introduce VANTA private storage only after encryption/key management, deletion, export and consent flows are tested.
8. Run parity checks and restore drills before production cutover.
9. Remove JSON writes only after the database path is live and verified.

## Known implementation gap

The running application still imports \`src/lib/store.ts\`, a local JSON store. The SQL migration is the first foundation artifact; it does not yet make production storage durable. The deployment remains blocked until a PostgreSQL adapter, migrations runner, backup policy and end-to-end tests are implemented.

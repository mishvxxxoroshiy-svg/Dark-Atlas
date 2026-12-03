# DARK ATLAS — execution roadmap

This roadmap tracks implementation state, not aspirations. A task is marked complete only after its code exists and its relevant automated checks pass.

## Phase A — secure domain foundation

- [x] PostgreSQL domain schema for accounts, identities, sessions, research, evidence, sources, hypotheses, graph, community and VANTA.
- [x] Explicit separation of shared persona/knowledge from per-account VANTA conversations and encrypted-memory payloads.
- [x] Global VANTA character-state table and append-only development history foundation.
- [x] Owner-scoped, expiring encrypted contribution-candidate and restricted audit-link tables; shared VANTA knowledge has no contributor or raw-transcript columns.
- [x] Database row-level security policies for private sessions, VANTA data, Telegram link challenges and private community branches.
- [x] Immutable claim/source assessment history and investigation/claim revision records.
- [x] Atomic single-use Telegram bot account-link challenge function.
- [x] Atomic PostgreSQL rate-limit counter function for multi-instance deployments.
- [x] PostgreSQL migration execution in CI.
- [x] CI smoke tests for revision history, rate-limit behavior, Telegram token replay and private-data RLS isolation.
- [x] Registration CAPTCHA UI and server-side Turnstile Siteverify validation; production fails closed without the required secret and hostname allowlist.
- [x] Bounded JSON request parsing for login, registration and AI ask endpoints.

## Phase B — runtime database adoption

- [x] Inventory the active JSON store and document an exact entity-by-entity import map and rollback/cutover plan.
- [x] Add PostgreSQL compatibility structures for legacy IDs, branch category/pinning, editorial content status, and operational AI logs.
- [ ] Provision managed PostgreSQL with separate migration, web-runtime and bot-runtime credentials.
- [ ] Add a maintained PostgreSQL driver and typed repository/service layer.
- [ ] Add migration ledger/runner with locking and deployment-safe rollback strategy.
- [ ] Migrate existing JSON accounts, roles, forum threads, replies, reactions, reports, publication status and AI logs.
- [ ] Replace all JSON store reads/writes with transactional repositories.
- [ ] Add account/session lifecycle, revocation, session rotation and CSRF/origin protections.
- [ ] Wire the distributed rate-limit function into auth, OAuth, AI and community routes.
- [ ] Add backup, restore and multi-instance persistence tests.

**Release gate:** do not accept real production accounts or private VANTA memories until this phase is complete and restore-tested.

## Phase C — identity providers

- [ ] Implement Telegram OIDC Authorization Code + PKCE and server-side ID-token verification.
- [ ] Implement Google OIDC with server-side JWKS/issuer/audience/nonce validation.
- [ ] Implement Yandex ID OAuth and immutable user-ID lookup.
- [ ] Implement Sign in with Apple and server-side token verification.
- [ ] Add explicit account linking/unlinking, conflict recovery and audit events.
- [ ] Connect Telegram bot webhook to the one-time account-link function.
- [ ] Add provider buttons only after credentials and callback URLs are configured and tested.

Provider secrets and redirect URLs are deployment configuration. The schema and protocol requirements are prepared; provider login is not yet live.

## Phase D — VANTA continuity and privacy

- [ ] Implement encrypted private conversation/message storage with managed key rotation.
- [ ] Implement per-account memory retrieval, update, conflict and deletion workflows.
- [ ] Implement explicit export/deletion and consent revocation.
- [ ] Keep persona versions and reviewed shared knowledge separate from private user memory.
- [ ] Connect web and Telegram adapters to the same account-scoped VANTA memory.
- [ ] Add isolation tests proving one account cannot retrieve another account's conversations or memories.

## Phase E — evidence-led research engine

- [ ] Source discovery adapters and safe retrieval pipeline.
- [ ] Source snapshots, hashes, attribution and licensing metadata.
- [ ] Atomic claim extraction and claim-to-source assessment workflow.
- [ ] Contradiction detection that preserves competing accounts.
- [ ] Hypothesis revisions and graph provenance.
- [ ] Human editorial review and publication gates.
- [ ] AI outputs that cite claim/source records and expose uncertainty.
- [ ] Prevent model output or community popularity from directly changing editorial truth status.

## Phase F — product and operations

- [ ] Full mobile UX and accessibility review.
- [ ] Moderation and abuse dashboards.
- [ ] Observability, error budgets, provider cost ceilings and incident playbooks.
- [ ] Data retention, privacy policy, account deletion and export.
- [ ] Load testing and capacity planning against actual hosting/database limits.

## Current deployment status

The current application still uses the JSON prototype in \`src/lib/store.ts\`. The SQL migrations are validated in CI, but they are not yet applied to a production database and the application does not yet use them. OAuth providers are designed but not yet active. CAPTCHA server verification is implemented, but production registration requires the Turnstile keys and hostname allowlist to be configured.

# Initial Security and Production-Readiness Audit

This audit reflects a source review of the recovered `dev` code and the first hardening pass. It is not a penetration test.

## Open release blockers

### 1. JSON file persistence — open blocker

`src/lib/store.ts` reads and writes `data/db.json` through Node filesystem APIs and a process-local cache. This is not safe for horizontally scaled, serverless or ephemeral hosting. Concurrent writes can overwrite one another; data may disappear on redeploy or instance replacement.

**Foundation added:** PostgreSQL migrations now define the target domain, indexes, constraints, private-data RLS and CI migration tests. **Still required:** provision production PostgreSQL, add the runtime adapter/repository layer, backfill users and forum records, switch every route off JSON storage, and test backup/restore and multi-instance behavior.

### 2. Request throttling — open blocker

The AI ask route now requires an authenticated session, reads JSON through a bounded streaming parser (8 KiB maximum), and validates the request shape and locale. Registration and login use the same bounded parser. PostgreSQL migration 0005 now defines an atomic shared rate-limit function, but the running JSON-store application does not call it yet. Authentication endpoints and AI requests therefore still lack effective shared per-IP/per-account throttles, abuse monitoring and provider spend ceilings.

**Required:** wire the PostgreSQL rate-limit function into authentication, OAuth, AI and community routes after the database adapter is live; add abuse monitoring and provider spend ceilings before enabling the AI endpoint for a broad public audience. Revisit whether any AI features should be public.

### 3. AI output is not evidence-grounded — open blocker

`src/lib/ai-engine.ts` sends a question to a configured model with a short system prompt. It does not retrieve source documents, construct a claim ledger, or verify that citations support individual claims.

**Required:** label this feature as a general AI assistant until source retrieval and evidence attribution exist. Research conclusions must be backed by source records and editorial review.

## First hardening pass completed

### AI endpoint access and request validation

The AI ask endpoint now requires a valid signed-in session, parses the request stream with an 8 KiB hard limit (including requests without `Content-Length`), validates that the JSON body is an object, and falls back to Russian for unsupported locale values. Login and registration also use the bounded parser. This is a baseline access-control improvement; distributed rate limiting remains an open blocker.

### Administrator bootstrap

Public registration no longer grants administrator rights to the first registrant automatically. An initial administrator can be created only when the deployment configures `ADMIN_BOOTSTRAP_TOKEN` and the request supplies the matching `x-admin-bootstrap-token` header. Once an administrator exists, the bootstrap path refuses to create another one.

If the bootstrap token is not configured, new registrations receive the member role.

### Session signing secret and cookie

Production no longer silently falls back to a hard-coded signing secret. Session signing requires `AUTH_SECRET` in production. Session cookies are marked `secure` when `NODE_ENV=production`.

## Additional hardening still required

- Add CSRF/origin checks for state-changing routes where appropriate.
- Add schema-based validation for every remaining API body; login, registration and AI ask now have bounded streaming JSON parsing.
- Add account lockout/backoff and security event logging.
- Review session expiry, revocation and rotation strategy.
- Ensure admin and moderator operations are authorized server-side on every endpoint.
- Add content sanitization and safe rendering for user-submitted text.
- Add retention, deletion and export workflows for account data.
- Review third-party API terms and per-file image/document licensing.
- Add automated dependency and secret scanning.

## Verification still required

- Run lint, TypeScript checks and production build on the latest commit.
- Test authentication, role boundaries, forum moderation and mobile navigation.
- Test data persistence across restarts and multiple instances after database migration.
- Perform a security review before accepting real accounts or sensitive submissions.

### Registration CAPTCHA

Registration now includes a branded Turnstile widget and server-side Siteverify validation. Production fails closed unless the server secret and explicit allowed-hostname list are configured. The server checks the successful verification result, the `register` action and hostname. Local development may run without external CAPTCHA credentials; this bypass is disabled in production.

This is not yet a distributed abuse-control system. Shared rate limits, monitoring and provider spend ceilings remain release blockers. See `docs/CAPTCHA_AND_ABUSE.md`.

### Federated identity — not yet live

The account schema and protocol design cover Telegram OIDC, Google OIDC, Yandex ID OAuth and Sign in with Apple. The providers are not yet active: the application still needs a database-backed identity/session service, provider callback handlers, cryptographic token verification, deployment credentials and end-to-end tests. Do not expose provider buttons as working until those gates pass.

### Database privacy checks

PostgreSQL CI now applies the migrations and runs an isolation test using a non-owner, non-BYPASSRLS runtime role. The test verifies that one account cannot read another account's VANTA conversations or private memories and cannot insert into another account's private memory scope. Production still needs a separately provisioned least-privilege runtime role and the application must set account context only from a verified server session.
